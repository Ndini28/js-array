// const Userdata = {
//     name: "Nandini",
//     age: 20,
//     education: "Graduate",
// }

// const { name, age, education } = Userdata

// console.log(name);
// console.log(age);
// console.log(education);


const Info = {
    firstname: "Nandini",
    lastname: "Gauda",

    age: {
        birthdayear: 2004,
        birthdayday: 28,
        birthdaymonth: 7,
    },
    hobby: "art",

}

const { firstname,
    lastname,
    age: {
        birthdayday,
        birthdayear,
        birthdaymonth,
    },
    hobby } = Info

    console.log(birthdaymonth);
    console.log(lastname);
    
    
