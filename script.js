const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("toggle-btn");
const strengthText = document.getElementById("label");
const dot = document.getElementById("dot");
const statusIcon = document.getElementById("status");
const segments = document.querySelectorAll(".strength-segment");

const rules = {
    length: pw => pw.length >= 8,
    salpha: pw => /[a-z]/.test(pw),
    calpha: pw => /[A-Z]/.test(pw),
    number: pw => /\d/.test(pw),
    symbol: pw => /[^a-zA-Z0-9]/.test(pw)
}

const colors = ['#666', '#f42a35', '#f97316', '#f9a000', '#1c80f8', '#22d352'];
const labels = ['Empty', "Very Weak", "Weak", "Fair", "Good", "Strong"];

togglePassword.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    togglePassword.textContent = isPassword ? "Hide" : "Show"
});


passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;
    let strength = 0;

    for (const [id, test] of Object.entries(rules)) {
        const met = test(password);
        document.getElementById(id).classList.toggle("met", met);
        if (met) strength++;
    }

    let text = labels[strength];
    let color = colors[strength];
    let bars = strength;

    segments.forEach((seg, i) => {
        seg.style.backgroundColor = i < bars ? colors[i + 1] : "";
    });

    dot.style.backgroundColor = color;
    statusIcon.classList.toggle("ok", strength === 5);
    strengthText.textContent = text;
});