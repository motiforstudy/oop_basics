export function Phone(brand, model){
    this.brand = brand;
    this.model = model;
    this.detail = function(){
        console.log(`Phone: ${this.brand} ${this.model}`);
    }
}