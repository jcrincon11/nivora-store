import { z } from "zod";

const email = z.string().trim().toLowerCase().email("Correo no válido").max(254);

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Escribe tu nombre").max(80),
  email,
  password: z.string().min(8, "La contraseña necesita mínimo 8 caracteres").max(128),
});

export const newsletterSchema = z.object({ email });

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Escribe tu nombre").max(80),
  email,
  message: z.string().trim().min(5, "Escribe tu mensaje").max(4000),
});

export const addressSchema = z.object({
  street: z.string().trim().min(3, "Escribe la dirección").max(160),
  city: z.string().trim().min(2, "Escribe la ciudad").max(80),
  department: z.string().trim().min(2).max(80),
  zipCode: z.string().trim().max(12).optional().default(""),
  country: z.string().trim().max(60).optional().default("Colombia"),
});

export const orderSchema = z.object({
  shippingAddressId: z.string().min(1),
  items: z
    .array(z.object({ variantId: z.string().min(1), quantity: z.number().int().min(1).max(20) }))
    .min(1)
    .max(50),
});

export const firstIssue = (e: z.ZodError) => e.issues[0]?.message ?? "Datos no válidos";
