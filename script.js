    const minNum = document.querySelector('#min-num');
const maxNum = document.querySelector('#max-num');
const field = document.querySelector('#guess-field');
const btn = document.querySelector('#guess-btn');
const message = document.querySelector('#message');


const min = 1, max = 3;
const randomNum = getRandom(min, max);
let lives = 3;
minNum.textContent = min;
maxNum.textContent = max;

function getRandom (min, max) {
 return Math.floor(Math.random() * (max - min + 1) + min);
}

function showMessage(elem, msg) {
    elem.textContent = msg;
}

function finishGame(color) {
    field.disabled = true;
    field.style.borderColor = color;
}

function addClass (className) {
    message.classList.add(className);
}

btn.addEventListener('click', function () {
    if (btn.textContent === 'Play again') {
        window.location.reload();
    }
    if (field.value === '' || Number(field.value) < min || Number(field.value) > max) {
        const msg = `input number between ${min} and ${max}`;
        showMessage(message, msg);
        addClass('error');  
    }
    else if (Number(field.value) !== randomNum && lives !==0) {
        lives --;
        if (lives !==0) {
            const msg = `${field.value} is not correct. You have ${lives} left`;
            showMessage(message, msg);
            field.style.borderColor = 'red';
        } else {
            const msg = `${randomNum} is a hidden number. You lost :(`;
            showMessage(message, msg);
            finishGame('red');
            showMessage(btn, 'Play again');
        }
        addClass('error');
    } else {
        const msg = 'You win!';
        showMessage(message, msg);
        finishGame('green');
        showMessage(btn, 'Play again');
        addClass('success');
    }
} )


