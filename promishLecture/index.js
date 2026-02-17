// 1st Method
// const promise = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     console.log("promise is working");
//   }, 1000);
// });

// // 2nd method

// const promiseTwo = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     console.log("promise part 2");
//     resolve();
//   });
// });

// promiseTwo.then(() => {
//   console.log("then print");
// });

// //3rd method
// new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     console.log("promise is working part 3");
//     resolve("resolve part 3");
//   });
// }).then((user) => {
//   console.log(user);
//   console.log("working");
// });

//  This error originated either by throwing inside of an async function without a catch block, or by rejecting a promise which was not handled with .catch(). The promise rejected with the reason "undefined".
// new Promise((resolve, reject) => {
//   let error = true;
//   setTimeout(function () {
//     if (!error) {
//       console.log("promise is working part 3");
//       resolve({ username: "amarjit", age: 23 });
//     } else {
//       reject();
//     }
//   });
// }).then((user) => {
//   console.log(user);
// });

// 5 method


new Promise((resolve, reject) => {
  let error = false;
  setTimeout(function () {
    if (!error) {
      console.log("promise is working part 3");
      resolve({ username: "amarjit", age: 23 });
    } else {
      reject();
    }
  });
})
  .then((user) => {
    console.log(user.username);
  })
  .catch((error) => {
    console.log(error);
  });


  