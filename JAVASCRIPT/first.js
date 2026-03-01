fullName= 'shivya';
let age=21;
age=23;
price=12.5;
console.log("Radhe Radhe");
console.log(age);

//DataType
let x = BigInt("123");
console.log(x);
let y= Symbol("hyy!")
console.log(y)

// creat object
const student={
    pooraName :"shirsh",
    age:20,
    cgpa:8.2,
    isPass:true
};
student.age=student.age+1;
console.log(student);
console.log(student.pooraName);
console.log(student["age"]);

//Arithmetic oprator
let a=5;
let b=2;

console.log("a is",a,"& b is",b);
console.log("a+b=",a+b);
console.log("a-b=",a-b);
console.log("a*b=",a*b);
console.log("a/b=",a/b);
console.log("a%b=",a%b);
console.log("a**b=",a**b);//5^2=25

//unary oprator
let c=7;
let d=4;

console.log("c is",c,"& d is",d);

console.log("c++ =",c++);
console.log("c ic",c);
console.log("++c",++c);

console.log("c-- =",c--);
console.log("c ic",c);
console.log("--c",--c);

//comparison oprator
let m=6;//number
let n="6";//string

console.log("6==6",m==n);//check eual to
console.log("6!=6",m!=n);//check not eual to
console.log("6===6",m===n);//check eual to and data type
console.log("6!==6",m!==n);//check not eual to and data type

//conditional statement
let mode="dark";
let color;

if(mode==="dark"){
    color="black";
}
 else if(mode==="light"){
    color="white";
}
console.log(color);

//Take user input
//alert("hello!");//one time popup
// let Name=prompt("enter your name");
// console.log(Name);

//for-of loop . This is used in array and string
let str="Jiya soni";
let size=0;
for(let i of str){
    console.log(i);
    size++;
}
console.log("size is:" ,size);

//for-in loop . this is used in object
const child={
    pooraName :"shirsh",
    age:20,
    cgpa:8.2,
    isPass:true
};
 for(let key in child){
    console.log("key is",key,":","value is",child[key]);
 }

 //Template Literals
 let obj ={
    item:"pen",
    price:10
 };

 console.log("The cost of",obj.item,"is",obj.price,"rupees")//common tarika
 let output = `The cost of ${obj.item} is ${obj.price} rupees`;//template literals tarika
 console.log(output);

 //escape character 
 let string ="jiya\nsoni";
 let string2 ="jiya\tsoni";
 console.log(string.length);
 console.log(string);

 //string methods
 let text=" Jiya Soni  ";
 text = str.toUpperCase();
 console.log(text);
  
//  let newText =str.toLowerCase();
 console.log(str.toLowerCase());

 console.log(str.trim());

console.log(str.slice(2));







