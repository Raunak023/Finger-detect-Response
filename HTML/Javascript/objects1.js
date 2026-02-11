let lecture=10;
let raghav=90;
console.log(raghav);

// const course={
//     lecture:10,
//     section:3,
//     title: "java script",
//     notes:{
//         introduction:"Welcome to javascript course"
//     },
//     enroll(){
//        console.log("You are enrolled");
//     }
// }
// course.enroll();
// console.log(course.lecture);


// Factory funtion
function createcourse(title){
return{
       
        title: title,
        enroll(){
           console.log("You are enrolled");
        }
    }
}

//Constructor Function.

function Course(title){
    this.title=title,
    this.enroll=function(){
        console.log("You are sucessfully enrolled");
    }
}

const course=  new Course('javascript');
course.enroll();
delete course.title;    // You can delete by delete function
console.log(course);
course.checkEnroll=function(){     // You can create new function.
    console.log("30 users are enrolled");
}


//Primitive data type.
let number=20;
//pass by value
let number_2=number;
number=15;
console.log(number);
console.log(number_2);

//Reference data types

let obj={number: 20};
let obj2=obj;
console.log(obj);
console.log(obj2);

//pass by value

const coursee={
    title1:'javascript',
    enrollpp(){
        console.log("You are  successfully enrolled");
    }
}
  
const course_2={...coursee}  // by doing this "all the content are copied in course_2.


// const course=object.assign({},coursee);  this is also key to copy the object.


// BY FOR IN loops
for(let key in coursee){               // third way to copy object
    console.log(key,coursee[key]);
}

//By for off loops                      // fourth way 
for(let key of  Object.keys(coursee)){
    console.log(key, coursee[key]);
}

