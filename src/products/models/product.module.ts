import { Field, ID, Int, ObjectType } from "@nestjs/graphql";
import { Category } from "./category.model";
import { Seller } from "./seller.model";

@ObjectType() // Говорт GraphQL что это не обычный класс, а именно тип который нужно обработать GraphQLю, что это тип данных для схемы
export class Product {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field(() => Int)
  price: number;

  @Field({ nullable: true })
  image?: string;



  @Field(() => Seller)
  seller: Seller;

  @Field(() => Category)
  category: Category;
}