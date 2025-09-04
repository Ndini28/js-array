// const form = document.getElementById('subscribeForm');
// const message = document.getElementById('message');

// form.addEventListener("submit",function(event) {
//   event.preventDefault 
//   const email = document.getElementById('email').value;
//   message.textContent = `thanks for subscribing with ${email}!`;
// })


const select = document.getElementById('country');
const display = document.getElementById('selection');

select.addEventListener('change', function() {
    display.textContent = `Selected Country : ${select.value}`;
})