const array=[2,23,3,422,222,3,45,5,55];
console.log(array);
console.log(array[4]);
console.log(array.length);

//push
array.push(100);   //By push this item are include in array
console.log(array.push(100));

//unshift
array.unshift(0);              //ye starting me daal dega element ko
console.log(array.unshift(0));

//pop      
array.pop()               // ye last elemet ko remove kar deta hai
console.log(array.pop());

//shift 

array.shift()             //Ye starting se hata dega element ko
console.log(array.shift());


 array[6]=90000;        //6 place ko change kar diya.
 console.log(array);

  const names=["Raunak", "Gita", "Sita", "Palak", "Shyam", "Nita","Ambani"];
  console.log(names);
  console.log(names.indexOf("Shyam"));
console.log(names.lastIndexOf("Raunak"));
console.log(names.includes("Gita"));           // it will check it is exit or not

//concate
var ling1=["Raunak", "Gita", "Sita"];
var ling2=["Palak", "Shyam", "Nita"];
console.log(ling1.concat(ling2));

//slice
var ling1=["Raunak", "Gita", "Sita"];
var ling2=["Palak", "Shyam", "Nita"];
let name3=ling1.concat(ling2);
console.log(name3.slice(4));   // to remove a name or anyhin in array.
  
//spreaddot
var ling1=["Raunak", "Gita", "Sita"];     // by using spreaddot also you can add a arrays.
var ling2=["Palak", "Shyam", "Nita"];
var name9=[...ling1,...ling2];
console.log(name9);


//FOR loops
  for(let i=0;i<names.length;i++){
    // console.log(names[i]);
  }

//For of loops
for( let name of names){
    // console.log(name);
}


//Join

let student=['s','h','i','v','a'];
// console.log(student.join(' '));


//filters                  // ese condition aa jayega
let cities=[
    {name: 'Mumbai', population:23449000},
    {name: 'Banglore', population:239000},
    {name: 'Delhi', population:23449988},
    {name: 'Chennai', population:49000},
    {name: 'Lucknow', population:23000},
    {name: 'Hydrabad', population:49000},
];
// console.log(cities.filter(city=> { return city.population>300000}))

//Map method                                               // output me double hogya.
console.log(cities.map(city=> { return city.population*2}))

