let element  = document.getElementById('rahul').style.color = "pink";
let element2 = document.getElementById('nandini').style.fontStyle = "italic";

// let element3 = document.getElementsByClassName('minakshi').style.color = "pink" ;
let element3 = document.getElementsByClassName('minakshi');
for (let i = 0; i < element3.length; i++) {
    element3[i].style.color = "pink";
}

let element4 = document.getElementsByTagName('p');
for (let i = 0; i < element4.length; i++) {
    element4[i].style.color = "pink";
}
 