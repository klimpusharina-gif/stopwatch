const $ = id => document.getElementById(id);

let time = 0;
let startAt = 0;

function fmt(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return m + ':' + s;
}

function show() {
    $('display').textContent = fmt(time);
    $('startBtn').disabled = !!timer;
}

function tick() {
    time = Math.round((new Date().getTime() - startAt) / 1000);
    show();
}

function start() {
    if (timer) return;
    startAt = new Date().getTime() - time * 1000;
    timer = setInterval(tick, 200);
    show();
}

function pause() {
    clearInterval(timer);
    timer = null;
    show();
}

function reset() {
    clearInterval(timer);
    timer = null;
    time = 0;
    show();
}

$('startBtn').onclick = start;
$('pauseBtn').onclick = pause;
$('resetBtn').onclick = reset;

show();