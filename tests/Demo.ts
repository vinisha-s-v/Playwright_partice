import { log } from "console";
import { hasJSDocParameterTags } from "Typescript";

let message:String="Hello";//wanat assign type in typescript

//js is dynamic type which means which understand dynmaicaly without specify the type
//js is a static type which means want specify the type of data 


//message=2; cannt reasign to number type
message="hai"//its possible

let age:number=22;
let isActive:boolean=false;
let mark1:number[]=[22,34,5,6]
//we can use any if we dont known which data is
let data:any="haiiiiiii"
data=42;

console.log(message)
console.log(age)
console.log(mark1)
console.log(isActive)


//functions

function add(a:number,b:number) :number//if it return we also want specify the return type
{
    return a+b;
}

add(2,5)


//objects

let user:{name:string,age:number}={name:"vinisha",age:5}
user.location="kochi" //in js we can add like this but not in ts its shows warning but we can compile that
//microsoft  developed
//js ts

//Typescript is a superset of javascript which means it has all the features of js and also has some additional features like static typing, interfaces, classes etc.


let str:string="hello"

let i:any="hai"
i=22
let age1:number=22;
console.log(str)
console.log(age1)
let b:boolean=false;
console.log(b)

let arr:number[]=[1,2,3,4,5]


function sum(a:number,b:number):number
{
   return a+b
}
var result = sum(2,7);
console.log(result)

let person:{name:string,age:number,gender:string}={name:"Anju",age:22,gender:"female"}

console.log(person)