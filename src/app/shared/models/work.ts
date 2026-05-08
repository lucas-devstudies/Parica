import { Technique } from "./technique";

export class Work{
    img!: string | File;
    name!:string;
    history!:string;
    description!:string;
    date!:string;
    techniques!: Technique[];
}