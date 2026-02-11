 let raunak = document.querySelector('button');
raunak.addEventListener('click', inputMsg);
function inputMsg(){
    let Name=prompt("Enter Name of Student");
    raunak.textContent='Roll No. 1:' +Name;
}
