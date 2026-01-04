export function Car(brand){
    this.brand = brand
    this.info = function(){
        console.log(`This is a ${this.brand} ${this.type}`);
    }
}