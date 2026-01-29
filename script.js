


document.querySelectorAll(".images img").forEach(function (img) {
    img.addEventListener("click", function () {
        let phoneName = this.getAttribute("data-name");
        alert("Thanks for purchasing " + phoneName);
    });
});


document.querySelectorAll(".deleteBtn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        let row = this.parentElement.parentElement;
        row.remove();
    });
});


