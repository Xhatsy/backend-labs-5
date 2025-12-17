import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { Category } from '../categories/category.entity';
import { Product } from '../products/product.entity';

export default class MainSeeder implements Seeder {
  async run(dataSource: DataSource, factoryManager: SeederFactoryManager): Promise<void> {
    const categoryRepo = dataSource.getRepository(Category);
    const productRepo = dataSource.getRepository(Product);

    const categories = await categoryRepo.save([
      { name: 'Electronics', description: 'Devices and gadgets' },
      { name: 'Furniture', description: 'Home and office furniture' },
    ]);

    await productRepo.save([
      { name: 'ACC', price: 2000, category: categories[0] },
      { name: 'Monster', price: 200, category: categories[0] },
      { name: 'Mango', price: 100, category: categories[1] },
    ]);
  }
}
