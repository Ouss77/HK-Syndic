"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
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
          onClick={() => setSent(false)}
          className="mt-6 text-sm text-blue-600 hover:text-blue-700 font-medium underline underline-offset-2"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cf-name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
            Nom complet <span className="text-blue-500">*</span>
          </label>
          <input
            id="cf-name"
            required
            type="text"
            placeholder="Votre nom"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
          />
        </div>
        <div>
          <label htmlFor="cf-tel" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
            Téléphone <span className="text-blue-500">*</span>
          </label>
          <input
            id="cf-tel"
            required
            type="tel"
            placeholder="06 XX XX XX XX"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
          />
        </div>
      </div>

      <div>
        <label htmlFor="cf-email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
          Email <span className="text-blue-500">*</span>
        </label>
        <input
          id="cf-email"
          required
          type="email"
          placeholder="votre@email.com"
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
        />
      </div>

      <div>
        <label htmlFor="cf-objet" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
          Objet
        </label>
        <select id="cf-objet" className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition bg-white">
          <option value="">Sélectionnez un objet</option>
          <option>Demande de devis</option>
          <option>Informations sur les services</option>
          <option>Gestion de ma copropriété</option>
          <option>Autre</option>
        </select>
      </div>

      <div>
        <label htmlFor="cf-message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
          Message
        </label>
        <textarea
          id="cf-message"
          rows={5}
          placeholder="Décrivez votre besoin ou votre question..."
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-slate-700 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition shadow-sm flex items-center justify-center gap-2"
      >
        Envoyer le message
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      </button>
    </form>
  );
}

