export const STORAGE_KEYS = {
  reduceMotion: "site-reduce-motion",
  lightMode: "site-light-mode",
  musicVolume: "site-music-volume",
};

export function readStoredBoolean(key) {
  const value = localStorage.getItem(key);
  return value === null ? null : value === "true";
}