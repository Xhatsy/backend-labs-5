import { DataSource } from 'typeorm';
import { runSeeders } from 'typeorm-extension';
import MainSeeder from './src/database/seeder';
import { Category } from './src/categories/category.entity';
import { Product } from './src/products/product.entity';

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [Category, Product],
  synchronize: true,
});

dataSource.initialize().then(async () => {
  await runSeeders(dataSource, { seeds: [MainSeeder] });
});
