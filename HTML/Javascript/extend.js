class Product{
    constructor(itemName){
      this.itemName=itemName;
    }
    getItemname(){
        return this.itemName+"is a product";
    }

}
class furniture extends Product{
constructor(itemName){
    super(itemName);
}
getItemname(){
    return this.itemName +" is a fiuniture"
}
}
let pencil=new Product('Pencil',8,2,'JS2002');
let chair = new Product('chair',800,233,'xdmd');