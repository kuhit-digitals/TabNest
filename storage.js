
/* ==========================================
   TABNEST WORKSPACE STORAGE
========================================== */

const WORKSPACE_KEY = "tabnest_workspaces";

function normalizeTabEntry(tab) {
    if (!tab || typeof tab !== "object" || typeof tab.url !== "string") {
        return null;
    }

    const rawUrl = tab.url.trim();
    if (!rawUrl || /[\u0000-\u001F\u007F]/.test(rawUrl)) {
        return null;
    }

    let parsed;
    try {
        parsed = new URL(rawUrl);
    } catch {
        return null;
    }

    if (
        (parsed.protocol !== "http:" && parsed.protocol !== "https:") ||
        !parsed.hostname
    ) {
        return null;
    }

    return {
        title: typeof tab.title === "string" && tab.title.trim()
            ? tab.title.trim()
            : "Untitled",
        url: parsed.href
    };
}

function normalizeWorkspaces(raw) {
    const result = Object.create(null);

    if (raw && typeof raw === "object") {
        for (const [key, value] of Object.entries(raw)) {
            result[key] = value;
        }
    }

    return result;
}

function findWorkspaceKey(workspaces, name) {
    if (typeof name !== "string") {
        return null;
    }

    const trimmed = name.trim();

    if (!trimmed) {
        return null;
    }

    if (Object.hasOwn(workspaces, trimmed)) {
        return trimmed;
    }

    const target = trimmed.toLowerCase();

    for (const key of Object.keys(workspaces)) {
        if (key.toLowerCase() === target) {
            return key;
        }
    }

    return null;
}

async function getAllWorkspaces() {

    const data = await chrome.storage.local.get(WORKSPACE_KEY);

    return normalizeWorkspaces(data[WORKSPACE_KEY]);
}


async function saveWorkspace(name, tabs) {

    name = typeof name === "string" ? name.trim() : "";

    if (!name) throw new Error("Workspace name is required.");

    const workspaces = await getAllWorkspaces();

    if (findWorkspaceKey(workspaces, name) !== null) {
        throw new Error("A workspace with this name already exists.");
    }

    const seenUrls = new Set();
    const cleanedTabs = [];

    for (const tab of Array.isArray(tabs) ? tabs : []) {
        const entry = normalizeTabEntry(tab);
        if (!entry || seenUrls.has(entry.url)) {
            continue;
        }
        seenUrls.add(entry.url);
        cleanedTabs.push(entry);
    }

    workspaces[name] = cleanedTabs;

    await chrome.storage.local.set({
        [WORKSPACE_KEY]: workspaces
    });

}


async function getWorkspaceEntry(name) {

    const workspaces = await getAllWorkspaces();
    const existingKey = findWorkspaceKey(workspaces, name);

    if (existingKey === null) {
        return null;
    }

    return {
        name: existingKey,
        tabs: workspaces[existingKey]
    };
}


async function getWorkspace(name) {

    const entry = await getWorkspaceEntry(name);

    return entry ? entry.tabs : null;
}


async function deleteWorkspace(name) {

    name = typeof name === "string" ? name.trim() : "";

    if (!name) throw new Error("Workspace name is required.");

    const workspaces = await getAllWorkspaces();
    const existingKey = findWorkspaceKey(workspaces, name);

    if (existingKey === null) {
        throw new Error("Workspace not found.");
    }

    delete workspaces[existingKey];

    await chrome.storage.local.set({
        [WORKSPACE_KEY]: workspaces
    });

    return existingKey;

}


async function renameWorkspace(oldName, newName) {

    oldName = typeof oldName === "string" ? oldName.trim() : "";
    newName = typeof newName === "string" ? newName.trim() : "";

    if (!oldName || !newName) {
        throw new Error("Both workspace names are required.");
    }

    const workspaces = await getAllWorkspaces();
    const existingOldKey = findWorkspaceKey(workspaces, oldName);

    if (existingOldKey === null) {
        throw new Error("Original workspace not found.");
    }

    const existingNewKey = findWorkspaceKey(workspaces, newName);

    if (existingNewKey !== null && existingNewKey !== existingOldKey) {
        throw new Error("A workspace with the new name already exists.");
    }

    if (existingOldKey === newName) {
        throw new Error("The old and new names are identical.");
    }

    workspaces[newName] = workspaces[existingOldKey];

    delete workspaces[existingOldKey];

    await chrome.storage.local.set({
        [WORKSPACE_KEY]: workspaces
    });

    return {
        oldName: existingOldKey,
        newName
    };

}


async function updateWorkspace(name, newTabs) {

    name = typeof name === "string" ? name.trim() : "";

    if (!name) throw new Error("Workspace name is required.");

    if (!Array.isArray(newTabs)) {
        throw new Error("Invalid tab list. Expected an array of tabs.");
    }

    const workspaces = await getAllWorkspaces();
    const existingKey = findWorkspaceKey(workspaces, name);

    if (existingKey === null) {
        throw new Error("Workspace not found.");
    }

    const existing = [];
    const urls = new Set();

    if (Array.isArray(workspaces[existingKey])) {
        for (const tab of workspaces[existingKey]) {
            const entry = normalizeTabEntry(tab);
            if (!entry || urls.has(entry.url)) {
                continue;
            }
            existing.push(entry);
            urls.add(entry.url);
        }
    }

    for (const tab of Array.isArray(newTabs) ? newTabs : []) {
        const entry = normalizeTabEntry(tab);
        if (!entry || urls.has(entry.url)) {
            continue;
        }
        existing.push(entry);
        urls.add(entry.url);
    }

    workspaces[existingKey] = existing;

    await chrome.storage.local.set({
        [WORKSPACE_KEY]: workspaces
    });

    return existingKey;

}
