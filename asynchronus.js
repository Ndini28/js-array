function notify(name,callback) {
    setTimeout(() => {
    console.log(`${name} your function got called out after 3`);
    console.log("this is printed after 3second");
    callback();
},3000);
}

function Done() {
    console.log("code is done running");
    
}

notify("Nandini",Done);

//ANONYMOUS FUNCTION

setTimeout(function(){
    console.log("printed after 4 seconds");
    
},4000);