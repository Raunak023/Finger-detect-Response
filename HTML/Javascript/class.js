// Declearing class

class Product{
    constructor(itemName,price,discount,itemCode){
        this.itemName= itemName;
        this.price= price;
        this.discount= discount;
        this.itemCode= itemCode;
    }

}
let pencil=new Product('Pencil',8,2,'JS2002');

const Product1 = class Product{    // object maker
    constructor(itemName,price,discount,itemCode){
        this.itemName= itemName;
        this.price= price;
        this.discount= discount;
        this.itemCode= itemCode;
    }
    get getdiscountValue(){
        return this.discount
    }
    set setdiscountValue(value){
     this.discount=value;
    }


};

let chair = new Product1('chair',800,233,'xdmd');




