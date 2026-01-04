export function Square(side){
    this.side = side
    this.area = function(){
        return this.side ** 2;
    }
}