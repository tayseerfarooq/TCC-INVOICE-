// Centralized API configuration for The Checklist Co.
// Auth tokens are stored in HttpOnly cookies (set by the server) — NOT in localStorage.
// JavaScript can never read the access_token or refresh_token directly.

const API_BASE_URL = "/api";

// ─── User Info (non-sensitive, stored in localStorage for UI purposes only) ───

export function getUserInfo(): { id: string; name: string; email: string; role: string; clientId: string | null } | null {
    const raw = localStorage.getItem("user_info");
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

export function setUserInfo(user: any) {
    localStorage.setItem("user_info", JSON.stringify(user));
}

export function clearUserInfo() {
    localStorage.removeItem("user_info");
    // Also clean up any legacy keys from old auth system
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("client_reference_id");
    localStorage.removeItem("client_token");
    localStorage.removeItem("client_info");
}

export function isLoggedIn(): boolean {
    // We check user_info only — the server validates the HttpOnly cookie.
    // If the cookie has expired, the next apiFetch will return 401.
    return !!getUserInfo();
}

// ─── Legacy stubs (kept so imports don't break — they are no-ops now) ───
// Tokens live in HttpOnly cookies managed by the server. Do not use these.
export function getAccessToken(): null { return null; }
export function getRefreshToken(): null { return null; }
export function setTokens(_a: string, _b: string): void { /* no-op — server sets HttpOnly cookies */ }
export function clearAuth(): void { clearUserInfo(); }

// ─── Fetch wrapper with auth ───
// `credentials: 'include'` tells the browser to send the HttpOnly auth cookie automatically.
// No need to manually add Authorization headers anymore.

export async function apiFetch(
    path: string,
    options: RequestInit = {}
): Promise<Response> {
    const headers: Record<string, string> = {
        ...(options.headers as Record<string, string> || {}),
    };

    // Don't set Content-Type for FormData (multipart uploads)
    if (!(options.body instanceof FormData)) {
        headers["Content-Type"] = headers["Content-Type"] || "application/json";
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers,
        credentials: 'include',  // Send HttpOnly auth cookie automatically
    });

    // If 401, try to silently refresh (the refresh cookie is sent automatically)
    if (response.status === 401) {
        const refreshed = await tryRefreshToken();
        if (refreshed) {
            // Retry original request — cookie is now updated
            return fetch(`${API_BASE_URL}${path}`, {
                ...options,
                headers,
                credentials: 'include',
            });
        } else {
            // Refresh failed — clear user info and redirect to login
            clearAuth();
            window.location.href = "/client-login";
        }
    }

    return response;
}

async function tryRefreshToken(): Promise<boolean> {
    try {
        // The refresh_token HttpOnly cookie is sent automatically with credentials: 'include'
        const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: 'include',
        });

        return response.ok;
    } catch {
        return false;
    }
}

export { API_BASE_URL };
