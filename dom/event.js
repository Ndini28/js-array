// let button = document.getElementById('myButton')
// let handleClick = () => {
//     alert('button was clicked')
// }
// button.addEventListener('click',handleClick)

// let paragraph = document.getElementById('myParagraph')
// let handleMouseOver = () => {
//     paragraph.style.color = "red";

// }
// paragraph.addEventListener('mouseover',handleMouseOver)

let button = document.getElementById('myButton')

let handleClick = (event) =>{
    console.log('Event type:',event.type);
    console.log('Event target:', event.target);
    
    
}
button.addEventListener('click',handleClick)