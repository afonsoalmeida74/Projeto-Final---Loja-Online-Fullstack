import 'dotenv/config';
import path from 'node:path';
export const config = {
  port: Number(process.env.PORT ?? 3000),
  jwtSecret: process.env.JWT_SECRET ?? 'development-only-secret-change-this-before-use',
  databasePath: path.resolve(process.env.DATABASE_PATH ?? './server/data/motora.sqlite')
};
