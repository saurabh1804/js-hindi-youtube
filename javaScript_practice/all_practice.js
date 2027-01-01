// let myYoutubeName="saurabhSingh.com"
// let anothername=myYoutubeName
// anothername="chai aur code"
// console.log(myYoutubeName);
// console.log(anothername);

// let userOne={
//     email:"user@google.com",
//     upi:"user@ybl"
// }
// let userTwo=userOne
// userTwo.email="saurabh@google.com"
// console.log(userOne.email);
// console.log(userTwo.email);

//  const name="saurabh"
//  const repoCount=50
//  console.log(`hello my name is ${name.toUpperCase()} and my repo count is ${repoCount}`);
 //const gameName=new String('saurabhhc')
//  console.log(gameName.toUpperCase()); 
//  console.log(gameName[3]);
//  console.log(gameName.charAt(3));
//  console.log(gameName.indexOf('r'))
// const newString=gameName.substring(0,4)
// console.log(newString);
// const anotherString=gameName.slice(-8,4)
// console.log(anotherString);

// const newString="   saurabh   "
// console.log(newString);
// console.log(newString.trim())

// const url="     https://saurabh.com/saurabh%20singh     "
// console.log(url);
// console.log(url.trim());
// console.log(url.replace('%20' , '-'));
// console.log(url.includes('saurabh-singh'));
// const gameName=new string('hitesh-hc')
// console.log(gameName.split('-'));


//nums and methods
// const score=100
// console.log(score);
//const balance=new Number(100)
// console.log(balance);
// console.log(balance.toString());

// // console.log(typeof balance);
// // console.log(typeof balance.toString());
// // console.log(typeof balance.toString().length);

// // const otherNumber=123.8966
// // console.log(otherNumber.toPrecision(4));

// // const number=1000000
// // console.log(number.toLocaleString('en-In'));

// // console.log(Math);
// // console.log(Math.abs(4));
// // console.log(Math.round(2.333));
// // console.log(Math.round(2.566));
// // console.log(Math.ceil(4.2));
// // console.log(Math.floor(2.9));
// // console.log(Math.min(4,6,8,2,1));
// // console.log(Math.max(3,5,6,7,9));
// // console.log(Math.random());
// // console.log(Math.random()*10)+1;

// //let myDate=new Date()
// // console.log(myDate);
// // console.log(myDate.toString());
// // console.log(myDate.toISOString);
// // console.log(typeof myDate);
// //let myCreateDate=new Date(2023,0,23)
// // console.log(myCreateDate.toDateString());
// // console.log(myCreateDate.toLocaleString('en-In'));
// // console.log(myCreateDate.toLocaleDateString('en-In'));
// // console.log(myCreateDate.toLocaleString('en-Us'));

// //let myTimeStamp=Date.now()
// //console.log(myTimeStamp);
// //console.log(myCreateDate.getTime());
// // let myDate=new Date();
// // console.log(myDate);
// // console.log(myDate.toLocaleString('en-id'))
// // console.log(myDate.getMonth());
// // console.log(myDate.getMonth()+1);

// // ARRAY PRACTICE QUESTION 

// const myArray=[0,1,2,3,4,5]
// // console.log(myArray);
// // console.log(myArray[0]);
// // myArray.push(6);
// // console.log(myArray);
// // myArray.pop(3);
// // console.log(myArray);
// // myArray.unshift(9);
// // console.log(myArray);
// // myArray.shift(9);
// // console.log(myArray);
// // console.log(myArray.includes(5));
// // console.log(myArray.indexOf(9));
// // console.log(myArray.indexOf(4));

// // const newArray=myArray.join()
// // console.log(myArray);
// // console.log(typeof(newArray));

// //slice,splice, slice return karta hai secup array
// // console.log("A",myArray);
// // const myn1=myArray.slice(1,3);
// // console.log(myn1);
// // console.log("B",myArray);
// // const myn2=myArray.splice(1,3);
// // console.log(myn2);


// const marvel_heros=["thor" , "ironman" , "spiderman"]
// const dc_heros=["superman" , "flash" , "batman"]
// marvel_heros.push(dc_heros);
// // // console.log(marvel_heros);
// // // console.log(marvel_heros[3][1]);
// const allHeros=marvel_heros.concat(dc_heros);
// // console.log(marvel_heros);

// const all_new_heros=[...marvel_heros , ... dc_heros];
// //console.log(marvel_heros);
// const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]];
// const real_another_array=another_array.flat(Infinity);
// //console.log(real_another_array);

// //console.log(Array.isArray("saurabh"));
// // console.log(Array.from("Saurabh"));

// // let score1=100;
// // let score2=200;
// // let score3=300;
// // console.log(Array.of(score1 , score2 , score3));

