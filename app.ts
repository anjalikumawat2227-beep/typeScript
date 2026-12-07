//Type Inference :---sabse pehli bar jo data pass kroge usko data type vo dhudko assing krdega   
// let a = "hello" //type script known as a string 

//. Type annotation :-- data type hum provide krege 
// let a:string ="hello"

// -----------------------------------------------------------------------
/** Basic Types 
1. Peimitive types(number, string, boolean)
2. Arrays
3. Tupples
4. Enum
5. Any ,Unknown ,void ,null , undifined,Never
**/

//  -------------------------------------------------------------------------

//  * primitive
// let a :string = "hello"
// let b :number = 50

// ------------------------------------------------------------------------------

//any :-- the type that switches the TYPESCRIPT off (we are never prefer use this type in our code )
// let apidata:any ={title:"this is title"}
// apidata.titel.toUpperCase() //no error here...

// let apiData = {title:"ts title"} //ts inferance the type of title
// apiData.titel.toUpperCase()//ts show the error 

// let arr: any[] =[1,2,3,"hello",null,undefined,true]

//------------------------------------------------------------------------------
//array
// let arr: number[] = [1,2,3,4]
// let arr :Array<number>= [1,2,3,4]
// arr.push(5)

// let arr:Array<string> =["riya","savita","arina"]
// let arr :string[] = ["riya","rohan","sheema"]
// arr.push("gina")

//array of an array
// let arr:number[][] = []


//Empty array need type other wishe ts infere it as any Type
//  let arr =[] //ts infere any type (let arr:any = [])
//  arr.push("hello")
//  arr.push(23)

 //corret way 
//  let arr:number[] = []
//  arr.push("hello")//ts show error
// arr.push(24)

//Readonly aarray

// let arr: readonly string[] = ["riya","rohan","  siva"]
// arr.push("yung")// you can not update this array only read 

//-------------------------------------------------------------

//Tupple :-- fixed length, each position has a meaning 
// A tupple is an array with fixed number of item,where each position has its own type
//we are only use tupple when we have only 2 to 3 number of type item ...not for multiple number of item 
// let arr: [number,string] = [22 ,"harsh"]

// -----------------------------------------------------------

//Type aliases :- always define in pascalcase
// type Auther ={
//   name:string,
//   githubUserName:string
// }

// type Course= {
//   readonly _id:string,
//   title:string,
//   discription:string,
//   author:Auther,
// teg:string[]
// }
//--------------------------------------------------------
//Object types
// type User ={
//   readonly _id:string, //you can oly read this property can't chance it
//   name:string,
//   age?:number, //now it is optional and undifined if it is left out
//   skills:string[]
// }

// let user:User ={
//   _id :"dfjfgj",
//   name:"ankit",
//   // age:20,
//  skills:["python","java","ts"]
// }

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
// user.address.city ="shreenagar"

//----------------------------------------------------------------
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
// let abc =(a:number, b:()=>number):number=>{
//   let data = b()
//   return a+data
// }

// let val = abc(78,()=>10)
// console.log(val)

// function onTokenResive(callback:(token:string)=>void){
// callback("")
// }
// onTokenResive((token)=>console.log(token))

//rest perameter
// function sum(...amount:number[]){
//   return amount.reduce((total,n)=>total+n,0)
// }
// let result = sum(3,4,5)
// console.log(result)

//curring
// let sum = (a:number)=>(b?:number)=>{
//   if(b !== undefined) return sum(a+b)
//     return a
// }

// let result = sum(3)(4)() 
// console.log(result)

//function overloading
// function abc(a:string):void;
// function abc(a:"string",b:number):number

// function abcd(a:any,b?:any){
//   if(typeof a==="string" && typeof b===undefined){
//     console.log("hey")
//   }
//   if(typeof a ==="string" && typeof b === "number"){
//     return 123;
//   }
//   else throw new Error("somthing is wrong");
// }
// abcd("hey")
// abcd("helo",12)

