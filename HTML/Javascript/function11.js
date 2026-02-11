let bread1=prompt("which brand would you like to  have:- ");
let veggies=prompt("what are your favorite veggies");
let sauce=prompt("Which sauce would you like to have:- ");

function makesandwich(bread){
let sandwich= bread1 +" bread" + veggies + " " + sauce + "sandwich is ready";
return sandwich;
}
let vegsandwich=makesandwich(bread1,veggies,sauce );
console.log(vegsandwich);