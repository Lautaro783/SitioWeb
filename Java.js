function getcolorrandom() {
    const letters = '0123456789ABCDEF';
    let color = '#';

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}

const button1 = document.getElementById('h1');
const button2 = document.getElementById('h2');
const bgButton = document.getElementById('bg-btn');

button1.addEventListener('click', function() {
    button1.style.color = getcolorrandom();
});

button2.addEventListener('click', function() {
    button2.style.color = getcolorrandom();
});

bgButton.addEventListener('click', function() {
    document.body.style.backgroundColor = getcolorrandom();
});
