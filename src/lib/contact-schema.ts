import { z } from "zod";

export const motivos = [
  { value: "consulta", label: "Consulta" },
  { value: "vacunas", label: "Vacunas" },
  { value: "estetica", label: "Estética" },
  { value: "otro", label: "Otro" },
] as const;

export const contactSchema = z.object({
  nombre: z.string().trim().min(1, "Escribe tu nombre").max(100, "Máximo 100 caracteres"),
  correo: z.string().trim().email("Correo no válido").max(255, "Máximo 255 caracteres"),
  telefono: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Teléfono no válido (7 a 20 dígitos)"),
  mascota: z.string().trim().min(1, "Escribe el nombre de tu mascota").max(60, "Máximo 60 caracteres"),
  motivo: z.enum(["consulta", "vacunas", "estetica", "otro"], { message: "Elige un motivo" }),
  mensaje: z.string().trim().min(1, "Cuéntanos un poco más").max(1000, "Máximo 1000 caracteres"),
});

export type ContactInput = z.infer<typeof contactSchema>;
