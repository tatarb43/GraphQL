import { Injectable } from '@nestjs/common';
import { Product } from './models/product.module';
import { Seller } from './models/seller.model';
import { Category } from "./models/category.model";

@Injectable()
export class ProductsService {
    private sellers : Seller[] = [
        {id:"1", name:"Nike", rating: 4.8},
        {id:"2", name:"Adidas", rating: 4.5},
    ];

    private categories : Category[] = [
        {id:"1", name:"Обувь"},
        {id:"2", name:"Одежда"},
        {id:"3", name:"Аксессуары"},
    ];


    private products = [
        {
            id: '1',
            name: 'Кроссовки Nike Air Max',
            price: 67000,
            image: 'nike.jpg',
            sellerId: '1',
            categoryId: '1',
        },
        {   id: '2',
            name: 'Кофта крутая и красивая',
            price: 5000,
            image: 'hoodie.jpg',
            sellerId: '2',
            categoryId: '2',
        },
        {   id: '3',
            name: 'Рюкзак афигенный Adidas',
            price: 10000,
            image: 'backpack.jpg',
            sellerId: '3',
            categoryId: '3',
        }, 
    ]

    findAll(): Product[] {
        return this.products.map(p => this.enrichProduct(p));
    }

    findOne(id: string): Product | undefined {
        const product = this.products.find(p => p.id === id);
        return product ? this.enrichProduct(product) : undefined;
    }

    private enrichProduct(product : (typeof this.products)[number]) : Product {
        return{
            ...product,
            seller: this.sellers.find(s => s.id === product.sellerId)!,
            category: this.categories.find(c => c.id === product.categoryId)!,
        }
    }

    findAllCategories(): Category[] {
        return this.categories;
    }
}

//Тут проходит вся логика, здесь всё комбайнится, в resolver всё отдаётся либо получается 
