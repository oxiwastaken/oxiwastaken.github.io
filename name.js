const nameButton = document.querySelector(".site-name");
const phrases = ["Hey!", "What are you doing?", "Stop that!", "That hurts!"];
const pain = ["Ow!", "Ouch!", "Oof!", "YEOWCH!"];
let clicks = 0

nameButton.addEventListener("click", () => {
    const speechBubble = document.createElement("span");
    speechBubble.className = "speech-bubble";
    if (clicks < phrases.length) {
        speechBubble.textContent = phrases[clicks];
    } else {
        speechBubble.textContent = pain[Math.floor(Math.random() * pain.length)];
    }
    const box = nameButton.getBoundingClientRect();
    speechBubble.style.left = `${box.left + window.scrollX}px`;
    speechBubble.style.top = `${box.bottom + window.scrollY + 8}px`;
    document.body.appendChild(speechBubble);
    clicks++;
    setTimeout(() => {
        speechBubble.remove();
    }, 2000);
});