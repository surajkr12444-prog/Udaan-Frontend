const API_URL = (import.meta.env.VITE_API_URL || "https://udaan-backend-ktnk.onrender.com").replace(/\/$/, "");

export type AuthUser = { id: string; username: string; email: string; first_name?: string; last_name?: string; profile_completion: number; business_complete: boolean; };
export type Profile = {
  username?: string; email?: string; first_name?: string; middle_name?: string; last_name?: string; address?: string; mobile?: string; mobile_verified?: boolean;
  occupation_status?: string; job_title?: string; annual_income?: number | null;
  business_name?: string; business_sector?: string; business_stage?: string; business_location?: string; business_address?: string; funding_min?: number | null; funding_max?: number | null; category?: string; is_business_owner?: boolean;
  completion: number;
};
export type SignupPayload = {
  email: string; username: string; password: string;
  first_name: string; middle_name?: string; last_name: string; address: string; mobile: string;
  occupation_status: string; job_title?: string; annual_income?: number | null;
  business_name?: string; business_sector?: string; business_stage?: string; business_location?: string; business_address?: string; funding_min?: number | null; funding_max?: number | null; category?: string; is_business_owner?: boolean;
  skip_business?: boolean;
};

type ApiError = { detail?: string };
function token(){ return localStorage.getItem("udaan_token"); }
async function request<T>(path:string, init:RequestInit={}):Promise<T>{
  const headers = new Headers(init.headers || {}); headers.set("Content-Type","application/json");
  const t=token(); if(t) headers.set("Authorization",`Bearer ${t}`);
  let res:Response;
  try { res = await fetch(`${API_URL}${path}`, {...init,headers}); }
  catch { throw new Error("Unable to reach Udaan server. Please wait a few seconds and try again."); }
  const data=await res.json().catch(()=>({}));
  if(!res.ok){ if(res.status===401) localStorage.removeItem("udaan_token"); throw new Error((data as ApiError).detail || `Request failed (${res.status})`); }
  return data as T;
}
export async function sendOtp(mobile:string){ return request<{message:string; dev_otp?:string}>("/api/auth/send-otp",{method:"POST",body:JSON.stringify({mobile})}); }
export async function verifyOtp(mobile:string,otp:string){ return request<{verified:boolean}>("/api/auth/verify-otp",{method:"POST",body:JSON.stringify({mobile,otp})}); }
export async function signup(payload:SignupPayload){ const d=await request<{access_token:string;user:AuthUser}>("/api/auth/signup",{method:"POST",body:JSON.stringify(payload)}); localStorage.setItem("udaan_token",d.access_token); return d.user; }
export async function login(identifier:string,password:string){ const d=await request<{access_token:string;user:AuthUser}>("/api/auth/login",{method:"POST",body:JSON.stringify({identifier,password})}); localStorage.setItem("udaan_token",d.access_token); return d.user; }
export async function me(){ return request<AuthUser>("/api/auth/me"); }
export async function getProfile(){ return request<Profile>("/api/profile"); }
export async function saveProfile(data:Partial<Profile>){ return request<Profile>("/api/profile",{method:"PUT",body:JSON.stringify(data)}); }
export async function getDashboard(){ return request<{profile_completion:number;matched_schemes:number;eligible_loans:number;saved_schemes:number;best_match_score:number;business_complete:boolean}>("/api/dashboard"); }
export async function getRecommendations(){ return request<{scheme_ids:string[]}>("/api/schemes/recommendations"); }
export function logout(){ localStorage.removeItem("udaan_token"); }
