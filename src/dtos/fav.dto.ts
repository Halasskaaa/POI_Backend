import { IsInt } from "class-validator";

export class FavDto {
    @IsInt()
    userId: number
}