import { Work } from "./work";

export class Artist{
    name!:string;
    photo!:string | File;
    background!:string | File;
    works!:Work[]
}