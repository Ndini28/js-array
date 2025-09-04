function Greet(name,callback) {
    console.log("hello ! " +  name);
    callback();
}
function sayBye() {
    console.log("Goodbye");
    
}

Greet("Nandini",sayBye)