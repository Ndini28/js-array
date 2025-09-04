//object to JSON string
// 
const info = {
  name: "Nandini",
  age: 21,
  course: "MCA"
}
const jsonString1 = JSON.stringify(info);
console.log(jsonString1);


//JSON STRING TO OBJECT//

const jsonString2 = '{"name":"Nandini","age":21,"course":"MCA"}';

const user = JSON.parse(jsonString2);
console.log(user.name);
