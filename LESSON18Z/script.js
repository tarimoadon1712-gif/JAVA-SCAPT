var dices = ['&#9856;', '&#9856;', '&#9856;', '&#9856;', '&#9856;', '&#9856;'];
var stopped = true

function change() {
    var random = Math.floor(Math.floor() * 6);
    dices.innerHTML = dices[random];
}

function stopstart() {
if (stopped) {
    stopped = false;
    t = setInterval(change, 100);
} else {
    clearInterval(t);
    stopped = true;
}
}

window.onload = function() {
    dice = document.getElementById("dice");
    stopstart();
}