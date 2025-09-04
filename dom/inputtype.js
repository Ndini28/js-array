const input = document.getElementById('username');
const output = document.getElementById('output');

input.addEventListener('change',function() {
    output.textContent = `You Entered : ${input.value}`; 
})