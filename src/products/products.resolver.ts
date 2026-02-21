import { Resolver, Args, ID, Query } from '@nestjs/graphql';
import { Product } from './models/product.module'
import { ProductsService } from './products.service';
import { Category } from './models/category.model';

@Resolver(() => Product)
export class ProductsResolver {
    constructor(private productsService: ProductsService) {}

    @Query(()=> [Product])
    products(): Product[] {
        return this.productsService.findAll();
    }

    @Query(() => Product, { nullable: true })
    product(@Args('id', { type: () => ID }) id: string): Product | undefined {
        return this.productsService.findOne(id);
    }       

    @Query(() => [Category])
    categories(): Category[] {
        return this.productsService.findAllCategories();
    }
}
//Штука кортая в себе обрабатывает вход и выход и отвечает нам конкретными данными
