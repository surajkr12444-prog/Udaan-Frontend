import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsStrip from "./components/StatsStrip";
import HowItWorks from "./components/HowItWorks";
import SchemeShowcase from "./components/SchemeShowcase";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";
import Wizard from "./components/Wizard";
import Results from "./components/Results";
import AuthPage from "./components/AuthPage";
import ProfilePage from "./components/ProfilePage";
import { UserProfile } from "./lib/matching";
import { AuthUser, getProfile, logout, me, saveProfile, StoredProfile } from "./lib/api";

type View = "home" | "login" | "signup" | "wizard" | "results" | "profile";

const emptyProfile: StoredProfile = { completion: 0 };

function App() {
  const [view, setView] = useState<View>("home");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [storedProfile, setStoredProfile] = useState<StoredProfile>(emptyProfile);
  const [matchProfile, setMatchProfile] = useState<UserProfile | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  const loadProfile = async () => {
    try {
      const p = await getProfile();
      setStoredProfile(p);
      return p;
    } catch {
      setStoredProfile(emptyProfile);
      return emptyProfile;
    }
  };

  useEffect(() => {
    const restore = async () => {
      if (!localStorage.getItem("udaan_token")) {
        setCheckingSession(false);
        return;
      }
      try {
        const current = await me();
        setUser(current);
        await loadProfile();
      } catch {
        logout();
      } finally {
        setCheckingSession(false);
      }
    };
    restore();
  }, []);

  const goHome = () => {
    setView("home");
    setMatchProfile(null);
  };

  const startMatching = () => {
    if (!user) {
      setView("login");
      return;
    }
    setView("wizard");
  };

  const handleAuthenticated = async (authUser: AuthUser) => {
    setUser(authUser);
    await loadProfile();
    setView("home");
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    setStoredProfile(emptyProfile);
    setMatchProfile(null);
    setView("home");
  };

  const saveDraft = async (draft: Partial<UserProfile>) => {
    try {
      const saved = await saveProfile({
        categories: draft.categories,
        stage: draft.stage,
        sector: draft.sector,
        location: draft.location,
        fundingMin: draft.fundingMin,
        fundingMax: draft.fundingMax,
        businessName: draft.businessName,
      });
      setStoredProfile(saved);
    } catch (error) {
      console.error("Profile autosave failed", error);
    }
  };

  if (checkingSession) {
    return <div className="flex min-h-screen items-center justify-center bg-cream font-display text-2xl font-semibold text-ink">Udaan.AI</div>;
  }

  if (view === "login" || view === "signup") {
    return <AuthPage initialMode={view} onBack={goHome} onAuthenticated={handleAuthenticated} />;
  }

  return (
    <div className="min-h-screen bg-cream">
      <Navbar
        onHome={goHome}
        onStart={startMatching}
        mode={view === "home" ? "public" : "app"}
        isAuthenticated={!!user}
        completion={storedProfile.completion}
        onLogin={() => setView("login")}
        onSignup={() => setView("signup")}
        onProfile={() => user && setView("profile")}
        onLogout={handleLogout}
      />

      {view === "home" && <><Hero onStart={startMatching} /><StatsStrip /><HowItWorks /><SchemeShowcase onStart={startMatching} /><Testimonials /><Footer /></>}

      {view === "wizard" && user && (
        <Wizard
          initialProfile={storedProfile}
          onProgress={saveDraft}
          onComplete={async (p) => {
            setMatchProfile(p);
            await saveDraft(p);
            setView("results");
          }}
        />
      )}

      {view === "results" && matchProfile && <Results profile={matchProfile} onRestart={startMatching} />}

      {view === "profile" && user && (
        <ProfilePage user={user} profile={storedProfile} onBack={goHome} onContinue={startMatching} onLogout={handleLogout} />
      )}

      {view !== "profile" && <ChatWidget />}
    </div>
  );
}

export default App;
