// //globalscope//
// //ex1//
// let r = 21;
//     function areaofcircle(){
//     return 22/7*r*r ;
//    }
//      console.log(areaofcircle());

// //ex2//
// let a = 4;
// let b = 2;
//     function sum(){
//     return a+b;
//      }
// console.log(sum());

// //localscope//

// function check_function_scope() {
//     var value1 =6;
//     let value2 = 3;
//     const value3 = 6;
//     console.log(value1);
//     console.log(value2);

// }

function check_if_divisible_by_12(){
     var num1 = 12;
     let num2 = 24;
     
     console.log("this is num1 =",num1);
     console.log("this is num2 =",num2);
    
      
     return num2%num1 
}

let remainder = check_if_divisible_by_12()
console.log( "remainder =",remainder);

