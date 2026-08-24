import { ArrowLeft, BriefcaseBusiness, CircleUserRound, LogOut, MapPin, Rocket, Users, Wallet } from "lucide-react";
import { AuthUser, StoredProfile } from "../lib/api";
import { CATEGORY_LABELS, LOCATION_LABELS, SECTOR_LABELS, STAGE_LABELS } from "../data/schemes";

interface Props {
  user: AuthUser;
  profile: StoredProfile;
  onBack: () => void;
  onContinue: () => void;
  onLogout: () => void;
}

export default function ProfilePage({ user, profile, onBack, onContinue, onLogout }: Props) {
  const completion = profile.completion || 0;
  const categories = (profile.categories || []).map((c) => CATEGORY_LABELS[c as keyof typeof CATEGORY_LABELS] || c).join(", ");
  const rows = [
    [Users, "Applicant category", categories || "Not answered"],
    [Rocket, "Business stage", profile.stage ? STAGE_LABELS[profile.stage as keyof typeof STAGE_LABELS] : "Not answered"],
    [BriefcaseBusiness, "Sector", profile.sector ? SECTOR_LABELS[profile.sector as keyof typeof SECTOR_LABELS] : "Not answered"],
    [MapPin, "Location", profile.location ? LOCATION_LABELS[profile.location as keyof typeof LOCATION_LABELS] : "Not answered"],
    [Wallet, "Funding need", profile.fundingMin != null && profile.fundingMax != null ? `₹${profile.fundingMin}L – ₹${profile.fundingMax}L` : "Not answered"],
  ] as const;

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
      <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-ink/55 hover:text-ink"><ArrowLeft size={17} /> Back</button>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="rounded-3xl bg-ink p-7 text-cream">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-ink"><CircleUserRound size={34} /></div>
            <div>
              <h1 className="font-display text-2xl font-semibold">{user.name}</h1>
              <p className="text-sm text-cream/55">{user.email}</p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-cream/5 p-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-cream/45">Match profile</p>
                <p className="mt-1 font-display text-4xl font-semibold text-gold-soft">{completion}%</p>
              </div>
              <span className="text-xs font-semibold text-cream/55">complete</span>
            </div>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-cream/10">
              <div className="h-full rounded-full bg-gradient-to-r from-teal-light to-gold transition-all" style={{ width: `${completion}%` }} />
            </div>
            <p className="mt-4 text-sm leading-6 text-cream/60">Your completion is calculated from the five questions asked in Start My Match.</p>
          </div>

          <button onClick={onContinue} className="mt-5 w-full rounded-full bg-gold px-5 py-3 text-sm font-bold text-ink">{completion === 100 ? "Update My Match Profile" : "Complete My Profile"}</button>
          <button onClick={onLogout} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-cream/15 px-5 py-3 text-sm font-semibold text-cream/70 hover:bg-cream/5"><LogOut size={16} /> Logout</button>
        </section>

        <section className="rounded-3xl border border-ink/10 bg-white p-7 shadow-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-terracotta">Your saved answers</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">Profile details</h2>
          <div className="mt-7 divide-y divide-ink/8">
            {rows.map(([Icon, label, value]) => (
              <div key={label} className="flex gap-4 py-4 first:pt-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal-dark"><Icon size={19} /></span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-ink/35">{label}</p>
                  <p className="mt-1 text-sm font-semibold text-ink/80">{value}</p>
                </div>
              </div>
            ))}
          </div>
          {profile.businessName && <div className="mt-5 rounded-2xl bg-cream-soft p-4 text-sm"><span className="font-bold">Business:</span> {profile.businessName}</div>}
        </section>
      </div>
    </div>
  );
}
