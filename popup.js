/* ==================================================
   TABNEST POPUP CONTROLLER
================================================== */

// Main view elements
const mainView = document.getElementById("mainView");
const promptInput = document.getElementById("prompt");
const executeButton = document.getElementById("executeBtn");
const statusText = document.getElementById("status");
const modeBadge = document.getElementById("modeBadge");
const workspaceList = document.getElementById("workspaceList");

// Settings gear & dropdown menu
const settingsMenuBtn = document.getElementById("settingsMenuBtn");
const settingsMenu = document.getElementById("settingsMenu");
const openApiPanelBtn = document.getElementById("openApiPanelBtn");
const openThemePanelBtn = document.getElementById("openThemePanelBtn");
const clearAllDataBtn = document.getElementById("clearAllDataBtn");

// Theme panel elements
const themePanel = document.getElementById("themePanel");
const closeThemePanelBtn = document.getElementById("closeThemePanelBtn");
const themeGrid = document.getElementById("themeGrid");

// API settings panel elements
const apiPanel = document.getElementById("apiPanel");
const closeApiPanelBtn = document.getElementById("closeApiPanelBtn");
const aiEnabled = document.getElementById("aiEnabled");
const apiFieldsGroup = document.getElementById("apiFieldsGroup");
const apiProvider = document.getElementById("apiProvider");
const apiEndpoint = document.getElementById("apiEndpoint");
const apiModel = document.getElementById("apiModel");
const apiKeyInput = document.getElementById("apiKey");
const keyStatusBadge = document.getElementById("keyStatusBadge");
const toggleKeyVisibility = document.getElementById("toggleKeyVisibility");
const apiStatus = document.getElementById("apiStatus");
const saveSettingsButton = document.getElementById("saveSettings");
const testConnectionButton = document.getElementById("testConnection");
const clearApiKeyButton = document.getElementById("clearApiKey");

let hasSavedApiKey = false;
let savedProvider = null;
let savedEndpointOrigin = null;
let activePanel = null; // null | "theme" | "api"


// --------------------------------------------------
// STATUS HELPERS
// --------------------------------------------------

function setStatus(message, type = "normal") {
    statusText.textContent = message;
    statusText.dataset.type = type;
}

function setApiStatus(message, type = "normal") {
    if (!message) {
        apiStatus.hidden = true;
        apiStatus.textContent = "";
        apiStatus.dataset.type = "normal";
        return;
    }

    apiStatus.hidden = false;
    apiStatus.textContent = message;
    apiStatus.dataset.type = type;
}

function updateModeBadge(config) {
    if (config && config.enabled && config.hasApiKey) {
        const providerInfo = TabNestAI.getProviderInfo(config.provider);
        modeBadge.textContent = providerInfo.id === "custom"
            ? "Custom AI"
            : providerInfo.name.replace("Google ", "");
        modeBadge.dataset.mode = "ai";
        modeBadge.title = `Using ${providerInfo.name} (${config.model})`;
    } else {
        modeBadge.textContent = "Offline";
        modeBadge.dataset.mode = "offline";
        modeBadge.title = "Using built-in offline parser";
    }
}

function updateKeyUI(saved) {
    hasSavedApiKey = Boolean(saved);
    keyStatusBadge.dataset.saved = String(hasSavedApiKey);
    keyStatusBadge.textContent = hasSavedApiKey ? "Saved" : "Not set";
    clearApiKeyButton.hidden = !hasSavedApiKey;

    if (hasSavedApiKey) {
        apiKeyInput.placeholder = "Enter a new key to replace saved key";
    } else {
        const providerInfo = TabNestAI.getProviderInfo(apiProvider.value);
        apiKeyInput.placeholder = providerInfo.keyPlaceholder || "Enter your API key";
    }
}

function resetKeyVisibility() {
    apiKeyInput.type = "password";
    toggleKeyVisibility.setAttribute("aria-pressed", "false");
    toggleKeyVisibility.setAttribute("aria-label", "Show API key");
    toggleKeyVisibility.title = "Show API key";
    toggleKeyVisibility.querySelector(".icon-eye").hidden = false;
    toggleKeyVisibility.querySelector(".icon-eye-off").hidden = true;
}


// --------------------------------------------------
// SETTINGS MENU & PANEL NAVIGATION
// --------------------------------------------------

