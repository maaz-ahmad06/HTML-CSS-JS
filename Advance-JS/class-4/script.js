// Synchronous JavaScript
// console.log("First")
// console.log("Second")
// console.log("Third")

// console.log("Start");
// const start = Date.now();
// while(Date.now() - start < 3000){
//     // keep looping until 3 seconds pass
// }
// console.log("After waiting")
// console.log("End");


// Asynchronous JavaScript
// console.log("Start");
// setTimeout(()=>{
//     console.log("Operation Completed");
// }, 3000);
// console.log("End");


// Promises
// const myPromise = new Promise((resolve, reject) => {
//   const success = true;
//   if (success) {
//     resolve("Operation successfull!");
//   } else {
//     reject("Something went wrong!");
//   }
// });

// myPromise
//   .then((result) => console.log(result))
//   .catch((error) => console.log(error))
//   .finally(() => console.log("Promise Completed"))

// API Fetching
// const response = fetch("https://jsonplaceholder.typicode.com/posts").then((result) => {
//   return result.json();
// }).then((data) => {
//     return data;
// }).catch((error) => {
//     console.error("Error", error);
// })


// Async nad Await
// const result = async ()=> {
//     let posts = await fetch("https://jsonplaceholder.typicode.com/posts");
//     let data = await posts.json();
//     // console.log(data);
//     data.forEach(element => {
//         console.log(element.title);
//     });
// }
// result();


// IIFE
console.log("start");
(function(){
    console.log("Hello World!");
})();