"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Send } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/site-config";
import { ROOF_TYPES } from "@/lib/data/misc";

const initialState = {
  name: "",
  phone: "",
  city: "",
  monthlyBill: "",
  roofType: "",
  requirement: "",
};

export function QuoteForm() {
  const [form, setForm] = useState(initialState);

  function update<K extends keyof typeof initialState>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const roofLabel =
      ROOF_TYPES.find((r) => r.value === form.roofType)?.label || form.roofType || "Not specified";

    const message = [
      `Hello Nachwal Solar Agency,`,
      ``,
      `I would like a quotation.`,
      ``,
      `Name: ${form.name || "-"}`,
      `Phone: ${form.phone || "-"}`,
      `City: ${form.city || "-"}`,
      `Monthly Bill: ${form.monthlyBill ? `Rs. ${form.monthlyBill}` : "-"}`,
      `Roof Type: ${roofLabel}`,
      `Requirement: ${form.requirement || "-"}`,
      ``,
      `Please contact me.`,
    ].join("\n");

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <Field label="Full Name" required>
        <input
          required
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          placeholder="e.g. Rajesh Thakur"
          className="input-field"
        />
      </Field>
      <Field label="Phone Number" required>
        <input
          required
          type="tel"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          placeholder="e.g. 98050 00000"
          className="input-field"
        />
      </Field>
      <Field label="City / Village" required>
        <input
          required
          value={form.city}
          onChange={(e) => update("city", e.target.value)}
          placeholder="e.g. Joginder Nagar"
          className="input-field"
        />
      </Field>
      <Field label="Monthly Electricity Bill (₹)" required>
        <input
          required
          type="number"
          min={0}
          value={form.monthlyBill}
          onChange={(e) => update("monthlyBill", e.target.value)}
          placeholder="e.g. 2500"
          className="input-field"
        />
      </Field>
      <Field label="Roof Type" required>
        <select
          required
          value={form.roofType}
          onChange={(e) => update("roofType", e.target.value)}
          className="input-field"
        >
          <option value="" disabled>
            Select roof type
          </option>
          {ROOF_TYPES.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Requirement">
        <input
          value={form.requirement}
          onChange={(e) => update("requirement", e.target.value)}
          placeholder="e.g. 3kW residential system"
          className="input-field"
        />
      </Field>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <Send className="h-4 w-4" />
          Send via WhatsApp
        </button>
        <p className="mt-3 text-xs text-slate-muted dark:text-paper/55">
          Submitting opens WhatsApp with your details pre-filled — no data is stored on our servers.
        </p>
      </div>

      <style jsx global>{`
        .input-field {
          width: 100%;
          border-radius: 1rem;
          border: 1px solid rgba(15, 81, 50, 0.15);
          background: white;
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          color: #0b1210;
          transition: border-color 0.2s ease;
        }
        .input-field:focus {
          outline: none;
          border-color: #16a34a;
        }
        html.dark .input-field {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.15);
          color: #fbfbf6;
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium text-ink-900 dark:text-paper">
        {label}
        {required && <span className="text-leaf"> *</span>}
      </span>
      {children}
    </label>
  );
}
