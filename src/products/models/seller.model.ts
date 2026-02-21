import { Field, Float, ID, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class Seller {
    @Field(() => ID)
    id: string;

    @Field()
    name: string;

    @Field(() => Float)
    rating: number;
}