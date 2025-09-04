//  function Create_counter() {
//     let count = 1;
//          function Increment(){
//        count++;
//        return count;
//          }
//        return Increment();


//  } const counter1 = Create_counter()
//        console.log(counter1);


//    const counter2 = Create_counter()    
//        console.log(counter2);

//greeting //

// function Say_Hello() {
//     let name = "Nandini"

//         function Which_greeting(){
//         let greeting = "Hola si senora"

//         return  greeting + "," + name 
//     }

//    return Which_greeting() 
// }

// console.log(Say_Hello());


//bank vault//      

function bank(){
    let principle = 10000
    console.log("this is your current amount = ", principle);
    
    
    function deposit(d){
             return principle + d        
    }
    console.log("this is the amount after deposition =" ,deposit(200));
    
    deposit()
    function withdrawl(w){
             return principle - w

    }
    console.log("this is the amount after withdrawl =" ,withdrawl(50));
    withdrawl()

}
bank()



//multipler //



// function multiplier(a){
//         function multiple(){
//         return a * 4
//     }
 
//    return multiple()
  
// }
//  console.log(multiplier(3));   

//secret vault//
// function outerFunction() {
//     let name ="nandini"
     
     
//     function innerFunction() {
//         let secret = "123"
//         console.log(secret);
//         console.log(outerFunction);
        

        

//         function innerFunctionTwo(params) {
//         let password = "365"
//         console.log(password);
//         console.log(outerFunction);
        
//     }
//     innerFunctionTwo()
//     }
//     innerFunction()
    
    
// }
// outerFunction()
// console.log(outerFunction);

