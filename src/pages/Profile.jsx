import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

import useProfile from "../hooks/useProfile";

export default function Profile() {
  const { profile, loading, saveProfile } = useProfile();

  const [form, setForm] = useState({
    displayName: "",
    phoneNumber: "",
    college: "",
    hostelBlock: "",
    department: "",
    year: "",
    bio: "",
  });

  useEffect(() => {
    if (!profile) return;

    setForm({
      displayName: profile.displayName || "",
      phoneNumber: profile.phoneNumber || "",
      college: profile.college || "",
      hostelBlock: profile.hostelBlock || "",
      department: profile.department || "",
      year: profile.year || "",
      bio: profile.bio || "",
    });
  }, [profile]);

  const handleChange = (e) => {
    console.log("FIELD NAME:", e.target.name);
    console.log("FIELD VALUE:", e.target.value);

    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await saveProfile(form);

      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error(error);
      console.error("Code:", error.code);
      console.error("Message:", error.message);

      toast.error(error.message);
    }
  };

  if (loading) {
    return (
      <Container className="py-10">
        <p className="text-center text-gray-500">Loading profile...</p>
      </Container>
    );
  }

  return (
    <Container className="max-w-3xl py-10">
      <div className="rounded-2xl bg-white p-8 shadow-sm border">
        <h1 className="mb-8 text-3xl font-bold">My Profile</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Full Name"
            name="displayName"
            value={form.displayName}
            onChange={handleChange}
          />

          <Input
            label="Phone Number"
            name="phoneNumber"
            value={form.phoneNumber}
            onChange={handleChange}
          />

          <Input
            label="College"
            name="college"
            value={form.college}
            onChange={handleChange}
          />

          <Input
            label="Hostel Block"
            name="hostelBlock"
            value={form.hostelBlock}
            onChange={handleChange}
          />

          <Input
            label="Department"
            name="department"
            value={form.department}
            onChange={handleChange}
          />

          <Input
            label="Year"
            name="year"
            value={form.year}
            onChange={handleChange}
          />

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Bio
            </label>

            <textarea
              name="bio"
              rows={4}
              value={form.bio}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <Button type="submit" fullWidth>
            Save Profile
          </Button>
        </form>
      </div>
    </Container>
  );
}
