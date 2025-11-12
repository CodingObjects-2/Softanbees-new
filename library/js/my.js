AOS.init();
$(document).ready(function () {
    let flip = false;

    setInterval(function () {
        flip = !flip;
        if (flip) {
            $('.flipImage').css('transform', 'rotateY(360deg)');
        } else {
            $('.flipImage').css('transform', 'rotateY(0deg)');
        }
    }, 5000); // Flip every 5 seconds
});

// contacts page
const inputs = document.querySelectorAll(".input");

function focusFunc() {
    let parent = this.parentNode;
    parent.classList.add("focus");
}

function blurFunc() {
    let parent = this.parentNode;
    if (this.value == "") {
        parent.classList.remove("focus");
    }
}

inputs.forEach((input) => {
    input.addEventListener("focus", focusFunc);
    input.addEventListener("blur", blurFunc);
});
