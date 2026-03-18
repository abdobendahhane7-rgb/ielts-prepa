export function isDemoLoggedIn() {
  if (typeof document === "undefined") return false;
  return document.cookie.includes("demo-auth=true");
}

export function setDemoLogin() {
  if (typeof document === "undefined") return;
  document.cookie = "demo-auth=true; path=/";
}

export function clearDemoLogin() {
  if (typeof document === "undefined") return;
  document.cookie =
    "demo-auth=false; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
}