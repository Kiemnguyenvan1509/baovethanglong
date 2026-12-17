import { CalendarDays, Clock, Phone, User } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { JsonLd } from '@/components/JsonLd'
import { Breadcrumbs, PostCard } from '@/components/ui'
import { getPost, getPosts, getSettings } from '@/lib/data'
import { SITE_URL, formatDate, formatPhone, telHref, seoTitle } from '@/lib/utils'
import { ShareButtons } from './ShareButtons'

/* eslint-disable @next/next/no-img-element */

export const revalidate = 300
type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPost((await params).slug)
  if (!p) return {}
  return {
    title: seoTitle(p.meta?.title?.replace(/ \| Bảo Vệ Thăng Long$/, '') || p.title),
    description: p.meta?.description || p.excerpt,
    alternates: { canonical: `/tin-tuc/${p.slug}` },
    openGraph: { type: 'article', images: [p.meta?.image || p.image], publishedTime: p.publishedAt },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const [post, latest, s] = await Promise.all([getPost(slug), getPosts({ limit: 4 }), getSettings()])
  if (!post) notFound()
  const related = latest.docs.filter((p) => p.slug !== post.slug).slice(0, 3)
  const url = `${SITE_URL}/tin-tuc/${post.slug}`

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    image: [post.image.startsWith('http') ? post.image : `${SITE_URL}${post.image}`],
    datePublished: post.publishedAt,
    author: { '@type': 'Organization', name: s.brandName },
    publisher: { '@type': 'Organization', name: s.brandName },
    mainEntityOfPage: url,
  }

  return (
    <>
      <article>
        <header className="bg-primary text-on-primary">
          <div className="container-x flex max-w-[880px] flex-col gap-4 py-8 md:py-14">
            <Breadcrumbs items={[{ href: '/', label: 'Trang chủ' }, { href: '/tin-tuc', label: 'Tin tức' }, { label: post.title }]} />
            {post.category && (
              <Link href={`/tin-tuc?danh_muc=${post.category.slug}`} className="self-start rounded-full bg-accent px-3 py-1 text-label-md font-semibold text-on-accent">
                {post.category.title}
              </Link>
            )}
            <h1 className="text-h1-m font-bold md:text-h1">{post.title}</h1>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-body-sm text-on-dark-muted">
              <span className="inline-flex items-center gap-1.5">
                <User className="size-4 text-accent" aria-hidden /> {post.author || s.brandName}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-4 text-accent" aria-hidden /> {formatDate(post.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4 text-accent" aria-hidden /> {post.readingTime ?? 3} phút đọc
              </span>
            </div>
          </div>
        </header>

        <div className="container-x max-w-[880px] py-8 md:py-12">
          <img src={post.image} alt={post.title} className="-mx-4 mb-8 h-56 w-[calc(100%+2rem)] max-w-none object-cover md:mx-0 md:h-[420px] md:w-full md:rounded-lg" />
          {post.excerpt && <p className="mb-8 text-title-md font-medium text-primary">{post.excerpt}</p>}
          <div className="prose-content text-[17px] leading-[28px] md:text-body-lg">
            {post.content ? <RichText data={post.content as never} /> : post.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <aside className="my-10 flex flex-col items-start gap-4 rounded-lg border-l-4 border-accent bg-surface-alt p-6 md:flex-row md:items-center md:justify-between">
            <p className="text-title-md font-semibold">Cần tư vấn bảo vệ? Gọi {formatPhone(s.hotlines[0])}</p>
            <a href={telHref(s.hotlines[0])} className="btn-primary w-full md:w-auto">
              <Phone className="size-4" aria-hidden /> Gọi ngay
            </a>
          </aside>

          {post.tags.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="rounded-full bg-surface-alt px-3 py-1 text-body-sm text-muted">
                  #{t}
                </span>
              ))}
            </div>
          )}
          <ShareButtons url={url} title={post.title} />
        </div>
      </article>

      {related.length > 0 && (
        <section className="section bg-surface-alt">
          <div className="container-x">
            <h2 className="heading-xl mb-8">Bài viết liên quan</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </section>
      )}
      <JsonLd data={ld} />
    </>
  )
}