function openMenu() {
    settingsMenu.hidden = false;
    settingsMenuBtn.setAttribute("aria-expanded", "true");
}

function closeMenu() {
    settingsMenu.hidden = true;
    settingsMenuBtn.setAttribute("aria-expanded", "false");
}

function toggleMenu() {
    if (settingsMenu.hidden) {
        openMenu();
    } else {
        closeMenu();
    }
}

function showPanel(panelName) {
    closeMenu();
    activePanel = panelName;

    mainView.hidden = Boolean(panelName);
    themePanel.hidden = panelName !== "theme";
    apiPanel.hidden = panelName !== "api";

    if (panelName === "theme") {
        renderThemeGrid();
    }

    if (panelName === "api") {
        setApiStatus("");
        resetKeyVisibility();
        loadSettings();
    }
}

settingsMenuBtn.addEventListener("click", event => {
    event.stopPropagation();
    toggleMenu();
});

settingsMenu.addEventListener("click", event => {
    event.stopPropagation();
});

openApiPanelBtn.addEventListener("click", () => {
    showPanel("api");
});

openThemePanelBtn.addEventListener("click", () => {
    showPanel("theme");
});

clearAllDataBtn.addEventListener("click", async () => {
    closeMenu();

    const confirmed = window.confirm(
        "Clear all local TabNest data?\n\nThis will permanently delete:\n" +
        "- All saved workspaces (names, tab titles, and URLs)\n" +
        "- Saved AI provider settings and API key\n" +
        "- Saved theme preference\n" +
        "- Any granted optional AI host permissions\n\n" +
        "Unrelated Chrome data will not be affected."
    );

    if (!confirmed) {
        setStatus("Clear data cancelled.", "normal");
        return;
    }

    try {
        clearAllDataBtn.disabled = true;

        await chrome.storage.local.remove([
            WORKSPACE_KEY,
            "tabnest_ai",
            TabNestTheme.STORAGE_KEY
        ]);

        try {
            localStorage.removeItem(TabNestTheme.STORAGE_KEY);
        } catch {
            // Ignore localStorage failures in restricted environments.
        }

        await TabNestAI.revokeUnusedHostPermissions(null);

        apiKeyInput.value = "";
        savedProvider = null;
        savedEndpointOrigin = null;
        hasSavedApiKey = false;

        TabNestTheme.applyTheme(TabNestTheme.DEFAULT_THEME);
        try {
            localStorage.removeItem(TabNestTheme.STORAGE_KEY);
        } catch {
            // Ignore localStorage failures in restricted environments.
        }
        await loadSettings();
        await loadWorkspaces();
        showPanel(null);

        setStatus("All local TabNest data has been cleared.", "success");
    } catch (error) {
        setStatus(`Could not clear local data: ${error.message}`, "error");
    } finally {
        clearAllDataBtn.disabled = false;
    }
});

closeThemePanelBtn.addEventListener("click", () => {
    showPanel(null);
});

closeApiPanelBtn.addEventListener("click", () => {
    apiKeyInput.value = "";
    resetKeyVisibility();
    showPanel(null);
});

// Close dropdown menu when clicking outside
document.addEventListener("click", () => {
    if (!settingsMenu.hidden) {
        closeMenu();
    }
});

// Close dropdown menu or sub-panel on Escape
document.addEventListener("keydown", event => {
    if (event.key !== "Escape") {
        return;
    }

    if (!settingsMenu.hidden) {
        closeMenu();
        settingsMenuBtn.focus();
        return;
    }

    if (activePanel) {
        apiKeyInput.value = "";
        resetKeyVisibility();
        showPanel(null);
    }
});


// --------------------------------------------------
// THEME SELECTION
// --------------------------------------------------

