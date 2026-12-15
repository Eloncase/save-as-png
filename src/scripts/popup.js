async function showSaveStatus() {
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    if (tab && await browser.browserAction.getBadgeText({ tabId: tab.id }) === "!") {
        document.getElementById("status").textContent =
            "Firefox couldn't save the selected image as PNG. Right-click the image, choose Open Image in New Tab, " +
            "then try Save as PNG again in the new tab.";
    }
}

showSaveStatus().catch(console.error);
