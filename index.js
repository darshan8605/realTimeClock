const hr = document.getElementById("hour");
const min = document.getElementById("min");
const sec = document.getElementById("sec");
const ampmEl = document.getElementById("ampm");

function updateClock() {
    let h = new Date().getHours();
    let m = new Date().getMinutes();
    let s = new Date().getSeconds();
    let ampm = "AM";

    if (h > 12) {
        h = h - 12;
        ampm = "PM";
    }

    hr.innerHTML = h;
    min.innerHTML = m;
    sec.innerHTML = s;
    ampmEl.innerHTML = ampm;
    setTimeout(() => {
        updateClock();
    }, 1000);
}

updateClock();