import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql', // বা 'postgres'
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'nest_api_db',
      autoLoadEntities: true, // এটি অটোমেটিক আপনার Entity ফাইলগুলো খুঁজে নেবে
      synchronize: true, // ডেভেলপমেন্টের সময় true রাখুন, প্রোডাকশনে false
    }),
    ProductsModule,
  ],
})
export class AppModule {}