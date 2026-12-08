/* ===== SETTINGS =====
   Your Formspark form ID (the last part of https://submit-form.com/FORM_ID).
   Formspark dashboard -> create a form -> copy the ID. This is the ONLY place to change it. */
const FORMSPARK_FORM_ID = "NRJgG3KfC";

document.addEventListener("DOMContentLoaded", () => {
    // Smooth scroll for navigation
    document.querySelectorAll("nav ul li a").forEach(link => {
        link.addEventListener("click", event => {
            const target = document.getElementById(link.getAttribute("href").substring(1));
            if (target) {
                event.preventDefault();
                window.scrollTo({ top: target.offsetTop, behavior: "smooth" });
            }
        });
    });

    // Contact form -> Formspark -> emailed to the address set in your Formspark dashboard
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    if (!form) return;

    function say(text, cls) { status.className = cls || ""; status.textContent = text; }
    form.action = "https://submit-form.com/" + FORMSPARK_FORM_ID;

    form.addEventListener("submit", async event => {
        event.preventDefault();
        const button = form.querySelector("button[type=submit]");
        if (FORMSPARK_FORM_ID.indexOf("YOUR_") === 0) {
            say("The contact form is not set up yet (missing Formspark form ID).", "err");
            return;
        }
        button.disabled = true;
        say("Sending...");

        try {
            const res = await fetch("https://submit-form.com/" + FORMSPARK_FORM_ID, {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({
                    name: form.elements["name"].value.trim(),
                    email: form.elements["email"].value.trim(),
                    message: form.elements["message"].value.trim()
                })
            });
            if (res.ok) {
                say("Thank you! Your message has been sent.", "ok");
                form.reset();
            } else {
                say("Sorry, your message could not be sent. Please try again.", "err");
            }
        } catch (e) {
            // Browser could not use fetch: send the normal way (Formspark shows its own thank-you page)
            form.submit();
            return;
        }
        button.disabled = false;
    });
});
