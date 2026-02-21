import { Module } from '@nestjs/common';
import { ProductsResolver } from './products.resolver';
import { ProductsService } from './products.service';

@Module({
  providers: [ProductsResolver, ProductsService]
})
export class ProductsModule {}
//Это корень где всё подключается, сюда мы будем добавлять все наши резолверы и сервисы, которые будут работать с продуктами. В данном случае у нас есть ProductsResolver, который будет обрабатывать запросы и мутации, связанные с продуктами, и ProductsService, который будет содержать бизнес-логику для работы с продуктами.
//Некий корень нашей сущности продуктов
