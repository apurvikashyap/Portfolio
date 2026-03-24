let btn = document.getElementById("modeToggle");
let body = document.body;

btn.onclick = function () {
    body.classList.toggle("light-mode");
    
    if (body.classList.contains("light-mode")) {
        btn.textContent = "🌙";
        body.classList.remove("dark-mode");
    } else {
        btn.textContent = "☀️";
        body.classList.add("dark-mode");
    }
}
