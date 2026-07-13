import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

import AuthCard from "../components/auth/AuthCard";
import AuthHeader from "../components/auth/AuthHeader";
import SignupForm from "../components/auth/SignupForm";
import Divider from "../components/auth/Divider";
import GoogleButton from "../components/auth/GoogleButton";
import PhoneButton from "../components/auth/PhoneButton";

import useAuth from "../hooks/useAuth";
import getFirebaseError from "../utils/firebaseErrors";

export default function Signup() {
  const navigate = useNavigate();

  const { signup, googleLogin } = useAuth();

  const [loading, setLoading] = useState(false);

  const handleSignup = async (data) => {
    try {
      setLoading(true);

      await signup(data.name, data.email, data.password);

      toast.success("Account created successfully!");

      navigate("/", {
        replace: true,
      });
    } catch (error) {
      toast.error(getFirebaseError(error.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      setLoading(true);

      await googleLogin();

      toast.success("Welcome to CampusKart!");

      navigate("/", {
        replace: true,
      });
    } catch (error) {
      toast.error(getFirebaseError(error.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <AuthCard>
        <AuthHeader title="Create Account" subtitle="Join CampusKart today" />

        <SignupForm onSubmit={handleSignup} loading={loading} />

        <Divider />

        <GoogleButton onClick={handleGoogleSignup} loading={loading} />

        <PhoneButton />

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-orange-500 hover:text-orange-600"
          >
            Login
          </Link>
        </p>
      </AuthCard>
    </div>
  );
}
