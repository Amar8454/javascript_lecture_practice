const userDetails = new Object();
//console.log(userDetails);

const userDetails2 = {
  name: "amarjit",
  email: "amarjit@gmail.com",
  lastName: "kumar",
  userId: 123,
  age: 23,
  state: "Bihar",
};

// console.log(userDetails2.email); // access method 1
// console.log(userDetails2["name"]); // access method 2

const obj1 = { a: "4", b: "6" };
Object.freeze(obj1); // not changeable in obj1
obj1.a = "9";
console.log(obj1);
const obj2 = { c: "8", d: "10" };

const result = Object.assign({}, obj1, obj2);
// console.log(Object.keys(userDetails2)); // find keys
// console.log(Object.values(userDetails2)); // find values
// console.log(Object.entries(userDetails2));

console.log(result);
