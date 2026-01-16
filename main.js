const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const message = document.getElementById("message").value;

        const whatsappNumber = "7995467594"; // YOUR WhatsApp number

        const whatsappMessage =
            `Hello, I am interested in LA Park Residency.%0A` +
            `Name: ${name}%0A` +
            `Phone: ${phone}%0A` +
            `Message: ${message}`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

        window.open(whatsappURL, "_blank");
    });
}
