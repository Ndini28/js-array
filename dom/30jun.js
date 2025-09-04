let constant1 = document.getElementById('username');
let constant2 = document.getElementById('output');

constant1.addEventListener('change', function() {
    constant2.textContent = `you entered: ${constant1.value}`;
    
})