let input = document.getElementById("passes");
let eyeIcon = document.getElementById("eye-icon");

eyeIcon.addEventListener('click', function () {
    if (input.type === "password") {
        input.type = 'text';
        eyeIcon.textContent = "(❁´◡`❁)";
        eyeIcon.style.fontSize = '10px';
        eyeIcon.style.position = 'absolute';
        eyeIcon.style.left = '270px';
        eyeIcon.style.top = '50%';
        eyeIcon.style.transform = 'translateY(-50%)';
        eyeIcon.style.lineHeight = '1';
    }
    else {
        input.type = "password";
        eyeIcon.textContent = "=.=";
        eyeIcon.style.position=  'absolute';
        eyeIcon.style.left = '290px';
        eyeIcon.style.fontSize = '17px';
    }
})