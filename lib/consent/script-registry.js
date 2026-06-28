const registeredScripts = [];
const activeCleanups = new Map();

export function registerConsentScript(definition) {
  if (!definition?.id || !definition?.category || typeof definition.load !== "function") {
    throw new Error("Invalid consent script definition");
  }

  if (registeredScripts.some((script) => script.id === definition.id)) return;
  registeredScripts.push(definition);
}

export async function syncConsentScripts(choices) {
  if (typeof document === "undefined") return;

  for (const script of registeredScripts) {
    const allowed = Boolean(choices?.[script.category]);
    const cleanup = activeCleanups.get(script.id);

    if (allowed && !cleanup) {
      const nextCleanup = await script.load();
      activeCleanups.set(script.id, typeof nextCleanup === "function" ? nextCleanup : () => {});
    }

    if (!allowed && cleanup) {
      cleanup();
      activeCleanups.delete(script.id);
      document.querySelectorAll(`[data-consent-script="${script.id}"]`).forEach((node) => node.remove());
      for (const cookieName of script.cookies || []) {
        document.cookie = `${cookieName}=; Max-Age=0; path=/; SameSite=Lax`;
      }
    }
  }
}

