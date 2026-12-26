"use client";

import { useState } from "react";
import Link from "next/link";
import RoughBox from "@/components/RoughBox";

type Field = { name: string; label: string; type?: string; placeholder?: string; optional?: boolean; area?: boolean; options?: string[] };

const forms: Record<string, { label: string; fields: Field[] }> = {
  project: {
    label: "Project",
    fields: [
      { name: "title", label: "Title" },
      { name: "category", label: "Category", options: ["Machine Learning", "Deep Learning", "NLP & GenAI", "Other"] },
      { name: "description", label: "Description", area: true },
      { name: "tags", label: "Tags (comma separated)", placeholder: "Python, FastAPI, AWS" },
      { name: "repoUrl", label: "Repository URL", type: "url", optional: true },
      { name: "liveUrl", label: "Live URL", type: "url", optional: true },
      { name: "impact", label: "Results (comma separated, only ones you can back up)", optional: true },
      { name: "icon", label: "Sketch", options: ["Code2", "LineChart", "Network", "BrainCircuit", "Activity"] },
    ],
  },
  journey: {
    label: "Experience",
    fields: [
      { name: "role", label: "Role" },
      { name: "company", label: "Company" },
      { name: "location", label: "Location" },
      { name: "duration", label: "Duration", placeholder: "Jan 2024 - Present" },
      { name: "description", label: "Bullet points (comma separated)", area: true },
    ],
  },
  education: {
    label: "Education",
    fields: [
      { name: "degree", label: "Degree or certification" },
      { name: "institution", label: "Institution" },
      { name: "duration", label: "Years", optional: true },
      { name: "details", label: "Details", area: true },
    ],
  },
  insight: {
    label: "Article",
    fields: [
      { name: "title", label: "Title" },
      { name: "date", label: "Publish date", placeholder: "Oct 2025" },
      { name: "tag", label: "Topic" },
      { name: "url", label: "Article URL", type: "url" },
    ],
  },
};

const button = "inline-block whitespace-nowrap px-6 py-3 font-bold text-paper";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [activeTab, setActiveTab] = useState("project");
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'loading' | null, message: string }>({ type: null, message: "" });

  // The passcode is verified by the server, on login and again on every save
  const authHeaders = () => ({ 'x-admin-passcode': encodeURIComponent(passcode) });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin', { headers: authHeaders() });
      if (res.ok) {
        setStatus({ type: null, message: "" });
        setIsAuthenticated(true);
        return;
      }
      setStatus({ type: 'error', message: "Invalid passcode" });
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', message: "Could not connect to API" });
    }
    setTimeout(() => setStatus({ type: null, message: "" }), 3000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: "Saving to database..." });
    
    const formData = new FormData(e.currentTarget);
    const data: Record<string, string | string[]> = {};
    
    formData.forEach((value, key) => {
      if (key === 'tags' || key === 'impact' || (key === 'description' && activeTab === 'journey')) {
        data[key] = value.toString().split(',').map(s => s.trim()).filter(s => s);
      } else {
        data[key] = value.toString();
      }
    });

    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ type: activeTab, data })
      });
      
      if (res.ok) {
        setStatus({ type: 'success', message: "Added to the site." });
        (e.target as HTMLFormElement).reset();
      } else {
        const err = await res.json();
        setStatus({ type: 'error', message: err.error || "Failed to add" });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', message: "Could not connect to API" });
    }
    
    setTimeout(() => setStatus({ type: null, message: "" }), 4000);
  };

  if (!isAuthenticated) {
    return (
      <main className="mx-auto max-w-sm px-6 py-24">
        <h1 className="text-3xl font-bold">Admin</h1>
        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <label className="block">
            Passcode
            <input type="password" value={passcode} onChange={(e) => setPasscode(e.target.value)} className="field mt-1" autoFocus />
          </label>
          <button type="submit">
            <RoughBox fill="var(--color-ink)" className={button}>Unlock</RoughBox>
          </button>
          {status.type === 'error' && <p role="alert" className="text-danger">{status.message}</p>}
        </form>
        <Link href="/" className="mt-10 inline-block text-sm text-accent hover:underline">Back to the site</Link>
      </main>
    );
  }

  const form = forms[activeTab];

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Add content</h1>
        <button onClick={() => { setIsAuthenticated(false); setPasscode(""); }} className="text-accent hover:underline">Lock</button>
      </div>

      <div className="mt-6 flex flex-wrap gap-6">
        {Object.entries(forms).map(([id, { label }]) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            aria-pressed={activeTab === id}
            className={`border-b-2 pb-1 ${activeTab === id ? "border-accent font-bold" : "border-transparent text-muted hover:text-ink"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <form key={activeTab} onSubmit={handleSubmit} className="mt-8 space-y-5">
        {form.fields.map(({ name, label, options, area, optional, type = "text", placeholder }) => (
          <label key={name} className="block">
            {label}
            {options ? (
              <select name={name} className="field mt-1">
                {options.map(option => <option key={option}>{option}</option>)}
              </select>
            ) : area ? (
              <textarea name={name} required={!optional} rows={4} placeholder={placeholder} className="field mt-1 resize-none" />
            ) : (
              <input name={name} type={type} required={!optional} placeholder={placeholder} className="field mt-1" />
            )}
          </label>
        ))}

        <button type="submit" disabled={status.type === 'loading'}>
          <RoughBox fill="var(--color-ink)" className={button}>
            {status.type === 'loading' ? "Saving..." : "Save"}
          </RoughBox>
        </button>

        {status.type && status.type !== 'loading' && (
          <p role="status" className={status.type === 'success' ? "text-accent" : "text-danger"}>{status.message}</p>
        )}
      </form>
    </main>
  );
}
