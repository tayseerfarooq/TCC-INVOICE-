// Centralized API configuration for The Checklist Co.
// Points to the new Express backend (replaces Django at 127.0.0.1:9000)

const API_BASE_URL = "http://localhost:3000/api";

// ─── Auth helpers ───

export function getAccessToken(): string | null {
    return localStorage.getItem("access_token");
}

export function getRefreshToken(): string | null {
    return localStorage.getItem("refresh_token");
}

export function setTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem("access_token", accessToken);
    localStorage.setItem("refresh_token", refreshToken);
}

export function clearAuth() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_info");
    // Also clean up old Django keys
    localStorage.removeItem("client_reference_id");
    localStorage.removeItem("client_token");
    localStorage.removeItem("client_info");
}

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

export function isLoggedIn(): boolean {
    return !!getAccessToken() && !!getUserInfo();
}

// ─── Fetch wrapper with auth ───

export async function apiFetch(
    path: string,
    options: RequestInit = {}
): Promise<Response> {
    const token = getAccessToken();
    const headers: Record<string, string> = {
        ...(options.headers as Record<string, string> || {}),
    };

    // Don't set Content-Type for FormData (multipart uploads)
    if (!(options.body instanceof FormData)) {
        headers["Content-Type"] = headers["Content-Type"] || "application/json";
    }

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers,
    });

    // If 401 and we have a refresh token, try to refresh
    if (response.status === 401 && getRefreshToken()) {
        const refreshed = await tryRefreshToken();
        if (refreshed) {
            // Retry original request with new token
            headers["Authorization"] = `Bearer ${getAccessToken()}`;
            return fetch(`${API_BASE_URL}${path}`, { ...options, headers });
        } else {
            // Refresh failed — clear auth and redirect to login
            clearAuth();
            window.location.href = "/client-login";
        }
    }

    return response;
}

async function tryRefreshToken(): Promise<boolean> {
    const refreshToken = getRefreshToken();
    if (!refreshToken) return false;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refreshToken }),
        });

        if (response.ok) {
            const data = await response.json();
            setTokens(data.data.accessToken, data.data.refreshToken);
            return true;
        }
        return false;
    } catch {
        return false;
    }
}

export { API_BASE_URL };
