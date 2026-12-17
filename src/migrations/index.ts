import * as migration_20261215_090553_init from './20261215_090553_init';
import * as migration_20261215_091737_brand_update from './20261215_091737_brand_update';
import * as migration_20261215_093527_legal_update from './20261215_093527_legal_update';
import * as migration_20261215_095105_seo_industries from './20261215_095105_seo_industries';

export const migrations = [
  {
    up: migration_20261215_090553_init.up,
    down: migration_20261215_090553_init.down,
    name: '20261215_090553_init',
  },
  {
    up: migration_20261215_091737_brand_update.up,
    down: migration_20261215_091737_brand_update.down,
    name: '20261215_091737_brand_update',
  },
  {
    up: migration_20261215_093527_legal_update.up,
    down: migration_20261215_093527_legal_update.down,
    name: '20261215_093527_legal_update',
  },
  {
    up: migration_20261215_095105_seo_industries.up,
    down: migration_20261215_095105_seo_industries.down,
    name: '20261215_095105_seo_industries'
  },
];