function renderThemeGrid() {
    const themes = TabNestTheme.getThemes();
    const current = TabNestTheme.getCurrentTheme();

    themeGrid.replaceChildren();

    for (const theme of themes) {
        const isActive = theme.id === current;

        const card = document.createElement("button");
        card.type = "button";
        card.className = "theme-card";
        card.setAttribute("role", "radio");
        card.setAttribute("aria-checked", String(isActive));
        card.dataset.themeId = theme.id;

        const topRow = document.createElement("div");
        topRow.className = "theme-card-top";

        const swatch = document.createElement("span");
        swatch.className = "theme-swatch";
        swatch.setAttribute("aria-hidden", "true");

        for (const color of theme.colors) {
            const segment = document.createElement("span");
            segment.style.backgroundColor = color;
            swatch.appendChild(segment);
        }

        const check = document.createElement("span");
        check.className = "theme-check";
        check.setAttribute("aria-hidden", "true");
        check.innerHTML = `
            <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        `;

        topRow.append(swatch, check);

        const info = document.createElement("div");
        info.className = "theme-card-info";

        const nameEl = document.createElement("span");
        nameEl.className = "theme-name";
        nameEl.textContent = theme.name;

        const descEl = document.createElement("span");
        descEl.className = "theme-desc";
        descEl.textContent = theme.label;

        info.append(nameEl, descEl);
        card.append(topRow, info);

        card.addEventListener("click", async () => {
            try {
                await TabNestTheme.saveTheme(theme.id);
                updateThemeActiveState(theme.id);
            } catch (error) {
                setStatus(`Could not save theme: ${error.message}`, "error");
            }
        });

        themeGrid.appendChild(card);
    }
}

function updateThemeActiveState(activeId) {
    const cards = themeGrid.querySelectorAll(".theme-card");

    for (const card of cards) {
        const isActive = card.dataset.themeId === activeId;
        card.setAttribute("aria-checked", String(isActive));
    }
}


// --------------------------------------------------
// AI SETTINGS MANAGEMENT
// --------------------------------------------------

function syncApiFieldsVisibility() {
    const isCustomMode = aiEnabled.value === "true";
    apiFieldsGroup.style.opacity = isCustomMode ? "1" : "0.65";
}

function applyProviderDefaults(providerId) {
    const info = TabNestAI.getProviderInfo(providerId);

    apiEndpoint.value = info.endpoint;
    apiEndpoint.placeholder = info.endpointPlaceholder;
    apiModel.value = info.model;
    apiModel.placeholder = info.modelPlaceholder;

    if (!hasSavedApiKey) {
        apiKeyInput.placeholder = info.keyPlaceholder || "Enter your API key";
    }
}

async function loadSettings() {
    // Only fetch public config — never load the actual API key into the DOM.
    const config = await TabNestAI.getPublicConfig();

    aiEnabled.value = String(config.enabled);
    apiProvider.value = config.provider;

    const info = TabNestAI.getProviderInfo(config.provider);
    apiEndpoint.value = config.endpoint || info.endpoint;
    apiEndpoint.placeholder = info.endpointPlaceholder;
    apiModel.value = config.model || info.model;
    apiModel.placeholder = info.modelPlaceholder;

    apiKeyInput.value = "";
    savedProvider = config.provider;
    savedEndpointOrigin = config.endpoint
        ? TabNestAI.getSafeOrigin(config.endpoint, config.provider, config.model)
        : null;
    updateKeyUI(config.hasApiKey);
    updateModeBadge(config);
    syncApiFieldsVisibility();
}

aiEnabled.addEventListener("change", () => {
    syncApiFieldsVisibility();
});

apiProvider.addEventListener("change", () => {
    applyProviderDefaults(apiProvider.value);
    setApiStatus("");
});

toggleKeyVisibility.addEventListener("click", () => {
    const showing = apiKeyInput.type === "text";
    apiKeyInput.type = showing ? "password" : "text";
    toggleKeyVisibility.setAttribute("aria-pressed", String(!showing));
    toggleKeyVisibility.setAttribute(
        "aria-label",
        showing ? "Show API key" : "Hide API key"
    );
    toggleKeyVisibility.title = showing ? "Show API key" : "Hide API key";
    toggleKeyVisibility.querySelector(".icon-eye").hidden = !showing;
    toggleKeyVisibility.querySelector(".icon-eye-off").hidden = showing;
});


// --------------------------------------------------
// SAVE API SETTINGS
// --------------------------------------------------

