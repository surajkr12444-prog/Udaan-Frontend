const API_URL = (
  import.meta.env.VITE_API_URL || "https://udaan-backend-ktnk.onrender.com"
).replace(/\/$/, "");

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type ProfileDraft = {
  categories?: string[];
  stage?: string | null;
  sector?: string | null;
  location?: string | null;
  fundingMin?: number | null;
  fundingMax?: number | null;
  businessName?: string | null;
};

export type StoredProfile = ProfileDraft & {
  completion: number;
};

type ApiError = { detail?: string };

function token() {
  return localStorage.getItem("udaan_token");
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  headers.set("Content-Type", "application/json");

  const authToken = token();
  if (authToken) headers.set("Authorization", `Bearer ${authToken}`);

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error("Unable to reach the Udaan server. The free backend may be waking up; please try again in a moment.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401) localStorage.removeItem("udaan_token");
    throw new Error((data as ApiError).detail || "Something went wrong. Please try again.");
  }
  return data as T;
}

export async function signup(name: string, email: string, password: string) {
  const data = await request<{ access_token: string; user: AuthUser }>("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
  localStorage.setItem("udaan_token", data.access_token);
  return data.user;
}

export async function login(email: string, password: string) {
  const data = await request<{ access_token: string; user: AuthUser }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem("udaan_token", data.access_token);
  return data.user;
}

export async function me() {
  return request<AuthUser>("/api/auth/me");
}

type RawProfile = {
  categories?: string[] | null;
  stage?: string | null;
  sector?: string | null;
  location?: string | null;
  funding_min?: number | null;
  funding_max?: number | null;
  business_name?: string | null;
  completion: number;
};

function normalizeProfile(raw: RawProfile): StoredProfile {
  return {
    categories: raw.categories || undefined,
    stage: raw.stage,
    sector: raw.sector,
    location: raw.location,
    fundingMin: raw.funding_min,
    fundingMax: raw.funding_max,
    businessName: raw.business_name,
    completion: raw.completion,
  };
}

export async function getProfile() {
  return normalizeProfile(await request<RawProfile>("/api/profile"));
}

export async function saveProfile(profile: ProfileDraft) {
  const raw = await request<RawProfile>("/api/profile", {
    method: "PUT",
    body: JSON.stringify({
      categories: profile.categories,
      stage: profile.stage,
      sector: profile.sector,
      location: profile.location,
      funding_min: profile.fundingMin,
      funding_max: profile.fundingMax,
      business_name: profile.businessName,
    }),
  });
  return normalizeProfile(raw);
}

export function logout() {
  localStorage.removeItem("udaan_token");
}