// const obj1={1:"a",2:"b"}
// const obj2={3:"a",4:"b"}
// // const obj3={obj1,obj2}
// // console.log(obj3);
// //const obj3=Object.assign({},obj1,obj2)
// //console.log(obj3);
// const obj3={...obj1,...obj2}
// //console.log(obj3);

// const users=[
//     {
//         id:1,
//         email:"s@gmail.com"
//     },
//     {
//         id:2,
//         email:"saurabh@gmil.com"
//     },
// ]
// // users[1].email
// // console.log(tinderUser);
// // console.log(Object,key(tinderUser));
// // console.log(Object,values(tinderUser));

// // Destructuring (object)

// const course={
//     coursename:"JS in hindi",
//     price:"99",
//     courseInstructer:"saurabh"
// }
// //course.courseInstructer
// const {courseInstructer}=course
// //console.log(courseInstructer);

// const {courseInstructer:instructor}=course
// //console.log(instructor);


// /*            FUNCTION                       */
// function sayMyname(){
//     console.log("s");
//     console.log("A");
//     console.log("U");
//     console.log("R");
//     console.log("A");
//     console.log("B");
//     console.log("H");
//     sayMyname()
// }
// // function addTwoNumbers(number1,number2){
// //     console.log(number1+number2);
// // }
// // addTwoNumbers(3,4)
// // addTwoNumbers(3,"4")
// // addTwoNumbers(3,null)
// // const result=addTwoNumbers(3,5)
// // console.log("result is:",result);

// function addTwoNumbers(numbers1,numbers2){
//     let result=numbers1+numbers2;
//     return result;
// }
// //const result=addTwoNumbers(3,5)
// //console.log("result is:",result);

// function addTwoNumbers(numbers1,numbers2){
//     return numbers1+numbers2
// }
// const result=addTwoNumbers(3,5)
// //console.log("result is:",result);

// function loginUserMessage(username){
//   return `${username} just loggedIn`
//}
//console.log(loginUserMessage("saurabh"));

// // function loginUserMessage(username){
// //     if(username===undefined)
// //       //  console.log("please enter the user name");
// //     return `${username} just loggedIn`
// // }
// // //console.log(loginUserMessage());

// // function calculateCartPrice(number1,number2){
// //     return number1+number2;
// // }
// // //console.log(calculateCartPrice(400,500));

// // function calculateCartPrice(number1){
// //     return number1;
// // }
// // //console.log(calculateCartPrice(400,500,600,700));

// // function calculateCartPrice(...number1){
// //     return number1
// // }
// // //console.log(calculateCartPrice(400,500,600,700));

// // function calculateCartPrice(values1,values2,...numbers1){
// //     return numbers1;
// // }
// // console.log(calculateCartPrice(100,200,300,400,500));

// // const user={
// //     username:"saurabh",
// //     price:200030303
// // }
// // function handleObject(anyObject){
// //     console.log(`user name is{anyObject.username} and price is{anyObject.price}`);
// // }
// // handleObject(user)
// // handleObject({
// //     username:"saurabh",
// //     price:399
// // })

// // const myNewArray=[10,20,30,40];
// // function returnSecondValue(getArray){
// //    return getArray;
// // }
// // console.log(returnSecondValue(myNewArray));
// // console.log(returnSecondValue([3322,232,3233,2323]));

// // /*   SCOPE FUNCTION     */
// // let a=300
// // if(true){
// //     let a=10
// //     const b=20
// //     var c=30
// //     console.log("inner:",a);
// // }
// // console.log(a);
// // console.log(b);
// // console.log(c);

// /*        NESTED SCOPE      */

// function one(){
//     const username="saurabh"
//     function two(){
//         const website="youtube"
//         //console.log(username/website);
//     }
//    // console.log(username);
//    // two()
// }
// //one()

// if(true){
//     const username="saurabh"
//     if(username==="saurabh"){
//         const website="youtube"
//     //    console.log(username+website);
//   //      console.log(website);
//     }
// //      console.log(username);
// }

// //console.log(addOne(5));
// function addOne(num){
//     return num+1;
// }
// addOne(5);

// //console.log(addTwo(5));
// const addTwo=function addTwo(num){
//     return num+1;
// }
// addTwo(5)
// //console.log(addTwo(5));

// /*            #####   AERO_FUNCTION     ######         */

// const user={
//     username:"saurabh",
//     price:99,
//     welcomeMessage:function(){
//     //    console.log(`${this.username} welcome to website`);
//   //      console.log(this);
//     }
// }
// user.welcomeMessage();
// user.username="Saurabh";
// user.welcomeMessage();
// //console.log(this);
// function chai(){
//     //console.log(this);
// }
// chai();
// //function chai(){
//     let username="saurabh"
//     //console.log(this.username);
// }
// chai();

