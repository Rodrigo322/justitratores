"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

type ContactFormState = {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

const initialState: ContactFormState = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { message: string };

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.message || "Não foi possível enviar agora. Tente novamente.");
        return;
      }

      setStatus("success");
      setFeedback("Mensagem enviada com sucesso. Nossa equipe retornará em breve.");
      setForm(initialState);
    } catch {
      setStatus("error");
      setFeedback("Falha de conexão no envio. Tente novamente em instantes.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Nome"
          value={form.name}
          onChange={(value) => setForm((prev) => ({ ...prev, name: value }))}
          placeholder="Seu nome completo"
          required
        />
        <Field
          label="Telefone"
          value={form.phone}
          onChange={(value) => setForm((prev) => ({ ...prev, phone: value }))}
          placeholder="(00) 00000-0000"
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="E-mail"
          type="email"
          value={form.email}
          onChange={(value) => setForm((prev) => ({ ...prev, email: value }))}
          placeholder="voce@empresa.com"
          required
        />
        <Field
          label="Assunto"
          value={form.subject}
          onChange={(value) => setForm((prev) => ({ ...prev, subject: value }))}
          placeholder="Solicitação de orçamento"
          required
        />
      </div>

      <label className="grid gap-2 text-sm font-medium text-white/85">
        Mensagem
        <textarea
          required
          value={form.message}
          onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
          rows={6}
          className="rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--accent)]"
          placeholder="Conte com detalhes sua necessidade para recebermos o briefing corretamente."
        />
      </label>

      <label className="hidden" aria-hidden>
        Website
        <input
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => setForm((prev) => ({ ...prev, website: event.target.value }))}
          name="website"
          type="text"
        />
      </label>

      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Enviando..." : "Enviar mensagem"}
        </Button>
        {feedback ? (
          <p className={status === "success" ? "text-sm text-emerald-300" : "text-sm text-red-300"}>{feedback}</p>
        ) : null}
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  type?: string;
};

function Field({ label, value, onChange, placeholder, required, type = "text" }: FieldProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-white/85">
      {label}
      <input
        type={type}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--accent)]"
      />
    </label>
  );
}

