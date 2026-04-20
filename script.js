document.getElementById("purge-btn").addEventListener("click", function() {
    const consoleBox = document.getElementById("console");
    const lines = [
        "> CONNECTING TO CORE...",
        "> SCANNING APP CACHE...",
        "> TRASH DETECTED: 412MB",
        "> WIPING TEMPORARY FILES...",
        "> DELETING SYSTEM JUNK...",
        "> OPTIMIZING MEMORY...",
        "> PURGE COMPLETE."
    ];
    
    consoleBox.innerHTML = "";
    let i = 0;
    
    const interval = setInterval(() => {
        if (i < lines.length) {
            consoleBox.innerHTML += `<div>${lines[i]}</div>`;
            consoleBox.scrollTop = consoleBox.scrollHeight;
            i++;
        } else {
            clearInterval(interval);
            consoleBox.innerHTML += `<div style="color:#bc13fe; margin-top:10px;">[!] DEVICE OPTIMIZED</div>`;
        }
    }, 400);
});
