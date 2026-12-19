import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, MapPin, Mail, ShieldCheck, UserRound, Save } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./ProfilePage.css";

const roleLabels: Record<string, string> = {
  requester: "Requester",
  provider: "Provider",
  volunteer: "Volunteer",
  admin: "Administrator",
};

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [location, setLocation] = useState(user?.location || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    setName(user?.name || "");
    setLocation(user?.location || "");
  }, [user?.name, user?.location]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (name.trim().length < 2 || name.trim().length > 50) {
      setError("Your name must be between 2 and 50 characters.");
      return;
    }
    if (!location.trim() || location.trim().length > 120) {
      setError("Please enter a location (up to 120 characters).");
      return;
    }
    try {
      setLoading(true);
      await updateProfile({ name, location });
      setSuccess("Your profile has been updated.");
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to update your profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const roles = user?.roles?.length ? user.roles : user?.role ? [user.role] : [];

  return (
    <section className="profile-page">
      <header className="profile-page-heading">
        <span className="profile-eyebrow">YOUR ACCOUNT</span>
        <h1>Profile & settings</h1>
        <p>Keep your personal details up to date across your Resourcify workspaces.</p>
      </header>

      <div className="profile-layout">
        <aside className="profile-summary-card">
          <div className="profile-large-avatar">{user?.name?.charAt(0).toUpperCase() || "U"}</div>
          <h2>{user?.name || "Community Member"}</h2>
          <p>{user?.email}</p>
          <span className="profile-active-role">{roleLabels[user?.activeRole || ""] || "Community Member"}</span>
          <div className="profile-summary-divider" />
          <div className="profile-summary-detail"><MapPin size={16} /><span>{user?.location || "Location not added"}</span></div>
          <div className="profile-summary-detail"><ShieldCheck size={16} /><span>{roles.length} workspace{roles.length === 1 ? "" : "s"} linked</span></div>
        </aside>

        <div className="profile-edit-card">
          <div className="profile-card-heading">
            <div className="profile-card-icon"><UserRound size={20} /></div>
            <div><h2>Personal information</h2><p>Update the details shown on your account.</p></div>
          </div>
          <form onSubmit={handleSubmit}>
            <label htmlFor="profile-name">Full name</label>
            <input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" minLength={2} maxLength={50} required />
            <label htmlFor="profile-email">Email address</label>
            <div className="profile-readonly-field"><Mail size={17} /><input id="profile-email" value={user?.email || ""} readOnly aria-describedby="profile-email-note" /></div>
            <small id="profile-email-note" className="profile-field-note">Your email is used to sign in and cannot be changed here.</small>
            <label htmlFor="profile-location">Location</label>
            <div className="profile-readonly-field"><MapPin size={17} /><input id="profile-location" value={location} onChange={(event) => setLocation(event.target.value)} autoComplete="address-level2" maxLength={120} required /></div>

            {error && <p className="profile-feedback error" role="alert">{error}</p>}
            {success && <p className="profile-feedback success" role="status"><CheckCircle2 size={17} />{success}</p>}

            <button type="submit" className="profile-save-button" disabled={loading}>
              <Save size={17} />{loading ? "Saving changes..." : "Save changes"}
            </button>
          </form>
        </div>
      </div>

      <section className="profile-roles-card">
        <div><span className="profile-eyebrow">YOUR ACCESS</span><h2>Linked workspaces</h2><p>These are the roles currently connected to your account.</p></div>
        <div className="profile-role-list">
          {roles.map((role) => <div className={role === user?.activeRole ? "profile-role active" : "profile-role"} key={role}><ShieldCheck size={17} /><span>{roleLabels[role] || role}</span>{role === user?.activeRole && <small>Active</small>}</div>)}
        </div>
      </section>
    </section>
  );
}
