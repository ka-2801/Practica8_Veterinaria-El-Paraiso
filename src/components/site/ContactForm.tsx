import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { contactSchema, motivos } from "@/lib/contact-schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Errors = Partial<Record<string, string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const parsed = contactSchema.safeParse(Object.fromEntries(data));
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (!errs[key]) errs[key] = issue.message;
      }
      setErrors(errs);
      setStatus("idle");
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/xeagwaoz", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div role="status" className="flex flex-col items-center gap-4 rounded-3xl bg-card p-10 text-center shadow-soft">
        <CheckCircle2 className="size-14 text-secondary" />
        <h3 className="font-display text-2xl font-semibold">¡Gracias! Recibimos tu solicitud, te contactaremos pronto</h3>
        <Button variant="outline" onClick={() => setStatus("idle")}>Enviar otra solicitud</Button>
      </div>
    );
  }

  const field = (name: string) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const err = (name: string) =>
    errors[name] ? (
      <p id={`${name}-error`} className="text-sm text-destructive">{errors[name]}</p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 rounded-3xl bg-card p-6 shadow-soft sm:grid-cols-2 sm:p-8">
      <div className="grid gap-2">
        <Label htmlFor="nombre">Nombre</Label>
        <Input {...field("nombre")} autoComplete="name" maxLength={100} />
        {err("nombre")}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="correo">Correo</Label>
        <Input {...field("correo")} type="email" autoComplete="email" maxLength={255} />
        {err("correo")}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="telefono">Teléfono</Label>
        <Input {...field("telefono")} type="tel" autoComplete="tel" maxLength={20} />
        {err("telefono")}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="mascota">Nombre de la mascota</Label>
        <Input {...field("mascota")} maxLength={60} />
        {err("mascota")}
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="motivo">Motivo</Label>
        <select
          {...field("motivo")}
          defaultValue=""
          className="h-10 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="" disabled>Selecciona un motivo</option>
          {motivos.map((m) => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </select>
        {err("motivo")}
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="mensaje">Mensaje</Label>
        <Textarea {...field("mensaje")} rows={4} maxLength={1000} />
        {err("mensaje")}
      </div>
      {status === "error" && (
        <p className="text-sm text-destructive sm:col-span-2">No pudimos enviar tu solicitud. Intenta de nuevo o llámanos.</p>
      )}
      <Button type="submit" size="lg" disabled={status === "sending"} className="rounded-full sm:col-span-2">
        {status === "sending" && <Loader2 className="animate-spin" />}
        Enviar solicitud
      </Button>
    </form>
  );
}
