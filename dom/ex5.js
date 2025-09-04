// let demoElement = document.getElementById('demo')
// demoElement.innerHTML = "HELLO JAVASCRIPT!"
// demoElement.style.background = "yellow"

// let exampleElement = document.getElementsByClassName('example')
// for(let i=0; i<exampleElement.length; i++){
//     exampleElement[i].style.color = "red"
// }

// let firstExampleElement = document.querySelector('.example');
// firstExampleElement.textContent = 'First example changed.';


// let secondExampleElement = document.querySelector('.example1');
// secondExampleElement.textContent = 'second example changed';


let paragraph = document.querySelectorAll('p')
paragraph.forEach (p =>{
    let words = p.innerText.split(" ")
    if (words.length >= 3) {
        let firstThree = `<span style="color:red">${words[0]}${words[1]}${words[2]}</span>`
        let rest = words.slice(3).join(" ");
        p.innerHTML= `${firstThree} ${rest}`
    }
}) 