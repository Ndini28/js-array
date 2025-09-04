// class Grandpa {
//       constructor(g_name){
//          this.g_name = g_name;
//        }
// greet(){
//     // console.log(`HI im the grand dad ${this.g_name}`);
//     console.log(`hello im the grandpa`);
    
// }
// }

// class Dad extends Grandpa{
//    greet(){
//      console.log(`hello im the dad`);
     
//    }
// }

// class Son extends Dad{
//     greet(){
//         console.log(`hello im the son`);
        
//     }
// }
// const G = new Grandpa();
// const D = new Dad();
// const S = new Son();

// G.greet();
// D.greet();
// S.greet();

// class Grandpa {
//       constructor(g_name){
//          this.g_name = g_name;
//        }
// greet(){
//     console.log(`HI im the grand dad ${this.g_name}`);
//    }
// }

// class Dad extends Grandpa{
//     constructor(g_name,d_name){
//     super.g_name
//     this.d_name = d_name
//     }
//    greet(){
//      console.log(`hello im the dad ${this.d_name} my dad's name is ${this.g_name}`);
     
//    }
// }

// class Son extends Dad{
//     greet(){
//         console.log(`hello im the son`);
        
//     }
// }
// const G = new Grandpa();
// const D = new Dad();
// const S = new Son();

// G.greet();
// D.greet();
// S.greet();

// class Animal{
//     speak(){
//         console.log("Animal bol raha hai");
        
//     }
// }
// class Dog extends Animal{
//     speak(){
//         super.speak()
//         console.log("Bhau Bhau!");
        
//     }
// }
// let d = new Dog()
// d.speak()


//constructor overriding

// class Person {
//     constructor(name) {
//         this.name = name
//         console.log("Person constructor chala");
        
//     }
// }
// class Student extends Person {
//     constructor(name,rollNo) {
//         super(name);
//         this.rollNo =rollNo
//         console.log("student constructor chala");
        
//     }
// }
// let s1 = new Student("yash",105)
// s1.Student

//polymorphism

class Animal {
    speak() {
        console.log("Animal sound..");
        
    }
}
class Dog extends Animal {
    speak() {
        console.log("Bhau Bhau!");
        
    }
}
class Cat extends Animal {
    speak() {
        console.log("Meow Meow");
        
    }
}
let a1 = new Dog()
let a2 = new Cat()
a1.speak()
a2.speak( )