saveSettingsButton.addEventListener("click", async () => {
    const originalLabel = saveSettingsButton.textContent;

    try {
        saveSettingsButton.disabled = true;
        testConnectionButton.disabled = true;
        saveSettingsButton.textContent = "Saving...";
        setApiStatus("Saving configuration...", "normal");

        const enabled = aiEnabled.value === "true";
        const provider = apiProvider.value;
        const endpoint = apiEndpoint.value.trim();
        const model = apiModel.value.trim();
        const enteredKey = apiKeyInput.value.trim();

        // If user entered a key or enabled custom mode, validate required fields.
        if (enabled) {
            if (!endpoint) {
                throw new Error("Please enter an API endpoint.");
            }
            if (!model) {
                throw new Error("Please enter a model name.");
            }

            const validatedUrl = TabNestAI.buildValidatedUrl(endpoint, provider, model);
            const targetChanged =
                provider !== savedProvider ||
                !savedEndpointOrigin ||
                validatedUrl.origin !== savedEndpointOrigin;

            if (!enteredKey && (!hasSavedApiKey || targetChanged)) {
                throw new Error(
                    targetChanged && hasSavedApiKey
                        ? "Provider or endpoint changed. Please enter a new API key."
                        : "Please enter your API key."
                );
            }

            // Ensure host permission inside this direct user click handler.
            await TabNestAI.requestHostPermission(validatedUrl.toString(), provider, model);
        }

        const saved = await TabNestAI.saveConfig({
            enabled,
            provider,
            endpoint,
            model,
            apiKey: enteredKey
        });

        // Clear the input immediately so the key is never displayed after saving.
        apiKeyInput.value = "";
        savedProvider = saved.provider;
        savedEndpointOrigin = saved.endpoint
            ? TabNestAI.getSafeOrigin(saved.endpoint, saved.provider, saved.model)
            : null;
        resetKeyVisibility();
        updateKeyUI(saved.hasApiKey);
        updateModeBadge(saved);
        syncApiFieldsVisibility();

        if (saved.enabled) {
            setApiStatus(
                "API settings saved. Click Test Connection to verify.",
                "success"
            );
            setStatus("Custom AI mode enabled.", "success");
        } else {
            setApiStatus(
                enteredKey
                    ? "Key saved. Switch Command Mode to Custom AI API to use it."
                    : "Offline mode saved.",
                "success"
            );
            setStatus("Offline mode active.", "normal");
        }

    } catch (error) {
        setApiStatus(error.message, "error");
    } finally {
        saveSettingsButton.disabled = false;
        testConnectionButton.disabled = false;
        saveSettingsButton.textContent = originalLabel;
    }
});


// --------------------------------------------------
// TEST API CONNECTION
// --------------------------------------------------

testConnectionButton.addEventListener("click", async () => {
    const originalLabel = testConnectionButton.textContent;

    try {
        testConnectionButton.disabled = true;
        saveSettingsButton.disabled = true;
        testConnectionButton.textContent = "Testing...";
        setApiStatus("Testing connection to provider...", "normal");

        const provider = apiProvider.value;
        const endpoint = apiEndpoint.value.trim();
        const model = apiModel.value.trim();
        const enteredKey = apiKeyInput.value.trim();

        if (!endpoint || !model) {
            throw new Error("Please enter both an API endpoint and model name.");
        }

        const validatedUrl = TabNestAI.buildValidatedUrl(endpoint, provider, model);
        const targetChanged =
            provider !== savedProvider ||
            !savedEndpointOrigin ||
            validatedUrl.origin !== savedEndpointOrigin;

        if (!enteredKey && (!hasSavedApiKey || targetChanged)) {
            throw new Error(
                targetChanged && hasSavedApiKey
                    ? "Provider or endpoint changed. Please enter a new API key to test."
                    : "Please enter an API key to test."
            );
        }

        // Request permission if needed for custom hosts (no-op for granted hosts).
        await TabNestAI.requestHostPermission(validatedUrl.toString(), provider, model);

        // Test WITHOUT overwriting saved configuration.
        const result = await TabNestAI.testConnection({
            provider,
            endpoint: validatedUrl.toString(),
            model,
            apiKey: enteredKey
        });

        setApiStatus(
            `Connected successfully to ${result.model} (${result.latencyMs}ms).`,
            "success"
        );

    } catch (error) {
        setApiStatus(error.message, "error");
    } finally {
        testConnectionButton.disabled = false;
        saveSettingsButton.disabled = false;
        testConnectionButton.textContent = originalLabel;
    }
});


// --------------------------------------------------
// CLEAR / REMOVE API KEY
// --------------------------------------------------

