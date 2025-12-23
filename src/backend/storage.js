// src/backend/storage.js

// --- Fallback storage using localStorage when window.storage does not exist ---
const fallbackStorage = {
  async get(key) {
    try {
      const value = localStorage.getItem(key);
      return { value };
    } catch (err) {
      console.error("localStorage get failed:", err);
      return { value: null };
    }
  },

  async set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (err) {
      console.error("localStorage set failed:", err);
    }
  },

  async delete(key) {
    try {
      localStorage.removeItem(key);
    } catch (err) {
      console.error("localStorage delete failed:", err);
    }
  },
};

// If window.storage exists, use it. Otherwise fallback.
const storage =
  typeof window !== "undefined" && window.storage
    ? window.storage
    : fallbackStorage;


// --- SAFE LOAD WITH DATA VALIDATION ---
export async function loadGame(key) {
  try {
    const result = await storage.get(key);

    if (!result?.value) return null;

    const data = JSON.parse(result.value);

    // 🔥 VALIDATION — Prevent corrupted saves from crashing React
    if (
      typeof data.cash !== "number" ||
      typeof data.portfolio !== "object" ||
      !Array.isArray(data.stocks)
    ) {
      console.warn("⚠ Corrupted save detected. Resetting local data.");
      await deleteGame(key);
      return null;
    }

    return data;
  } catch (err) {
    console.error("Load failed:", err);
    return null;
  }
}


// --- SAVE GAME (safe wrapper) ---
export async function saveGame(key, data) {
  try {
    await storage.set(key, JSON.stringify(data));
  } catch (err) {
    console.error("Save failed:", err);
  }
}


// --- DELETE GAME ---
export async function deleteGame(key) {
  try {
    await storage.delete(key);
  } catch (err) {
    console.error("Delete failed:", err);
  }
}
