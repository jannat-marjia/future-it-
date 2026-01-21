// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Close menu on link click (mobile)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Smooth scroll enhancement (for older browsers)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Admission form handler – builds WhatsApp message link
const admissionForm = document.getElementById("admissionForm");
const formNote = document.getElementById("formNote");

if (admissionForm) {
  admissionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = admissionForm.name.value.trim();
    const phone = admissionForm.phone.value.trim();
    const course = admissionForm.course.value;
    const message = admissionForm.message.value.trim();

    if (!name || !phone || !course) {
      if (formNote) {
        formNote.textContent = "Please fill in your name, mobile number and course.";
        formNote.style.color = "#ffb3b3";
      }
      return;
    }

    const text = [
      "Online admission request (Website):",
      `Name: ${name}`,
      `Mobile: ${phone}`,
      `Course: ${course}`,
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const encoded = encodeURIComponent(text);
    const whatsappNumber = "8801818143703"; // with country code
    const url = `https://wa.me/${whatsappNumber}?text=${encoded}`;

    window.open(url, "_blank");

    if (formNote) {
      formNote.textContent = "WhatsApp খুলবে – সেখানে আপনার তথ্য পাঠিয়ে দিন।";
      formNote.style.color = "#9fffb3";
    }

    admissionForm.reset();
  });
}

// Dynamic year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
