// type of coversion
// the typeof() function is useful when we are not sure what type of data type our variable is

// let x = 50;
// console.log(typeof(x));

// type conversion
// type conversion in javascript, also known as type coercion ,can
//  happen either implicity or explicity .let us go through this in a 
// little depth to see how it works

// 1)boolean conversion:
// javascript considers 0 as false and all non-zero numbers as true.
// when true is converted to a number,the result is always 1

// 2)string conversion
// the string() function converts null and undefined to strings

// 3)falsy and truthy values
//   the following values are considered as false in javascript
// undefined
// null
// 0
// NaN
// ''(empty string)
// all others values are considered as true.
// here are some examples using type conversion

// boolean 
// console.log(Boolean(0));
// console.log(Boolean(1));
// console.log(Boolean(-1));
// console.log(Number(true));
// console.log(Number(false));
// console.log((Number(1)));

// string
// console.log((null));
// console.log((undefined));
// console.log(String("123"));
// console.log(String(true));

// falsy and truthy values

// falsy
// console.log(Boolean(undefined));
// console.log(Boolean(null));
// console.log(Boolean(0));
// console.log(Boolean(NaN));
// console.log(Boolean(''));

// truthy
// console.log(Boolean('hello'));
// console.log(Boolean(42));
// console.log(Boolean([]));
// console.log(Boolean({}));
// console.log(Boolean (function(){}))


// explicitly type conversion

// to boolean 
//  you can use the boolean() function to explicitly convert a value to a boolean

// let isFalse = 0;
// let isTruth = 1;
// console.log(Boolean(isFalse));
// console.log(Boolean(''));

// console.log(Boolean(isTruth));
// console.log(Boolean("hello"));

//  to number 
// use the number() function for explicit conversion to a number
// console.log(Number('123'));
// console.log(Number('123abc'));
// console.log(Number(true));
// console.log(Number(false));

// to string
//  use the string() function or template literals for explicit conversion to a string

console.log(String(123));
console.log(String(true));
console.log(`value:${123}`);

console.log(`value:123`);























