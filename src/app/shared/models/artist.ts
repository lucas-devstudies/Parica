export class artist{
    name!:string;
    photo!:string | File;
    background!:string | File;
    works!:work[]
}
export class work{
    name!:string;
    history!:string;
    description!:string;
    date!:string;
    techniques!: technique[];
}
export class technique{
    name!:string;
}