"use client";
import { useState } from "react";

type FormState = {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormState) {
  if (form.name.trim().length < 2) return "Veuillez indiquer votre nom complet.";
  if (form.phone.trim().length < 6) return "Veuillez indiquer un numéro de téléphone valide.";
  if (!EMAIL_RE.test(form.email.trim())) return "Veuillez indiquer une adresse email valide.";
  if (form.message.trim().length < 10) return "Veuillez préciser votre message (10 caractères minimum).";
  return null;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const update = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    const validationError = validate(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const data = (await res.json().catch(() => null)) as { error?: string } | null;

      if (!res.ok) {
        setError(data?.error || "L'envoi a échoué. Veuillez réessayer.");
        return;
      }

      setSent(true);
      setForm(INITIAL);
    } catch {
      setError("Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-50 border-2 border-slate-200 flex items-center justify-center mb-5">
          <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h4 className="text-xl font-bold text-slate-800 mb-2">Message envoyé !</h4>
        <p className="text-slate-500 text-sm max-w-xs">Merci pour votre message. Nous vous contacterons dans les 48h ouvrées.</p>
        <button
          onClick={() => {
            setSent(false);
            setError("");
          }}
          className="mt-6 text-sm text-blue-600 hover:text-blue-700 font-medium underline underline-offset-2"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cf-name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
            Nom complet <span className="text-blue-500">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            required
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
            disabled={loading}
            placeholder="Votre nom"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition disabled:opacity-60"
          />
        </div>
        <div>
          <label htmlFor="cf-tel" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
            Téléphone <span className="text-blue-500">*</span>
          </label>
          <input
            id="cf-tel"
            name="phone"
            required
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={update("phone")}
            disabled={loading}
            placeholder="06 XX XX XX XX"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition disabled:opacity-60"
          />
        </div>
      </div>

      <div>
        <label htmlFor="cf-email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
          Email <span className="text-blue-500">*</span>
        </label>
        <input
          id="cf-email"
          name="email"
          required
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={update("email")}
          disabled={loading}
          placeholder="votre@email.com"
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition disabled:opacity-60"
        />
      </div>

      <div>
        <label htmlFor="cf-objet" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
          Objet
        </label>
        <select
          id="cf-objet"
          name="subject"
          value={form.subject}
          onChange={update("subject")}
          disabled={loading}
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition bg-white disabled:opacity-60"
        >
          <option value="">Sélectionnez un objet</option>
          <option>Demande de devis</option>
          <option>Informations sur les services</option>
          <option>Gestion de ma copropriété</option>
          <option>Autre</option>
        </select>
      </div>

      <div>
        <label htmlFor="cf-message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
          Message <span className="text-blue-500">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={update("message")}
          disabled={loading}
          placeholder="Décrivez votre besoin ou votre question..."
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition resize-none disabled:opacity-60"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className="w-full bg-slate-700 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
            Envoi en cours...
          </>
        ) : (
          <>
            Envoyer le message
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
