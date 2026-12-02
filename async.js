// // shallow copy
// // deep copy

// // let array = [1,2,3,[1,4,5]];

// // // let array2 = [...array];

// // let array2 = structuredClone(array);

// // console.log(array,'araay1')
// // console.log(array2,'array2')

// // array[1]=100;
// // array2[2]=1000;
// // array2[3][0]=20000;

// // console.log(array,'araay1')
// // console.log(array2,'array2')

// let obj={
//     id:'1',
//     name:'zubair',
//     email:'zubair@gmail.com',
//     details:{
//         age:12,
//         gender:'m'
//     }
// };

// let obj2=structuredClone(obj);

// obj2.id='123';
// obj2.details.age=15;
// console.log(obj)
// console.log(obj2);

// //javascript object notation
// let array = [1,2,3,[1,4,5]];
// //convert object to json
// let obj12 = JSON.stringify(array);//imagine kra hamne ye dusre langugae se data rha
// let obj3 = JSON.stringify(obj);

// // convert json to js object
// let convertData = JSON.parse(obj12);

// console.log(convertData);
// let convertedObject = JSON.parse(obj3);
// console.log(convertedObject);

// localStorage.setItem("userObject",obj3);
// console.log(JSON.parse(localStorage.getItem("userObject")));

// // localStorage.setItem("username","shahzaib");

// // let username = localStorage.getItem("username");
// // console.log(username);
// // localStorage.removeItem("username");

// // localStorage.clear();

document.cookie = "user=shahzaib-rehman sahab; max-age=30; path=/";

// document.cookie = "user=; max-age=0; path=/";

// function one() {
//     console.log("One");

//     two();
// }

// function two() {
//     console.log("Two");

//     three();
// }

// function three() {
//     console.log("Three");
// }

// one();

// setInterval(()=>{
//     console.log("Hello wolrd");
// },3000)

// function sayHello() {
//     console.log("Hello!");
// }

// function greet(callback) {
//     callback();
// }

// greet(sayHello);

// let array=[1,2,3,4,5];

// array.forEach(print)

// function print(element){
//     console.log(element);
// }

const xhr = new XMLHttpRequest();

xhr.open("GET", "https://jsonplaceholder.typicode.com/todos/1", true);

xhr.onload = function () {
  if (xhr.status === 200) {
    console.log(xhr.responseText);
    console.log(JSON.parse(xhr.responseText));
  } else {
    console.log("Error occurred");
  }
};

xhr.send();

function greet(name, callback) {
  console.log("Hello " + name);
  setTimeout(() => {
    callback();
  }, 3000);
}

function goodbye() {
  console.log("Goodbye");
}

greet("Rahul", goodbye);

[1, 2, 3, 4, 5].map(function (element) {
  console.log(element);
});

// const proposal = new Promise((accept,reject)=>{
//     let success = false;

//     if(success){
//         accept("promise resolved");
//     }else{
//         reject("promise rejected");
//     }
// })

// console.log(proposal);

// async function greet(){
//     return 'hello';
// }

// greet().then((resoposne)=>{
//     console.log(resoposne);
// })

// function getData() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       reject("error received");
//     }, 2000);
//   });
// }

// async function showData() {
//   try {
//     const response = await getData();
//     console.log(response);
//   } catch (e) {
//     console.log(e);
//   }
// }

// proposal
//   .then((message) => {
//     console.log(message);
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => {
//     console.log("operation completed");
//   });

// showData();

fetch("https://jsonplaceholder.typicode.com/todos/1").then((response)=>{
    console.log(response);
    response.json().then((data)=>{
        console.log(data);
    })
}).catch((error)=>{
    console.log(error);
})

async function getData(){
    try {
        const response =await fetch("https://jsonplaceholder.typicode.com/todos/1");
        const data =await response.json();
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

getData();
