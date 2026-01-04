export function Dog(name){
    this.name = name
    this.bark = function(){
        console.log(`${this.name}: barks`);
    }
}