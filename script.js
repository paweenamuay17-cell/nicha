// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("show");

        if (navMenu.classList.contains("show")) {
            menuBtn.textContent = "✕";
        } else {
            menuBtn.textContent = "☰";
        }
    });
}


// Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !service || !message) {
            formMessage.textContent = "กรุณากรอกข้อมูลให้ครบทุกช่อง ✦";
            formMessage.style.color = "#d83a3a";
            return;
        }

        formMessage.textContent =
            `ขอบคุณคุณ ${name} 💛 เราได้รับข้อความแล้ว!`;

        formMessage.style.color = "#16823a";

        contactForm.reset();
    });
}


// Scroll Animation
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }

        });
    },
    {
        threshold: 0.15
    }
);

document.querySelectorAll(
    ".drink-item, .menu-row, .gallery-item, .timeline-item, .value"
).forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity .6s ease, transform .6s ease";

    observer.observe(element);
});