clearApiKeyButton.addEventListener("click", async () => {
    const confirmed = window.confirm(
        "Remove your saved API key and switch TabNest back to Offline Mode?"
    );

    if (!confirmed) {
        return;
    }

    try {
        clearApiKeyButton.disabled = true;
        const updated = await TabNestAI.clearApiKey();

        apiKeyInput.value = "";
        aiEnabled.value = "false";
        savedProvider = updated.provider;
        savedEndpointOrigin = updated.endpoint
            ? TabNestAI.getSafeOrigin(updated.endpoint, updated.provider, updated.model)
            : null;
        resetKeyVisibility();
        updateKeyUI(false);
        updateModeBadge(updated);
        syncApiFieldsVisibility();

        setApiStatus("Saved API key removed. Switched to Offline Mode.", "normal");
        setStatus("API key removed. Using offline mode.", "normal");
    } catch (error) {
        setApiStatus(`Could not remove key: ${error.message}`, "error");
    } finally {
        clearApiKeyButton.disabled = false;
    }
});


// --------------------------------------------------
// EXECUTE COMMAND
// --------------------------------------------------

async function executeCommand() {
    const userCommand = promptInput.value.trim();

    if (!userCommand) {
        setStatus("Please enter a command.", "error");
        return;
    }

    executeButton.disabled = true;

    try {
        setStatus("Understanding your command...", "normal");

        const command = await askTabNest(userCommand);
        const warningPrefix = command.warning
            ? `AI unavailable (${command.warning}) — used offline parser. `
            : "";
        const successType = command.warning ? "warning" : "success";

        if (command.needsClarification) {
            setStatus(warningPrefix + command.message, "warning");
            return;
        }

        const isFallback = command.source === "offline-fallback";
        const mutatingActions = new Set(["save", "update", "rename", "delete"]);

        if (isFallback && mutatingActions.has(command.action) && command.action !== "delete") {
            let summary = "";

            if (command.action === "save") {
                summary = `Save your current tabs as "${command.workspace}"`;
            } else if (command.action === "update") {
                summary = `Add your current tabs to "${command.workspace}"`;
            } else if (command.action === "rename") {
                summary = `Rename "${command.oldName}" to "${command.newName}"`;
            }

            const confirmedFallback = window.confirm(
                `AI was unavailable (${command.warning || "request failed"}). The offline parser interpreted your command as:\n\n${summary}\n\nProceed?`
            );

            if (!confirmedFallback) {
                setStatus(warningPrefix + "Action cancelled.", "warning");
                return;
            }
        }

        switch (command.action) {

            // SAVE
            case "save": {
                const tabs = await getCurrentTabs();

                if (tabs.length === 0) {
                    throw new Error("No valid web tabs found.");
                }

                await saveWorkspace(command.workspace, tabs);

                setStatus(
                    `${warningPrefix}Saved "${command.workspace}" with ${tabs.length} tab${tabs.length === 1 ? "" : "s"}.`,
                    successType
                );

                await loadWorkspaces();
                break;
            }

            // OPEN
            case "open": {
                const entry = await getWorkspaceEntry(command.workspace);

                if (!entry) {
                    throw new Error(
                        `${warningPrefix}Workspace "${command.workspace}" was not found.`
                    );
                }

                const count = await openWorkspaceTabs(entry.tabs);

                setStatus(
                    `${warningPrefix}Opened "${entry.name}" (${count} tab${count === 1 ? "" : "s"}).`,
                    successType
                );
                break;
            }

            // DELETE
            case "delete": {
                const entry = await getWorkspaceEntry(command.workspace);

                if (!entry) {
                    throw new Error(
                        `${warningPrefix}Workspace "${command.workspace}" was not found.`
                    );
                }

                const confirmed = window.confirm(
                    isFallback
                        ? `AI was unavailable (${command.warning || "request failed"}). The offline parser interpreted your command as deleting "${entry.name}".\n\nAre you sure you want to delete "${entry.name}"?`
                        : `Are you sure you want to delete "${entry.name}"?`
                );

                if (!confirmed) {
                    setStatus(warningPrefix + "Deletion cancelled.", command.warning ? "warning" : "normal");
                    return;
                }

                await deleteWorkspace(entry.name);

                setStatus(
                    `${warningPrefix}Deleted "${entry.name}".`,
                    successType
                );

                await loadWorkspaces();
                break;
            }

            // RENAME
            case "rename": {
                const renamed = await renameWorkspace(command.oldName, command.newName);

                setStatus(
                    `${warningPrefix}Renamed "${renamed.oldName}" to "${renamed.newName}".`,
                    successType
                );

                await loadWorkspaces();
                break;
            }

            // UPDATE
            case "update": {
                const currentTabs = await getCurrentTabs();

                if (currentTabs.length === 0) {
                    throw new Error("No valid web tabs found.");
                }

                const updatedName = await updateWorkspace(command.workspace, currentTabs);

                setStatus(
                    `${warningPrefix}Updated "${updatedName}" with current tabs.`,
                    successType
                );

                await loadWorkspaces();
                break;
            }

            default:
                setStatus(warningPrefix + "Unsupported command.", "error");
        }

        promptInput.value = "";

    } catch (error) {
        console.error(
            "TabNest execution error:",
            TabNestAI.sanitizeErrorMessage(error && error.message ? error.message : error)
        );
        setStatus(error.message, "error");
    } finally {
        executeButton.disabled = false;
    }
}

