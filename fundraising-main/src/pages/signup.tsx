import React, { useState } from "react";
import { useRouter } from "next/router";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // You can add your sign-up logic here
    router.push("/dashboard");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200 w-full max-w-sm flex flex-col items-center"
      >
        <div className="mb-6 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-purple-200 flex items-center justify-center mb-2 shadow">
            <svg
              className="w-8 h-8 text-purple-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 12A4 4 0 1 1 8 12a4 4 0 0 1 8 0zM12 14c-4 0-6 2-6 4v2h12v-2c0-2-2-4-6-4z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20 21v-2a4 4 0 0 0-4-4"
                opacity=".3"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-800">Sign Up</h2>
          <p className="text-gray-500 text-sm mt-1">
            Create your account to get started.
          </p>
        </div>
        <div className="mb-4 w-full">
          <label className="block text-gray-700 mb-2 font-medium">Name</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            required
            placeholder="Your Name"
          />
        </div>
        <div className="mb-4 w-full">
          <label className="block text-gray-700 mb-2 font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            required
            placeholder="you@example.com"
          />
        </div>
        <div className="mb-4 w-full">
          <label className="block text-gray-700 mb-2 font-medium">Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            required
            placeholder="••••••••"
          />
        </div>
        <div className="mb-6 w-full">
          <label className="block text-gray-700 mb-2 font-medium">Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            required
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-lg font-semibold shadow hover:from-blue-600 hover:to-purple-600 transition"
        >
          Sign Up
        </button>
        <div className="mt-4 text-sm text-gray-500">
          <span>Already have an account?</span>
          <a
            href="/login"
            className="ml-1 text-blue-500 hover:underline font-medium"
          >
            Sign in
          </a>
        </div>
      </form>
    </div>
  );
};

export default Signup;
