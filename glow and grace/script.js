
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Toggle mobile navigation

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isExpanded = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isExpanded);

});

// Close menu when a navigation link is clicked

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

console.log("Glow & Grace website loaded successfully!");


// ==========================
// APPOINTMENT BOOKING
// ==========================

const bookingForm = document.getElementById("bookingForm");

const bookingMessage = document.getElementById("bookingMessage");

const appointmentDate = document.getElementById("appointmentDate");


// Set minimum appointment date to today

function getLocalDate() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

appointmentDate.min = getLocalDate();


// Handle appointment form submission

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get customer details

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerEmail =
        document.getElementById("customerEmail").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const serviceType =
        document.getElementById("serviceType").value;

    const selectedDate =
        appointmentDate.value;

    const selectedTime =
        document.getElementById("appointmentTime").value;


    // Validate customer details

    if (
        !customerName ||
        !customerEmail ||
        !customerPhone ||
        !serviceType ||
        !selectedDate ||
        !selectedTime
    ) {

        bookingMessage.textContent =
            "Please complete all required fields.";

        bookingMessage.className = "booking-message error";

        return;

    }


    // Check appointment date

    if (selectedDate < getLocalDate()) {

        bookingMessage.textContent =
            "Please select today or a future date.";

        bookingMessage.className = "booking-message error";

        return;

    }


    // Show confirmation message

    bookingMessage.textContent =
        `Thank you, ${customerName}! Your appointment request for ${serviceType} on ${selectedDate} at ${selectedTime} has been received in this demo.`;

    bookingMessage.className = "booking-message success";


    // Reset form

    bookingForm.reset();

    // Keep past dates disabled

    appointmentDate.min = getLocalDate();

    console.log("Appointment request submitted:", {
        customerName,
        customerEmail,
        customerPhone,
        serviceType,
        selectedDate,
        selectedTime
    });

});


// ==========================
// CONTACT FORM
// ==========================

const contactForm = document.getElementById("contactForm");

const contactMessage = document.getElementById("contactMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();

    const email = document.getElementById("contactEmail").value.trim();

    const subject = document.getElementById("contactSubject").value.trim();

    const message = document.getElementById("contactText").value.trim();

    if (!name || !email || !message) {

        contactMessage.textContent =
            "Please complete all required fields.";

        contactMessage.className = "contact-message error";

        return;

    }

    contactMessage.textContent =
        `Thank you, ${name}! Your message has been received in this demo.`;

    contactMessage.className = "contact-message success";

    console.log("Contact form submission:", {
        name,
        email,
        subject,
        message
    });

    contactForm.reset();

});



// HOME IMAGE SLIDER

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".slider-dot");
const prevButton = document.querySelector(".slider-arrow.prev");
const nextButton = document.querySelector(".slider-arrow.next");

let currentSlide = 0;
let sliderInterval;

function showSlide(index) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

function startAutoSlide() {
    clearInterval(sliderInterval);

    sliderInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);
}

nextButton.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    startAutoSlide();
});

prevButton.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    startAutoSlide();
});

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showSlide(index);
        startAutoSlide();
    });
});

startAutoSlide();
