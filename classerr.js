class MyCustomError extends Error{
    constructor(message){
        super(message)
        this.name = "MyCustomError"
    }
}
function Divide(a,b){
    if(b===0){
        throw new MyCustomError ("0 se divide nahi kar sakte ")
    }
    return a/b
}
try{
    let result = Divide(10,0)
    console.log(result);
    
}catch(err){
 if(err instanceof MyCustomError){
    console.log("Custom error aayi:", err.message);
    
 }else("kuch aur error:",err.message)
}