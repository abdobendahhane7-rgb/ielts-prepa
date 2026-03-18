export function getOrCreateDeviceId() {
  if (typeof window === "undefined") return "";

  const existingDeviceId = localStorage.getItem("device-id");

  if (existingDeviceId) {
    return existingDeviceId;
  }

  const newDeviceId =
    crypto.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  localStorage.setItem("device-id", newDeviceId);

  return newDeviceId;
}