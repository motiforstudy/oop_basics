export function Animal(name){
    this.name = name
    this.speak = function(){
        console.log(`${this.name}: makes a sound`);
    }
}