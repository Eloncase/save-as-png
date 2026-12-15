browser.menus.create(
    {
        id: "save-as-png",
        title: "Save as PNG",
        contexts: ["image"],
        icons: {
            64: "icons/64.png",
        },
    }
);

if (!browser.menus.onClicked.hasListener(onMenuClick)) {
    browser.menus.onClicked.addListener(onMenuClick);
}

async function onMenuClick(info, tab) {
    if (info.menuItemId !== "save-as-png" || !tab || !Number.isInteger(tab.id)) {
        return;
    }

    let failed = false;
    try {
        if (!Number.isInteger(info.targetElementId)) {
            throw new Error("The context menu did not identify an image element.");
        }

        // The target is only available to a content script in the clicked frame.
        const [pngUrl] = await browser.tabs.executeScript(tab.id, {
            frameId: info.frameId,
            matchAboutBlank: true,
            runAt: "document_start",
            code: `(${encodeTargetImage})(${info.targetElementId});`,
        });
        if (!pngUrl || pngUrl === "data:,") {
            throw new Error("The selected image could not be encoded as PNG.");
        }

        const link = document.createElement("a");
        link.href = pngUrl;
        link.download = getFileName(info.srcUrl);
        link.click();
    } catch (error) {
        failed = true;
        console.error("Save as PNG failed:", error);
    }

    try {
        await browser.browserAction.setBadgeText({ tabId: tab.id, text: failed ? "!" : "" });
        if (failed) {
            const { active, windowId } = await browser.tabs.get(tab.id);
            if (active) {
                await browser.browserAction.openPopup({ windowId });
            }
        }
    } catch (error) {
        console.debug("Could not update the Save as PNG toolbar popup:", error);
    }
}

function encodeTargetImage(targetElementId) {
    const image = browser.menus.getTargetElement(targetElementId);
    if (!(image instanceof HTMLImageElement) || !image.naturalWidth || !image.naturalHeight) {
        throw new Error("The selected image is unavailable or has not loaded.");
    }

    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0);
    return canvas.toDataURL("image/png");
}

function getFileName(url) {
    try {
        const { protocol, pathname } = new URL(url);
        if (protocol === "data:" || protocol === "blob:") {
            return "image.png";
        }

        const segment = pathname.slice(pathname.lastIndexOf("/") + 1);
        const filename = decodeURIComponent(segment).replace(/[\\/]/g, "_");
        const extensionStart = filename.lastIndexOf(".");
        if (extensionStart > 0 && extensionStart < filename.length - 1) {
            return `${filename.slice(0, extensionStart)}.png`;
        }
    } catch {
        // A malformed URL or filename cannot provide a reliable name.
    }

    return "image.png";
}
