function Person(name) {
    this.name = name;
}

const person1 =new Person('Nandini')

console.log(person1.name);

// classes

// class Classname {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
//     greet(){
//         console.log(`this is ${this.name} ,im ${this.age} yearold`);
        
//     }
// }

// const person2 = new Classname("Nandini",20);

// person2.greet()

// extend class

class Classname {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet(){
        console.log(`this is ${this.name}`);
        
    }
}



class Add extends Classname{
      constructor(name,age,grade){
      super(name,age);
      this.grade = grade;
      }

    study(){
 
    console.log(`Im a ${this.grade}`);
    }
     old(){
   
    console.log(`Im ${this.age} year old`);
    
    }   

}
  
const Person3 = new Add("Nandini",20,"Graduate");

Person3.greet()
Person3.study()
Person3.old()