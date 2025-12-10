import { z } from "zod";

export const signupSchema = z.object({
  fullName: z.string().min(3, "Full name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone number is required"),
  password: z.string().min(6, "Minimum 6 characters"),
  role: z.string().min(1, "Please select a role"),
  bio: z.string().optional(),
});

export type SignupFormValues = z.infer<typeof signupSchema>;
