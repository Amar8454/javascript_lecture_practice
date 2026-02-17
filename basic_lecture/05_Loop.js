const fruits = ["apple", "banana", "orange", "manog"];
fruits.forEach(function (fruit, index) {
  //console.log(`fruits of : ${fruit} and ${index}`);
});

// for-in loop object pe achha se work karta. because object me key hota hai jo ki for-in loop achha se excute karata hai.
for (const fruit in fruits) {
  //console.log(`name of fruit: ${fruits[fruit]}`);
}

for (const value of fruits) {
  //console.log(`fruits name ${value}`);
}

// forEach loop direct object pe apply nahi ho sakata hai. sabase pahle ise hame array me change karna paddega then apply forEach loop.
const obj = { name: "amarjit", age: 23, state: "Bihar" };
Object.keys(obj).forEach((value) => {
  //console.log(` ${value} : ${obj[value]}`);
});

for (const value in obj) {
  //console.log(`${value} : ${obj[value]}`);
}

// forof loop direct object pe apply nahi ho sakata hai because object iterable nahi hota hai. sabase pahle ise hame array me change karna paddega then apply forof loop.
for (const element of Object.keys(obj)) {
  //console.log(`${element} : ${obj[element]}`);
}

const books = [
  { bookName: "bookOne", publishing: 2001, edition: 2014, genre: "History" },
  { bookName: "bookOne", publishing: 1992, edition: 2025, genre: "Biography" },
  {
    bookName: "bookOne",
    publishing: 1542,
    edition: 2016,
    genre: "Non-History",
  },
  { bookName: "bookOne", publishing: 2014, edition: 2014, genre: "History" },
  { bookName: "bookTwo", publishing: 1995, edition: 2018, genre: "Science" },
  {
    bookName: "bookThree",
    publishing: 2003,
    edition: 2020,
    genre: "Gerography",
  },
  { bookName: "bookFour", publishing: 2005, edition: 2014, genre: "science" },
  { bookName: "bookFive", publishing: 1856, edition: 2013, genre: "Geography" },
];

// using filter method
const result = books.filter((book) => {
  if (book.edition >= 2000 && book.genre === "History") {
    return true;
  } else {
    return false;
  }
});
//console.log(result);

// using map method
// map direct object pe work nahi karta. hai ye direct array pe work karta.

const result2 = books.map((items) => {
  if (items.edition >= 2000 && items.genre === " History") {
    return true;
  }
});

// console.log(result2);         // output undefined
const arrNums = [1, 2, 3, 4, 5, 6, 7];
const result3 = arrNums.map((num) => {
  return num + 10;
});
//console.log(result3);

// use of reduce method      => Here in total value  begin on 0
const result4 = arrNums.reduce((total, currNum) => {
  return total + currNum;
}, 0);

//console.log(result4);
