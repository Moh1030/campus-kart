import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "../ui/Button";
import Input from "../ui/Input";
import PasswordInput from "./PasswordInput";

import { loginSchema } from "../../utils/validators";

export default function LoginForm({ onSubmit, loading = false }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        register={register}
        name="email"
        error={errors.email}
      />

      <PasswordInput
        register={register}
        name="password"
        error={errors.password}
      />

      <div className="flex justify-end">
        <button
          type="button"
          className="text-sm text-orange-500 hover:underline"
        >
          Forgot Password?
        </button>
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Signing In..." : "Login"}
      </Button>
    </form>
  );
}
