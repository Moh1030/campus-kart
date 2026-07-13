import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import AuthCard from "../components/auth/AuthCard";
import AuthHeader from "../components/auth/AuthHeader";
import LoginForm from "../components/auth/LoginForm";
import Divider from "../components/auth/Divider";
import GoogleButton from "../components/auth/GoogleButton";
import PhoneButton from "../components/auth/PhoneButton";

import useAuth from "../hooks/useAuth";
import getFirebaseError from "../utils/firebaseErrors";

export default function Login() {
  const navigate = useNavigate();

  const { login, googleLogin } = useAuth();

  const [loading, setLoading] = useState(false);

  const handleLogin = async (data) => {
    try {
      setLoading(true);

      await login(data.email, data.password);

      toast.success("Welcome back!");

      navigate("/", { replace: true });
    } catch (error) {
      toast.error(getFirebaseError(error.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      await googleLogin();

      toast.success("Logged in successfully!");

      navigate("/", { replace: true });
    } catch (error) {
      toast.error(getFirebaseError(error.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <AuthCard>
        <AuthHeader
          title="Welcome Back"
          subtitle="Login to your CampusKart account"
        />

        <LoginForm onSubmit={handleLogin} loading={loading} />

        <Divider />

        <GoogleButton onClick={handleGoogleLogin} loading={loading} />

        <PhoneButton />
      </AuthCard>
    </div>
  );
}
