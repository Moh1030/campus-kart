import { z } from "zod";

/* ---------------- LOGIN ---------------- */

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),

  password: z.string().min(6, "Password must be at least 6 characters"),
});

/* ---------------- SIGNUP ---------------- */

export const signupSchema = z
  .object({
    name: z.string().min(3, "Name must be at least 3 characters"),

    email: z.string().email("Enter a valid email"),

    password: z.string().min(6, "Password must be at least 6 characters"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

/* ---------------- CREATE LISTING ---------------- */

export const listingSchema = z.object({
  title: z
    .string()
    .min(5, "Title must be at least 5 characters")
    .max(80, "Maximum 80 characters"),

  description: z
    .string()
    .min(20, "Description should be at least 20 characters")
    .max(1000, "Maximum 1000 characters"),

  price: z.coerce.number().min(1, "Price is required"),

  category: z.string().min(1, "Please select a category"),

  type: z.enum(["sell", "rent"]),

  condition: z.enum(["new", "like new", "used"]),

  hostelBlock: z.string().min(2, "Enter hostel block or location"),

  images: z
    .array(z.any())
    .min(1, "Upload at least one image")
    .max(4, "Maximum 4 images"),
});
