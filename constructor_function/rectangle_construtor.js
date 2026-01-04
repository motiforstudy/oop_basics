export function Rectangle(width, heigth){
    this.width = width;
    this.heigth = heigth;
    this.erea = function(){
        console.log(width * heigth);
    }
}