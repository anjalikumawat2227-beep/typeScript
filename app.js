"use strict";
//Type Inference :---sabse pehli bar jo data pass kroge usko data type vo dhudko assing krdega   
// let a = "hello" //type script known as a string 
Object.defineProperty(exports, "__esModule", { value: true });
//. Type annotation :-- data type hum provide krege 
// let a:string ="hello"
//Basic Types 
// 1. Peimitive types(number, string, boolean)
// 2. Arrays
// 3. Tupples
// 4. Enum
// 5. Any ,Unknown ,void ,null , undifined,Never
//primitive
// let a :string = "hello"
// let b :number = 50
//array
// let arr: number[] = [1,2,3,4]
// let arr: any[] =[1,2,3,"hello",null,undefined,true] 
//tupple
// let arr: [number,string] = [22 ,"harsh"]
//Enums:- Enumerations
// enum UserRole {
//     ADMIN = "admin",
//     GUEST = "guest",
//     SUPER_ADMiN = "super_admin"
// }
// UserRole.ADMIN
// Any ,Unknown ,void ,null , undifined,Never
// let a: number; 
// let a; //any
// let a:unknown;
// a=12
// a="harsh"
// if(typeof a === "string"){
//     a.toLowerCase()
// }
// function abc():number{
//     return 12
// }
// let a:null
// a = "hello" //error
// let a: string |null
// a = 'helo' //right
// a = null
//union 
// type val = string | number
// let a :val = "helo"
// console.log(a)
//aliase
// type value = string | number | boolean
// function get(use : value){
//   return use
// }
// console.log(get("anjali"))
// Object
// type UserObj={
//     name:string,
//     age:number,
//     company:string,
//     address:{
//         street:string,
//         city:string,
//         state:string
//     }
//     employeeId?:string //optional
// } 
// let user:UserObj={
//     name:"rahul",
//     age:34,
//     company:"crome",
//     address:{
//         street:"malabar road",
//         city:"bhopal",
//         state:"maharastra"
//     }
// }
// user.name ="pol"
//interface 
// interface User{
//   name:string;
//   age:number;
//   gender?:string;
// }
// function getuser(user:User){
//   return user
// }
// console.log(getuser({name:"anjali",age:23}))
//2. extends
// interface User {
//   name:string,
//   age:number
// }
// interface Admin extends User{
//   role:string
// }
// function get(admin:Admin){
//   return admin
// }
// console.log(get({name:"anjali",age:12,role:'admin'}))
//3. intersection 
// type User={
// name:string;
// age:number;
// }
// type Admin = User & {
//   getDetails(user:string):void
// }
// function abc(a:Admin){
//  a.getDetails("anjali")
// }
//fuctions 
// function abc(a:number,b:number):number{
//      return a+ b
//     }
//  console.log(abc(90,15))
//default 
// function abc(a:number,b:number=9):number{
//      return a+ b
//     }
//  console.log(abc(90))
//void :- if a function does not return anything 
// function abc():void{
//     console.log("hello")
// }
//callback
// let abc = (a:number,b:()=>number):number =>{
//      console.log(a)
//      let data = b()
//      return data + a
//     }
//  let val = abc(78,()=>{
//     return 10
//  })
//  console.log(val)
//rest perameter
// let sum =(...rest:number[])=>{
// let data = rest.reduce((a,v)=>a+v,0)
// return data
// }
// let res = sum(65,23,25,25,41,54,45)
// console.log(res)
//curring
// let sum =(a:number)=> (b?:number)=>{
//         if(b !== undefined) return sum(a+b);
//         return a;
//     };
// let data  = sum(56)(12)()
// console.log(data)
//# sourceMappingURL=app.js.map