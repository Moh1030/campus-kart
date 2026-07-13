import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Input from "../ui/Input";
import Button from "../ui/Button";
import PasswordInput from "./PasswordInput";

import { signupSchema } from "../../utils/validators";

export default function SignupForm({ onSubmit, loading = false }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Full Name"
        placeholder="Enter your full name"
        name="name"
        register={register}
        error={errors.name}
      />

      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        name="email"
        register={register}
        error={errors.email}
      />

      <PasswordInput
        label="Password"
        name="password"
        register={register}
        error={errors.password}
      />

      <PasswordInput
        label="Confirm Password"
        name="confirmPassword"
        register={register}
        error={errors.confirmPassword}
      />

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Creating Account..." : "Create Account"}
      </Button>
    </form>
  );
}
