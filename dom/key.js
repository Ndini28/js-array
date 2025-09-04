// document.addEventListener("keydown", function(event) {
// let output = document.getElementById('output');

// output.textContent = `you press:${event.key}(key code:${event.keyCode})`
// })

const input = document.getElementById('textInput')
const output = document.getElementById('output')

input.addEventListener("keyup", function(event) {
    output.textContent = `you release the "${event.key}" key.`
    
})