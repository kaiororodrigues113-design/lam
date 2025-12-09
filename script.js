const turnOn = document.getElementById('turnOn');
const turnOff = document.getElementById('turnOff');
const resetLampBtn = document.getElementById('resetLamp');
const lamp = document.getElementById('lamp');

function isLampBroken() {
    return lamp.src.indexOf('quebrada') > -1;
}

function lampOn() {
    if (!isLampBroken()) {
        lamp.src = 'ligada-removebg-preview.png';
    }
}

function lampOff() {
    if (!isLampBroken()) {
        lamp.src = 'desligada-removebg-preview.png';
    }
}

function lampBroken() {
    lamp.src = 'quebrada-removebg-preview.png';
}

function resetLamp() {
    lamp.src = 'desligada-removebg-preview.png';
}

turnOn.addEventListener('click', lampOn);
turnOff.addEventListener('click', lampOff);
resetLampBtn.addEventListener('click', resetLamp);
lamp.addEventListener('mouseover', lampOn);
lamp.addEventListener('mouseleave', lampOff);
lamp.addEventListener('dblclick', lampBroken);
