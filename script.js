function updateClock() {
let now = new Date();
let hours = now.getHours();
let minutes = now.getMinutes();
let seconds = now.getSeconds();

hours = hours < 10 ? "0" + hours : hours;
minutes = minutes < 10 ? "0" + minutes : minutes;
seconds = seconds < 10 ? "0" + seconds : seconds;

let timeString = hours + ":" + minutes + ":" + seconds;
document.querySelector("#clock").textContent = timeString;

let day = now.getDate();
let month = now.getMonth() +1;
let year = now.getFullYear();

day = day < 10 ? "0" + day : day;
month = month < 10 ? "0" + month : month;

document.querySelector("#date").textContent = day + "/" + month + "/" + year;
}

updateClock();

setInterval(updateClock, 1000)

let currentMode = "dark";
let body = document.body;
document.querySelector("#modeToggle").addEventListener("click", function(){
    body.classList.remove(currentMode + "-mode");
    if (currentMode == "dark") {
        currentMode = "light";
    } else if (currentMode == "light") {
        currentMode = "magic";
    } else {
        currentMode = "dark";
    }
    body.classList.add(currentMode + "-mode");
})