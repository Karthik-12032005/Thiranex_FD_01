// Smooth scroll to sections
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

// Contact form handler
function handleSubmit(event) {
    event.preventDefault();

    // Get form values (optional improvement)
    const name = event.target.querySelector('input[type="text"]').value;

    // Custom popup message instead of alert
    showPopup(`🎉 Thank you ${name || ""} for liking my portfolio!`);

    event.target.reset();
    return false;
}

// Create popup dynamically (modern UI)
function showPopup(message) {
    const popup = document.createElement("div");

    popup.innerText = message;

    popup.style.position = "fixed";
    popup.style.bottom = "30px";
    popup.style.right = "30px";
    popup.style.background = "rgba(0,255,213,0.9)";
    popup.style.color = "#000";
    popup.style.padding = "15px 20px";
    popup.style.borderRadius = "10px";
    popup.style.fontWeight = "bold";
    popup.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
    popup.style.zIndex = "9999";
    popup.style.animation = "fadeIn 0.5s ease";

    document.body.appendChild(popup);

    // auto remove after 3 seconds
    setTimeout(() => {
        popup.remove();
    }, 3000);
}