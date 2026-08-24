import { FormEvent, useState } from "react";
import { ArrowLeft, Compass, Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { AuthUser, login, signup } from "../lib/api";

type Mode = "login" | "signup";

interface Props {
  initialMode: Mode;
  onBack: () => void;
  onAuthenticated: (user: AuthUser) => void;
}

export default function AuthPage({ initialMode, onBack, onAuthenticated }: Props) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = mode === "login"
        ? await login(email, password)
        : await signup(name, email, password);
      onAuthenticated(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to continue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-ink px-5 py-10 text-cream sm:px-8">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-cream/65 transition hover:text-cream">
          <ArrowLeft size={17} /> Back to Udaan.AI
        </button>

        <div className="mt-8 grid overflow-hidden rounded-[2rem] border border-cream/10 bg-ink-soft shadow-2xl lg:grid-cols-[0.9fr_1.1fr]">
          <section className="relative hidden overflow-hidden p-10 lg:block">
            <div className="absolute -left-24 -top-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
            <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-terracotta/20 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal text-cream"><Compass size={21} /></span>
                <span className="font-display text-2xl font-semibold">Udaan<span className="text-terracotta">.AI</span></span>
              </div>
              <h1 className="mt-16 max-w-md font-display text-4xl font-semibold leading-tight">One profile. Better scheme discovery.</h1>
              <p className="mt-5 max-w-md text-sm leading-7 text-cream/65">Create your account, answer the matching questions once, track profile completion, and return anytime to review your best-fit government schemes.</p>
              <div className="mt-10 space-y-3 text-sm text-cream/75">
                <p>✓ Secure account access</p>
                <p>✓ Saved matching profile</p>
                <p>✓ Personalised scheme recommendations</p>
              </div>
            </div>
          </section>

          <section className="bg-cream p-7 text-ink sm:p-10 lg:p-14">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">{mode === "login" ? "Welcome back" : "Create your account"}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold">{mode === "login" ? "Login to continue" : "Start your Udaan.AI journey"}</h2>
            <p className="mt-2 text-sm text-ink/55">{mode === "login" ? "Your saved profile and matches are waiting for you." : "It takes less than a minute to create your account."}</p>

            <div className="mt-7 flex rounded-full bg-ink/5 p-1">
              <button onClick={() => { setMode("login"); setError(""); }} className={`flex-1 rounded-full px-4 py-2.5 text-sm font-bold transition ${mode === "login" ? "bg-white shadow-sm" : "text-ink/50"}`}>Login</button>
              <button onClick={() => { setMode("signup"); setError(""); }} className={`flex-1 rounded-full px-4 py-2.5 text-sm font-bold transition ${mode === "signup" ? "bg-white shadow-sm" : "text-ink/50"}`}>Sign Up</button>
            </div>

            <form onSubmit={submit} className="mt-7 space-y-4">
              {mode === "signup" && (
                <label className="block">
                  <span className="text-xs font-bold uppercase tracking-wide text-ink/45">Full name</span>
                  <div className="mt-2 flex items-center gap-3 rounded-xl border-2 border-ink/10 bg-white px-4 focus-within:border-teal">
                    <UserRound size={18} className="text-ink/35" />
                    <input required minLength={2} value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-transparent py-3.5 text-sm outline-none" placeholder="Your name" />
                  </div>
                </label>
              )}

              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wide text-ink/45">Email address</span>
                <div className="mt-2 flex items-center gap-3 rounded-xl border-2 border-ink/10 bg-white px-4 focus-within:border-teal">
                  <Mail size={18} className="text-ink/35" />
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-transparent py-3.5 text-sm outline-none" placeholder="you@example.com" />
                </div>
              </label>

              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wide text-ink/45">Password</span>
                <div className="mt-2 flex items-center gap-3 rounded-xl border-2 border-ink/10 bg-white px-4 focus-within:border-teal">
                  <LockKeyhole size={18} className="text-ink/35" />
                  <input required minLength={8} type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-transparent py-3.5 text-sm outline-none" placeholder="Minimum 8 characters" />
                  <button type="button" onClick={() => setShowPassword((v) => !v)} className="text-ink/35 hover:text-ink">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                </div>
              </label>

              {error && <p className="rounded-xl border border-terracotta/20 bg-terracotta/10 px-4 py-3 text-sm font-semibold text-terracotta">{error}</p>}

              <button disabled={loading} className="w-full rounded-full bg-terracotta px-6 py-3.5 text-sm font-bold text-cream shadow-[0_4px_0_0_rgba(0,0,0,0.15)] transition enabled:hover:-translate-y-0.5 disabled:opacity-60">
                {loading ? "Please wait..." : mode === "login" ? "Login" : "Create Account"}
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
