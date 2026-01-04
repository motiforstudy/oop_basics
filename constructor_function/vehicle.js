export function Vehicle(type){
    this.type = type
    this.describe = function(){
        console.log(`This is a ${this.type}`);
    }
}