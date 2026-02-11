function handleYesClick() {
    window.location.href = "yes_page.html"; // Create a simple success page or alert
}

function moveButton() {
    const noButton = document.getElementById('noButton');
    
    // Calculate random positions within the visible screen area
    const x = Math.random() * (window.innerWidth - noButton.offsetWidth);
    const y = Math.random() * (window.innerHeight - noButton.offsetHeight);
    
    noButton.style.position = "absolute";
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;
}