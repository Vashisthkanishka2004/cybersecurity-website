function checkPassword() {
    let password = document.getElementById("password").value;
    let result = document.getElementById("result");

    let strength = 0;

    if (password.length >= 8) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[@$!%*?&]/)) strength++;

    if (strength <= 1) {
        result.innerHTML = "Weak Password ❌";
    } else if (strength == 2 || strength == 3) {
        result.innerHTML = "Medium Password ⚠️";
    } else {
        result.innerHTML = "Strong Password ✅";
    }
}
