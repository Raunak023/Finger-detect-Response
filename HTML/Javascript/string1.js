let raunak = document.querySelector('button');
raunak.addEventListener('click', inputMsg);
function inputMsg(){
    let Name=prompt("Enter Name of Student");
    raunak.textContent='Roll No. 1:' +Name;
}
var fav="raunak kumar shrivastava ";
console.log(fav.length)

console.log(fav[0]);
console.log(fav[10]);


console.log(fav.indexOf("kumar"));

console.log(fav.slice(7,12));

var srk="My name is raunak kumar shrivastava";
console.log(srk.toUpperCase());






