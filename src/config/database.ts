import { fileURLToPath } from 'node:url';
import type { DataSourceOptions } from 'typeorm';

const base = fileURLToPath(new URL('..', import.meta.url)).replace(/\\/g, '/');

export function opcionesBD(env = process.env): DataSourceOptions {
  const produccion = env.NODE_ENV === 'production';
  return {
    type: 'postgres',
    ...(env.DATABASE_URL
      ? { url: env.DATABASE_URL, ssl: { rejectUnauthorized: false } }
      : {
          host: env.DB_HOST,
          port: Number(env.DB_PORT ?? 5432),
          username: env.DB_USER,
          password: env.DB_PASSWORD,
          database: env.DB_NAME,
        }),
    entities: [`${base}**/*.entity.js`],
    migrations: [`${base}migrations/*.js`],
    synchronize: !produccion,
    migrationsRun: produccion,
  };
}