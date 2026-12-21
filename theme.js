/* ==========================================================
   TABNEST THEME ENGINE
   Centralized theme definitions + Chrome storage persistence
========================================================== */

const TabNestTheme = (() => {

    const STORAGE_KEY = "tabnest_theme";
    const DEFAULT_THEME = "midnight";

    const THEMES = [
        {
            id: "monochrome",
            name: "Monochrome",
            label: "White + Black",
            colors: ["#ffffff", "#111111"]
        },
        {
            id: "crimson",
            name: "Crimson",
            label: "Red + Black",
            colors: ["#0f0a0c", "#dc2626"]
        },
        {
            id: "ember",
            name: "Ember",
            label: "Red + Orange",
            colors: ["#dc2626", "#f97316"]
        },
        {
            id: "electric",
            name: "Electric",
            label: "Blue + Yellow",
            colors: ["#2563eb", "#facc15"]
        },
        {
            id: "midnight",
            name: "Midnight",
            label: "Blue + Dark Blue",
            colors: ["#0f1f4d", "#3b82f6"]
        },
        {
            id: "neon",
            name: "Neon",
            label: "Electric Blue + Neon",
            colors: ["#00b4ff", "#00f5d4"]
        }
    ];

    const VALID_IDS = new Set(THEMES.map(theme => theme.id));

    function normalizeThemeId(id) {
        return typeof id === "string" && VALID_IDS.has(id)
            ? id
            : DEFAULT_THEME;
    }

    function applyTheme(id) {
        const themeId = normalizeThemeId(id);
        document.documentElement.dataset.theme = themeId;

        try {
            localStorage.setItem(STORAGE_KEY, themeId);
        } catch {
            // Ignore localStorage failures in restricted environments.
        }

        return themeId;
    }

    function applyCachedSync() {
        let cached = DEFAULT_THEME;

        try {
            cached = localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME;
        } catch {
            cached = DEFAULT_THEME;
        }

        return applyTheme(cached);
    }

    async function loadSavedTheme() {
        try {
            if (
                typeof chrome !== "undefined" &&
                chrome.storage &&
                chrome.storage.local
            ) {
                const data = await chrome.storage.local.get(STORAGE_KEY);
                const saved = data[STORAGE_KEY];

                if (saved && VALID_IDS.has(saved)) {
                    return applyTheme(saved);
                }

                // First-time user: apply and persist the default theme.
                await chrome.storage.local.set({ [STORAGE_KEY]: DEFAULT_THEME });
                return applyTheme(DEFAULT_THEME);
            }
        } catch (error) {
            console.warn("TabNest theme load fallback:", error.message);
        }

        return applyTheme(DEFAULT_THEME);
    }

    async function saveTheme(id) {
        const themeId = applyTheme(id);

        if (
            typeof chrome !== "undefined" &&
            chrome.storage &&
            chrome.storage.local
        ) {
            await chrome.storage.local.set({ [STORAGE_KEY]: themeId });
        }

        return themeId;
    }

    function getCurrentTheme() {
        return normalizeThemeId(document.documentElement.dataset.theme);
    }

    function getThemes() {
        return THEMES.map(theme => ({ ...theme }));
    }

    // Apply immediately on script load to avoid flash of wrong theme.
    applyCachedSync();

    return {
        DEFAULT_THEME,
        STORAGE_KEY,
        getThemes,
        getCurrentTheme,
        applyTheme,
        loadSavedTheme,
        saveTheme
    };

})();
