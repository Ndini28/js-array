

//custom error//

function multipleOf5(a) {
   
    if (a%5 === 0) {
        console.log("this is a multiple of 5");
        
    } else {
        throw new Error("this isnt a mutiple of 5");
        
    }
     return a%5
}

try {
    let result = multipleOf5(2)
} catch (error) {
    console.log("error wrong input:",error.message);
     
}

//nested//

function checkOdd(a) {
    
}



try {

try {
    
} catch (error) {
    
}    
} catch (error) {
    
}

