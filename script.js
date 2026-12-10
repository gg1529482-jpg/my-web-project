
function printResume() {
    window.print();
}

document.addEventListener("DOMContentLoaded", function() {
    let dateElement = document.getElementById("today");

    if (dateElement) {
        dateElement.textContent =
            new Date().toLocaleDateString();
    }
});
