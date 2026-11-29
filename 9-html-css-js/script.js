let clickCount = 0;

function checkServer() {
    clickCount++;
    const messageElement = document.getElementById("status-text");
    const currentTime = new Date().toLocaleTimeString();
    
    messageElement.innerText = `Container Active! Clicks: ${clickCount} (Time: ${currentTime})`;
    messageElement.style.color = "#10b981";
}


