let str1 = "Amarjit";
let fullname = `my name ${str1} kumar.`;
// console.log(fullname);
// console.log(typeof fullname);

let fullName = "amarjit kumar";
fullName = "rahul kumar";
console.log(fullName);

let userDetails = {
  name: "rahi ranjan",
  userId: 123,
  email: "rahi@gmail.com",
};

console.log(userDetails);

let changeName = userDetails.name;
changeName = "amarjit";
console.log(changeName);

// console.log(fullName.trim());


const str =  "The quick brown fox jumps over the lazy dog.";
const word = str.split(" ");
console.log(word[3])
const char = str.split("");
console.log(char[2]);
