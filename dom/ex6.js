// demoElement = document.getElementById('demo');
// demoElement.innerHTML = "HELLO HELLOOO FILLER TEXT!"
// demoElement.style.color = "red"

// let example1alter = document.getElementsByClassName('element1');
// for(let i=0; i<example1alter.length; i++){
//     example1alter[i].style.color = "red"
// }

// let firstExampleElement = document.querySelector('.element1');
//  firstExampleElement.textContent = 'First example changed.';


// let secondExampleElement = document.querySelector('.element2');
//  secondExampleElement.textContent = 'second example changed.';

let paragraph = document.querySelectorAll('p')
paragraph.forEach (p =>{
    let words = p.innerText.split(" ")
    if (words.length >= 3) {
        let firstThree = `<span style="color:red">${words[0]}${words[1]}${words[2]}</span>`
        let rest = words.slice(3).join(" ");
        p.innerHTML= `${firstThree} ${rest}`
    }
})