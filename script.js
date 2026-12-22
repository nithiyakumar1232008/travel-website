
document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("message").textContent =
        "Thank you for contacting Nithiya Travels!";

    this.reset();
});
