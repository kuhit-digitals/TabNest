
/* ==========================================
   TABNEST TAB MANAGER
========================================== */

function getSafeLogHost(rawUrl) {
    try {
        return new URL(rawUrl).hostname || "invalid-url";
    } catch {
        return "invalid-url";
    }
}

async function getCurrentTabs() {

    const tabs = await chrome.tabs.query({
        currentWindow: true
    });

    return tabs
        .filter(tab =>
            tab.id !== undefined &&
            tab.url &&
            /^https?:\/\//i.test(tab.url)
        )
        .map(tab => ({
            title: tab.title || "Untitled",
            url: tab.url
        }));
}


async function openWorkspaceTabs(workspace) {

    if (!Array.isArray(workspace) || workspace.length === 0) {
        throw new Error("This workspace has no saved tabs.");
    }

    const validTabs = workspace.filter(
        tab => tab && typeof tab.url === "string" && /^https?:\/\//i.test(tab.url)
    );

    if (validTabs.length === 0) {
        throw new Error("No valid web addresses found in this workspace.");
    }

    let opened = 0;
    let firstTabId = null;
    let lastError = null;

    // Create all tabs inactive first so switching focus does not close the
    // toolbar popup before the remaining tabs are created.
    for (const tab of validTabs) {
        try {
            const created = await chrome.tabs.create({
                url: tab.url,
                active: false
            });

            if (firstTabId === null && created && created.id !== undefined) {
                firstTabId = created.id;
            }

            opened++;
        } catch (error) {
            lastError = error;
            console.warn("TabNest failed to open tab:", getSafeLogHost(tab.url), error && error.message ? error.message : error);
        }
    }

    if (opened === 0) {
        throw new Error(
            lastError && lastError.message
                ? `Could not open tabs: ${lastError.message}`
                : "Could not open any tabs in this workspace."
        );
    }

    if (firstTabId !== null) {
        try {
            await chrome.tabs.update(firstTabId, { active: true });
        } catch (error) {
            console.warn("TabNest could not activate first tab:", error && error.message ? error.message : error);
        }
    }

    return opened;
}
