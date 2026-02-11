// //Exercise using Objects
// const product={
//     itemName: "Flower",
//     price: 50,
//     discount: 20,
//     itemCode:"F40"
// }

// // By factory Function.
//  function createProduct(name, price,discount,itemCode){
//     return{
//         itemName:name,
//         price:price,
//         discount:discount,
//         itemCode:itemCode
//     }
//  }

//  const football=createProduct('football',400,10,'9002HJ');


 //Constructor Function (only using pascale name covention);


 function product(name, price,discount,itemCode){
    this.itemName=name;
    this.price= price;
    this.discount=discount;
    this.itemcode=itemCode;
    this.discountValue=function(){
        return price*discount/100;
    }
 }
 const mobile= new product('oneplus Nord',300000,56,'opp300');
