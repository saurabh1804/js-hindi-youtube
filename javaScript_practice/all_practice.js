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

// console.log(typeof balance);
// console.log(typeof balance.toString());
// console.log(typeof balance.toString().length);

// const otherNumber=123.8966
// console.log(otherNumber.toPrecision(4));

// const number=1000000
// console.log(number.toLocaleString('en-In'));

// console.log(Math);
// console.log(Math.abs(4));
// console.log(Math.round(2.333));
// console.log(Math.round(2.566));
// console.log(Math.ceil(4.2));
// console.log(Math.floor(2.9));
// console.log(Math.min(4,6,8,2,1));
// console.log(Math.max(3,5,6,7,9));
// console.log(Math.random());
// console.log(Math.random()*10)+1;

//let myDate=new Date()
// console.log(myDate);
// console.log(myDate.toString());
// console.log(myDate.toISOString);
// console.log(typeof myDate);
//let myCreateDate=new Date(2023,0,23)
// console.log(myCreateDate.toDateString());
// console.log(myCreateDate.toLocaleString('en-In'));
// console.log(myCreateDate.toLocaleDateString('en-In'));
// console.log(myCreateDate.toLocaleString('en-Us'));

//let myTimeStamp=Date.now()
//console.log(myTimeStamp);
//console.log(myCreateDate.getTime());
// let myDate=new Date();
// console.log(myDate);
// console.log(myDate.toLocaleString('en-id'))
// console.log(myDate.getMonth());
// console.log(myDate.getMonth()+1);

// ARRAY PRACTICE QUESTION 

const myArray=[0,1,2,3,4,5]
// console.log(myArray);
// console.log(myArray[0]);
// myArray.push(6);
// console.log(myArray);
// myArray.pop(3);
// console.log(myArray);
// myArray.unshift(9);
// console.log(myArray);
// myArray.shift(9);
// console.log(myArray);
// console.log(myArray.includes(5));
// console.log(myArray.indexOf(9));
// console.log(myArray.indexOf(4));

// const newArray=myArray.join()
// console.log(myArray);
// console.log(typeof(newArray));

//slice,splice, slice return karta hai secup array
// console.log("A",myArray);
// const myn1=myArray.slice(1,3);
// console.log(myn1);
// console.log("B",myArray);
// const myn2=myArray.splice(1,3);
// console.log(myn2);


const marvel_heros=["thor" , "ironman" , "spiderman"]
const dc_heros=["superman" , "flash" , "batman"]
marvel_heros.push(dc_heros);
// // console.log(marvel_heros);
// // console.log(marvel_heros[3][1]);
const allHeros=marvel_heros.concat(dc_heros);
// console.log(marvel_heros);

const all_new_heros=[...marvel_heros , ... dc_heros];
//console.log(marvel_heros);
const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]];
const real_another_array=another_array.flat(Infinity);
//console.log(real_another_array);

console.log(Array.isArray("saurabh"));
// console.log(Array.from("Saurabh"));

let score1=100;
let score2=200;
let score3=300;
console.log(Array.of(score1 , score2 , score3));

