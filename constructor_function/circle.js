export function Circle(radius){
    this.radius = radius
    this.area = function(){
        return this.radius ** 2 * Math.PI;
    };
};