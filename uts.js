
const tombol = document.getElementById("tombol");

tombol.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        tombol.textContent = "Light Mode";
    } else {
        tombol.textContent = "Dark Mode";
    }

});
