// js/api.js
// ------------------------------------------------------------
// Central API wrapper for all backend calls.
// All pages import this file instead of writing fetch() calls
// directly. This keeps auth headers and error handling in one place.
// ------------------------------------------------------------

// ⚠️ UPDATE THIS when you deploy to Render
const API_BASE = "https://securevault-api-z20w.onrender.com";

// ----------------------------------------------------------
// Helper: make an authenticated API call
// Automatically adds the JWT token from localStorage
// ----------------------------------------------------------
async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem("sv_token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    // If the token is expired/invalid, force logout
    if (response.status === 401 && token) {
      Auth.logout();
      return { success: false, message: "Session expired. Please log in again." };
    }

    return { ...data, status: response.status, ok: response.ok };
  } catch (err) {
    console.error(`API error [${endpoint}]:`, err);
    return {
      success: false,
      ok: false,
      message: "Cannot reach server. Check your connection.",
    };
  }
}

// ----------------------------------------------------------
// Auth API calls
// ----------------------------------------------------------
const AuthAPI = {
  register: (data) =>
    apiFetch("/api/auth/register", { method: "POST", body: JSON.stringify(data) }),

  login: (data) =>
    apiFetch("/api/auth/login", { method: "POST", body: JSON.stringify(data) }),

  me: () => apiFetch("/api/auth/me"),
};

// ----------------------------------------------------------
// Secrets API calls
// ----------------------------------------------------------
const SecretsAPI = {
  getAll: () => apiFetch("/api/secrets"),

  create: (data) =>
    apiFetch("/api/secrets", { method: "POST", body: JSON.stringify(data) }),

  update: (id, data) =>
    apiFetch(`/api/secrets/${id}`, { method: "PUT", body: JSON.stringify(data) }),

  delete: (id) =>
    apiFetch(`/api/secrets/${id}`, { method: "DELETE" }),
};

// ----------------------------------------------------------
// Audit API calls
// ----------------------------------------------------------
const AuditAPI = {
  getAll: () => apiFetch("/api/audit"),

  log: (data) =>
    apiFetch("/api/audit", { method: "POST", body: JSON.stringify(data) }),
};

// ----------------------------------------------------------
// Auth helpers (localStorage session management)
// ----------------------------------------------------------
const Auth = {
  // Save token + user after login/register
  setSession(token, user) {
    localStorage.setItem("sv_token", token);
    localStorage.setItem("sv_user", JSON.stringify(user));
  },

  // Get current user object
  getUser() {
    try {
      return JSON.parse(localStorage.getItem("sv_user"));
    } catch {
      return null;
    }
  },

  // Check if user is logged in
  isLoggedIn() {
    return !!localStorage.getItem("sv_token");
  },

  // Clear session and redirect to login
  logout() {
    localStorage.removeItem("sv_token");
    localStorage.removeItem("sv_user");
    localStorage.removeItem("sv_master_set"); // clear master password flag
    window.location.href = "/pages/login.html";
  },

  // Redirect to vault if already logged in
  requireGuest() {
    if (this.isLoggedIn()) {
      window.location.href = "/pages/vault.html";
    }
  },

  // Redirect to login if not logged in
  requireAuth() {
    if (!this.isLoggedIn()) {
      window.location.href = "/pages/login.html";
    }
  },
};

// ----------------------------------------------------------
// Toast notification helper
// ----------------------------------------------------------
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const icon = type === "success" ? "✓" : type === "error" ? "✕" : "ℹ";
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "toastIn 0.3s ease reverse";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