// const chai=function(){
//     let username="saurabh"
//     console.log(username);
// }
// chai();

// const chai=()=>{
//     let username="saurabh"
//     console.log(username)
// }
// chai();

// const addTwo=(num1,num2)=>{
//     return num1+num2;
//}
//addTwo();
//console.log(addTwo(3,4));

// const addTwo=(num1,num2)=>num1+num2
// console.log(addTwo(5,3));

// let addThree=(num1,num2,num3)=>num1+num2+num3
// console.log(addThree(5,4,9));

//IIFE

// function chai(){
//     console.log(`DB CONNECTED`);
// }
// chai();

// (function chai(){
//     console.log(`DB CONNECTED`);
// })();

// (function chaiAurCode(){
//     console.log(`DB CONNECTED`);
// })();

// (()=>{
//     console.log(`DB CONNECTED`);
// });

// ((name)=>{
//     console.log(`DB CONNECTED TWO ${name}`)
// })('saurabh');

// let val1=10;
// let val2=5;
// function addNum(num1,num2){
//     let total=num1+num2;
//     return total;

// }
// let result1=addNum(val1,val2);
// let result2=addNum(10,2);



/*       ####### CONTROL FLOW    #######           */

// if(2==="2"){
//     //console.log("executed");
// }
// //console.log("executed");

// if(2!=3){
//     console.log("executed");
// }

// const temperature=41;
// if(temperature<50){
//     console.log("temperature is grater than 41");
// }
// else{
//     console.log("temperature is less than 41");
// }

// const score=200
// if(score>100){
//     const power="fly"
//     console.log(`saurabh is always for prepare ${power}`);
// }

// const marks=31;
// if(marks==80){
//     console.log("mohan passed exam 1st position take a price a car");
// }
// else if(marks<80 && marks>70){
//     console.log("mohan passed exam 2nd position take a mobile");
// }
// else if(marks<40 && marks>30){
//     console.log("mohan passed exam 3rd position no take reward and punished own parents");

// }
// else{
//     console.log("mohan not passed exam");
// }


// const loggedInFromEmail=true
// const userloggedIn=true
// const dabitCard=true
// const loggedInFromGoogle=false
// if(userloggedIn && dabitCard){
//     console.log("Allow to buy a course");
// }

/*         #####      SWITCH       #####          */

// const month=3;
// switch(month){
//     case 1:
//         console.log("januaray");
//         break;
//         case 2:
//             console.log("february");
//             break;
//             case 3:
//                 console.log("march");
//                 break;
//                 case 4:
//                     console.log("april");
//                     break;
//                     case 5:
//                         console.log("default case match");
//                         break;
// }


/*              #####     turthy.js        ####          */
// const userEmail=[]; //"@saurabh1804" // ""
// if(userEmail){
//     console.log("got user email");
// }
// else{
//     console.log("don't have user email");
// }

// if(userEmail.length===0){
//     console.log("Array is empty");
// }

// const emptyObj={}
// if(Object.keys(emptyObj).length==0){
//     console.log("object is empty");
// }


//nullish coalescing operator(??):null undefined

// let val1;
// //val1=5??10
// //val1=null??
// val1=undefined??15
// //val1=null?10??10
// console.log(val1);


// condition?true:false
// const iceTeaPrice=100
// iceTeaPrice>=80?console.log("less than 80"):
// console.log("more than 80");

// for(let i=0;i<=10;i++){
//     const element=i;
//     console.log(element);
// }

// for(let i=0;i<=10;i++){
//     const element=i;
//     if(element==5){
//         console.log("5 is the best number");
//     }
// }

// for(let i=0;i<=10;i++){
//     console.log(`outer loop value: ${i}`);
//     for(let j=0;j<=10;j++){
//         console.log(`inner loop value: ${j}`);
//     }
// }

// let myArray=["flash","batman","superman"]
// console.log(myArray.length);
// for(let index=0;index<myArray.length;index++){
//     const element=myArray[index];
//     console.log(element);
// }

//BREAK

for(let music=1;music<=10;music++){
     if(music==5){
         console.log(`music`);
         break;
     }
      console.log(`music play only 5 time: ${music}`);
}
 console.log("music play only 5 time:");
 //console.log(`music play is continue ${music}`);

for(let i=1;i<=20;i++){
    if(i==10){
        console.log(i);
        break;
    }
   // console.log("i is running:",i);
}

// // continue
// for(let i=1;i<=10;i++)
// {
//     if(i==6);
//     continue;
    
// }
