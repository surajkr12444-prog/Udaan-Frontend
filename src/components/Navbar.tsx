import { Compass, ArrowLeft, CircleUserRound, LogOut } from "lucide-react";

interface NavbarProps {
  onHome: () => void;
  onStart: () => void;
  mode: "public" | "app";
  isAuthenticated: boolean;
  completion?: number;
  onLogin: () => void;
  onSignup: () => void;
  onProfile: () => void;
  onLogout: () => void;
}

export default function Navbar({ onHome, onStart, mode, isAuthenticated, completion = 0, onLogin, onSignup, onProfile, onLogout }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3 sm:gap-5">
          <button onClick={onHome} className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal text-cream shadow-sm transition-transform group-hover:-rotate-6"><Compass size={18} strokeWidth={2.4} /></span>
            <span className="font-display text-xl font-semibold tracking-tight text-ink">Udaan<span className="text-terracotta">.AI</span></span>
          </button>

          {!isAuthenticated && (
            <div className="flex items-center gap-1.5 border-l border-ink/10 pl-3 sm:gap-2 sm:pl-5">
              <button onClick={onLogin} className="rounded-full px-3 py-2 text-xs font-bold text-ink/65 transition hover:bg-white hover:text-ink sm:text-sm">Login</button>
              <button onClick={onSignup} className="rounded-full bg-teal px-3.5 py-2 text-xs font-bold text-cream transition hover:bg-teal-dark sm:text-sm">Sign Up</button>
            </div>
          )}
        </div>

        <nav className="hidden items-center gap-8 text-sm font-medium text-ink/70 lg:flex">
          {mode === "public" && <><a href="#how-it-works" className="transition hover:text-ink">How it works</a><a href="#schemes" className="transition hover:text-ink">Schemes</a><a href="#stories" className="transition hover:text-ink">Stories</a></>}
        </nav>

        {isAuthenticated && (
          <div className="flex items-center gap-2">
            {mode === "app" && <button onClick={onHome} className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-ink/60 transition hover:text-ink sm:flex"><ArrowLeft size={16} /> Home</button>}
            <button onClick={onStart} className="hidden rounded-full bg-terracotta px-4 py-2.5 text-sm font-bold text-cream shadow-[0_3px_0_0_rgba(0,0,0,0.14)] sm:block">{mode === "public" ? "Start My Match" : "Restart Match"}</button>
            <button onClick={onProfile} title="Profile" className="relative flex h-10 w-10 items-center justify-center rounded-full bg-ink text-cream transition hover:-translate-y-0.5">
              <CircleUserRound size={21} />
              <span className="absolute -bottom-1 -right-1 rounded-full border-2 border-cream bg-gold px-1 text-[9px] font-extrabold leading-4 text-ink">{completion}%</span>
            </button>
            <button onClick={onLogout} title="Logout" className="hidden h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink/45 hover:bg-white hover:text-ink md:flex"><LogOut size={17} /></button>
          </div>
        )}
      </div>
    </header>
  );
}
