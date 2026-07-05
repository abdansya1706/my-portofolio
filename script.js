document.addEventListener("DOMContentLoaded", () => {
    const loader = document.querySelector('.loader');
    const pageContent = document.querySelector('.page-content');
    const body = document.body;

    body.classList.add('is-loading');

    if (loader && pageContent) {
        setTimeout(() => {
            loader.classList.add('hidden');
            pageContent.classList.add('ready');
            body.classList.remove('is-loading');
        }, 2200);
    } else {
        body.classList.remove('is-loading');
    }

    const form = document.getElementById("contactForm");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const nameInput = document.getElementById("name");
            const messageInput = document.getElementById("message");
            const methodInput = document.getElementById("method");

            const name = nameInput.value.trim();
            const message = messageInput.value.trim();
            const method = methodInput.value;

            if (!name || !message || !method) {
                alert("Harap isi semua kolom!");
                return;
            }

            const whatsappNumber = "6285643585243";
            const emailAddress = "abdansyakuro1706@gmail.com";
            const smsNumber = "083851923159";
            const encodedMessage = encodeURIComponent(`Halo, saya ${name}. ${message}`);

            if (method === "whatsapp") {
                window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank");
            } else if (method === "email") {
                window.location.href = `mailto:${emailAddress}?subject=Pesan dari ${encodeURIComponent(name)}&body=${encodedMessage}`;
            } else if (method === "sms") {
                window.location.href = `sms:${smsNumber}?body=${encodedMessage}`;
            }

            form.reset();
        });
    }
});