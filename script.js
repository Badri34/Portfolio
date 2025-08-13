// Typewriter Effect
const text = "Hi, I’m Badri — Passionate Software Developer.";
let i = 0;
function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}
typeWriter();

// Theme Toggle
document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});

// Skill Bars Animation
window.addEventListener("scroll", () => {
    document.querySelectorAll(".fill").forEach(bar => {
        const level = bar.getAttribute("data-level");
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            bar.style.width = level + "%";
        }
    });
});

// WhatsApp + Email Send Function
function sendWhatsApp() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // WhatsApp Message
    let phoneNumber = "919347147317"; // Your WhatsApp number with country code
    let text = `Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");

    // Show confirmation popup
    setTimeout(() => {
        alert("✅ Your message has been sent! You'll also be contacted via WhatsApp.");
    }, 500);

    // Let Formspree handle email sending
    return true; // Keeps form submission for Formspree
}

