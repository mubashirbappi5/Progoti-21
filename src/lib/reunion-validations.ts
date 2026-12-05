import { z } from "zod";

export const TSHIRT_SIZES = ["S", "M", "L", "XL", "XXL", "3XL"] as const;
export const PAYMENT_PROVIDERS = ["bKash", "Nagad", "Rocket"] as const;
export const REUNION_FEE = 500;

export const BD_PHONE_REGEX = /^(?:\+?88)?01[3-9]\d{8}$/;

export function normalizeBdPhone(phone: string): string {
  const cleaned = phone.replace(/[\s\-\(\)]/g, "");
  if (cleaned.startsWith("+88")) return cleaned.slice(3);
  if (cleaned.startsWith("88")) return cleaned.slice(2);
  return cleaned;
}

export const reunionRegistrationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(120, "Full name is too long"),
  email: z.string().trim().email("Please enter a valid email address"),
  mobileNumber: z
    .string()
    .trim()
    .transform((v) => normalizeBdPhone(v))
    .refine((v) => BD_PHONE_REGEX.test(v), {
      message: "Enter a valid Bangladesh mobile number (e.g., 017XXXXXXXX)",
    }),
  tshirtSize: z.enum(TSHIRT_SIZES, {
    errorMap: () => ({ message: "Please select a valid T-shirt size" }),
  }),
  photoDataUrl: z
    .string()
    .trim()
    .refine((v) => v.startsWith("data:image/"), {
      message: "Please upload a valid photo",
    })
    .refine((v) => v.length <= 750000, {
      message: "Photo size is too large. Please use a smaller image",
    }),
  paymentProvider: z.enum(PAYMENT_PROVIDERS, {
    errorMap: () => ({ message: "Please select a payment provider" }),
  }),
  senderNumber: z
    .string()
    .trim()
    .transform((v) => normalizeBdPhone(v))
    .refine((v) => BD_PHONE_REGEX.test(v), {
      message: "Enter a valid sender mobile number (e.g., 017XXXXXXXX)",
    }),
  transactionId: z
    .string()
    .trim()
    .min(5, "Transaction ID must be at least 5 characters")
    .max(80, "Transaction ID is too long"),
});

export type ReunionRegistrationInput = z.infer<typeof reunionRegistrationSchema>;