//-----------------------------------------------------------------------

//uninon and literal types

// Uninon type means a value can be one of several type,
// type CourseId = string | number
// let courseId:CourseId = 234

// //uninon literals:-
// type Role = "user" | "Admin" |'Mentor' 
// type HttpMethod = "GET" | "POST" | "PATCH"| "PUT" | "DELETE"

// let httpMethod :HttpMethod = "GET"
// let role :Role = "student" //show ts error

// type User= {name:string ,role:Role}
// let user:User = {name:"amit",role:"Mentor"}
 
//uninons of object shape 
// type Course = {id:string ,title:string}
// type FatchResult = {ok:true , data:Course[]} | {ok:false , error:string}

//Narrowing :- Unions are useful because of narrowing: after an if check, TypeScript knows which member you're dealing with inside that branch. Most of these checks are normal JavaScript you already write.
// function fromatId(id:string| number){
//   if(typeof id === "number"){
//      return `C-${id.toFixed(0)}`;
//   }
//   id.toLowerCase()
// }

//-------------------------------------------------
//interface vs types
// interface Course {
  //   id: string;
  //   title: string;
  //   price: number;
  //   description?: string;
  // }
  
  // For object shapes, this means exactly the same:
  // type CourseType = {
    //   id: string;
    //   title: string;
    //   price: number;
    //   description?: string;
    // };
    
// Extending shapes
// interface User{
//   readonly _id:string,
//   name:string,
//   age:number
// }
// interface Admin extends User{
//   role:"Admin"| "User" | "Mentor"
// }

// let user:User={
// _id:"abc56",
// name:"arpita",
// age:23
// }

// let user:Admin={
// _id:"abc56",
// name:"arpita",
// age:23,
// role:"Mentor"
// }

// type User ={
//   readonly _id:string,
//   name:string,
//   age:number
// }
// type Admin = User & {
//   role:"Admin" | "User" | "Mentor"
// }

// let user:Admin={
//   _id:"abd45",
//   name:"rachna",
//   age:34,
//   role:"User"
// }

// Declaration merging (interfaces only)
// interface:-If you declare the same interface twice, TypeScript merges the two declarations into one
// interface AppConfig {
//   port: number;
// }
// interface AppConfig {
//   mongoUri: string;
// }

// const config: AppConfig = { port: 3000, mongoUri: "mongodb://localhost/kodr" }; // needs both


// type DbCourse = {id:number,title:string};
// type ApiCourse =DbCourse & {id:string} // no error here...

// const c:ApiCourse={id:678,title:"hello"} // ❌ Error: Type 'string' is not assignable to type 'never'

// interface DbCourse {id:number,title:string}
// interface ApiCourse extends DbCourse {// ❌ Error: Interface 'ApiCourse' incorrectly extends 'DbCourse'.
//   id: string;                            //    Types of property 'id' are incompatible.
// }

//------------------------------------------------------------------
// unknown, `as` and `satisfies`

//unknown
// let formApi :unknown = JSON.parse('{"title":"Ts"}')
// // formApi.title  // ❌ Error: 'fromApi' is of type 'unknown'
// if(formApi !== null && typeof formApi === "object" && "title" in formApi){
//   formApi.title // ✅ allowed after narrowing
// }

//satisfies
// type ModelConfig = {
//   provider: "mistral" | "groq" | "openai";
//   model: string;
//   temperature: number;
// };
// const annotated: ModelConfig = { provider: "mistral", model: "mistral-small-latest", temperature: 0 };
// annotated.provider  // type: "mistral" | "groq" | "openai" (the detail is lost)

// const annotated = {
//    provider: "mistral",
//    model: "mistral-small-latest",
//    temperature: 0,}satisfies ModelConfig;
// annotated.provider // type: "mistral" (still checked, nothing lost)

//as
// function fetchresponse(){
//   return JSON.parse('{"status":"ok"}') as {status :string}
// }

//------------------------------------------------------------------------
//keyof and typeof and indexed access

