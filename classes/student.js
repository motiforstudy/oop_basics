import { Person } from "./person.js";

export class Student extends Person{
    constructor(name, school){
        super()
        this.name = name;
        this.school = school;
    };
    study(){
        console.log(`${this.name} is studing at ${this.school}`);
    };
};