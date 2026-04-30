import { Technique } from "./technique";

export class Work{
    name!:string;
    history!:string;
    description!:string;
    date!:string;
    techniques!: Technique[];
}