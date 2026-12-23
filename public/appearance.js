// Blocking, same-origin initializer. CSS resolves System and tracks OS changes.
try {
  const saved = localStorage.getItem("appearance");
  if (saved === "dark" || saved === "light")
    document.documentElement.dataset.appearance = saved;
} catch {
  // Private browsing may deny storage. The picker still works in memory.
}
