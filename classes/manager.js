import { Employee } from "./employee.js";

export class Manager extends Employee{
    constructor(salary){
        super(salary)
    };
    work(){
        console.log("Manager is managing");
    };
};