//typeof
// const user ={
//   _id:"45fgh",
//   name:"amit",
//   role:"admin"
// }
// type Admin = typeof user

//keyof 
// type Role = "Admin" | "Student" | "Mentor"
// interface User {
//   readonly _id:string,
//   name:string,
//  role:Role
// }

// type UserKeys = keyof User // "_id" | "name" | "role"
// let key : UserKeys
// key = "_id"

//indexed access
// interface Course {
//   id: string;
//   price: number;
//   author: { name: string; githubUsername: string };
//   modules: { title: string; durationMin: number }[];
// }

// type Price = Course["price"]
// type Author = Course["author"]
// type Module = Course["modules"][number]

// let title :Module["title"] = "hello"
// let durationMin :Module["durationMin"]=45

// function autherCard(author:Course["author"]){
//   return `Name:${author.name} and GitHubName:${author.githubUsername}`
// }
// let card = autherCard({name:"amit",githubUsername:"amitGit"})
// console.log(card)

//-------------------------------------------------------------------------

//`as const` vs enums
// let user={
//   name:"amit",
//   role:"admin"
// }as const //you can only read this object but can't update or rewrite it

// user.name = "manger" //show error "this property is readonly property"

// enum Role {
//   Admin="admin",
//  Manager="manager",
//  Employee= "empolyee"
// }

// let user ={
//   _id:"1",
//   name:"Alice",
//   role:Role.Admin
// }

//-------------------------------------------------------------------------

//Generics
// Gereric function:-hum ek function ko use krte time bata skte hai ki function argument ko kis type se treat kare
// function abcd<T>(a:T){}
// abcd<string>("helo")
// abcd<number>(23)
// abcd(true)

//Generic interface
// interface User<T>{
//   name:string
//   age:number
//   key:T
// }
// function abcd(user:User<string>){
//  return user
// }
// abcd({name:"foo",age:45,key:"heli"})

// function abcd<T>(a:T,b:T):T{
//   // return a
//   // return "hel0000"
//   return "hey" as T
// }
// abcd<string>("helo",'hey')

//Type Asserstions :- when you know the variable type as compare to ts
// let a:any = 12;
// (a as number).toFixed(2)
// (<number>a).toFixed(2)

//----------------------------------------------------------------------------

//Async: `Promise<T>` & async iterables
// interface User{
//   readonly _id:string,
//   name:string,
//   role:string
// }

// function getUserData(id:string):Promise<User>{
//   return Promise.resolve({
//   _id:id,
//   name:"ruhi",
//   role:"employee"
//   })
// }
//return type of function
// type UserData = Awaited<ReturnType<typeof getUserData>>

// async function count() { return 42; }

//--------------------------------------------------------------------------
//utility type

/**
 * user={_id,name,hashPassword,email,createdAt,updatedAt}
 * 
 * req.body={name,password,email}
 * 
 * req.res ={_id,name,email}
 */
type Role = "student" | "mentor" | "admin";

interface User{
 readonly _id:string,
  name:string,
  email:string,
  role:Role,
  hashPassword:string,
  createdAt:Date,
  updatedAt:Date
}

type UserReqBody = Pick<User, "name" | "email" | "role" | "hashPassword"> 
type UserResBody = Omit<User,"hashPassword" |"createdAt" | "updatedAt">
type updateUserBody = Partial<User>
type ReadonlyUser = Readonly<User>
type requiredUser = Required<User>

const userCache:Record<string ,User>= {
"user_1":{
  _id:"fdgh",
  name:"alice",
  email:"kdhf@kdhf",
  role:"admin",
  createdAt:new Date(),
  updatedAt:new Date(),
  hashPassword:"dfjhhfg"
},
"user_2":{
   _id:"fdgh",
  name:"alice",
  email:"kdhf@kdhf",
  role:"admin",
  createdAt:new Date(),
  updatedAt:new Date(),
  hashPassword:"dfjhhfg"
}
}