executeButton.addEventListener("click", executeCommand);

promptInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        executeCommand();
    }
});


// --------------------------------------------------
// LOAD WORKSPACES
// --------------------------------------------------

async function loadWorkspaces() {
    const workspaces = await getAllWorkspaces();
    workspaceList.replaceChildren();

    const names = Object.keys(workspaces);

    if (names.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "No workspaces saved yet. Try saving your current tabs above.";
        workspaceList.appendChild(empty);
        return;
    }

    for (const name of names) {
        const savedTabs = Array.isArray(workspaces[name]) ? workspaces[name] : [];

        const card = document.createElement("div");
        card.className = "workspace-card";

        const info = document.createElement("div");
        info.className = "workspace-info";

        const title = document.createElement("span");
        title.className = "workspace-name";
        title.textContent = name;
        title.title = name;

        const meta = document.createElement("span");
        meta.className = "workspace-meta";
        meta.textContent = `${savedTabs.length} tab${savedTabs.length === 1 ? "" : "s"}`;

        info.append(title, meta);

        const actions = document.createElement("div");
        actions.className = "workspace-actions";

        const openButton = document.createElement("button");
        openButton.type = "button";
        openButton.className = "workspace-open";
        openButton.textContent = "Open";

        openButton.addEventListener("click", async () => {
            try {
                const workspace = await getWorkspace(name);

                if (!workspace) {
                    throw new Error("Workspace not found.");
                }

                const count = await openWorkspaceTabs(workspace);
                setStatus(
                    `Opened "${name}" (${count} tab${count === 1 ? "" : "s"}).`,
                    "success"
                );
            } catch (error) {
                setStatus(error.message, "error");
            }
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "workspace-delete";
        deleteButton.title = `Delete "${name}"`;
        deleteButton.setAttribute("aria-label", `Delete "${name}"`);
        deleteButton.innerHTML = `
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                <path d="M10 11v6"></path>
                <path d="M14 11v6"></path>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
            </svg>
        `;

        deleteButton.addEventListener("click", async () => {
            const confirmed = window.confirm(
                `Are you sure you want to delete "${name}"?`
            );

            if (!confirmed) {
                setStatus("Deletion cancelled.", "normal");
                return;
            }

            try {
                deleteButton.disabled = true;
                await deleteWorkspace(name);
                setStatus(`Deleted "${name}".`, "success");
                await loadWorkspaces();
            } catch (error) {
                deleteButton.disabled = false;
                setStatus(error.message, "error");
            }
        });

        actions.append(openButton, deleteButton);
        card.append(info, actions);
        workspaceList.appendChild(card);
    }
}


// --------------------------------------------------
// INITIALIZATION
// --------------------------------------------------

async function initialize() {
    try {
        await TabNestTheme.loadSavedTheme();
        await loadSettings();
        await loadWorkspaces();
        setStatus("Ready", "normal");
    } catch (error) {
        setStatus(`Initialization failed: ${error.message}`, "error");
    } finally {
        requestAnimationFrame(() => {
            document.documentElement.classList.add("theme-ready");
        });
    }
}

initialize();
