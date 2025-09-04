//global scope//
let globalVariable = "Nandini"
    function myfunction1() {
        console.log(globalVariable);
        
    }
myfunction1()

var globalVariable2 = "Midas"
    function myfunction2() {
        console.log(globalVariable2);
        
    }
myfunction2()

const globalVariable3 = "flower"
    function myfunction3() {
        console.log(globalVariable3);
        
    }
myfunction3()


//function scope//
function check_function_scope() {
    var value1 =6;
    let value2 = 3;
    const value3 = 6;
    console.log(value1);
    console.log(value2);

    
    
}
check_function_scope()
// console.log(value3);





//lexical scope//
function outerFunction() {
    const outerVariable= "hello";
    console.log(`${outerVariable} ${innerVariable}`);
    
    function innerFunction() {
        innerVariable= "nandini"
        console.log(`${outerVariable} ${innerVariable}`);
        
    }
    innerFunction()
}
outerFunction()



//block scope//
{
    var name1 = "nandini"
    let name2 = "gauda"
    const name3 = "midas"
    console.log(name2);
    
    
    
}
// console.log(name1);
console.log(name2);

