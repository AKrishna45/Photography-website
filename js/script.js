// ========== MOBILE MENU TOGGLE ==========
const menuBtn = document.getElementById("menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuBtn.addEventListener("click", () => {
  siteNav.classList.toggle("show-menu");
});

// Optional: close menu when clicking a link
document.querySelectorAll(".site-nav a").forEach(link => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("show-menu");
  });
});


// ========== EMAILJS FORM HANDLER ==========
(function () {
  emailjs.init("i7WeBHRUlI2YwQ8b-");
})();

const contactForm = document.querySelector(".contact-form form");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Collect form values
  const formData = {
    from_name: contactForm.querySelector("input[placeholder='Full Name']").value,
    from_email: contactForm.querySelector("input[placeholder='Email']").value,
    message: contactForm.querySelector("textarea").value
  };

  // Replace SERVICE_ID and TEMPLATE_ID with your EmailJS details
  emailjs.send("service_wefgwum", "template_4cd4jvg", formData)
    .then(() => {
      alert("✅ Message sent successfully!");
      contactForm.reset();
    }, (error) => {
      console.error("❌ FAILED...", error);
      alert("❌ Failed to send. Please try again.");
    });
});
