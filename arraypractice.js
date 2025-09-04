//forEach ques//


// let colours = ['red' ,'yellow' , 'green' , 'blue' , 'pink'];
// colours.forEach((colours,number) =>{
// console.log(`${number}:,${colours}`);
// });

// 
// let friends = ['Aryan', 'Anurag','Minakshi','Rahul','Shraddha'];
// friends.forEach((friends,number) =>{

//     console.log(`${number}:,${friends}`);
    
// })


// let subjects = ['math','phy','chem','bio','cs',];
// subjects.forEach((subjects,number) =>{

//     console.log(`${number}:,${subjects}`);
    

// })

//objects//

// let Userdata ={
         
//     name :"Nandini" ,
//     age : 20,
//     occupation :'student'


// }
// console.log(Userdata.name);
// console.log(Userdata.age);


// let personal = {

//    name:"adi",
//    age : 19,
//    isStupid :"yes he is stupid",
//    isShort : "he is not short",
//    rudeHAINkya : "yes he is RUDE"

// }

// console.log(personal.name);
// console.log(personal.age);
// console.log(personal.isStupid);
// console.log(personal.isShort);
// console.log(personal.rudeHAINkya);



//for-in loop//

let Userinfo = {
    institute : "midas",
    timing : "10:00 to 2:00",
    teacher: "Fatima maam ",
    course : "web-dev",
    location : "Raipur"
};

for (let key in Userinfo) {
    console.log(`${key} :${Userinfo[key]}`);
    
}

