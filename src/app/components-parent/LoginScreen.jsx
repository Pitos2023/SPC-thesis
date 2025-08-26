"use client";
import { useState } from "react";

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md flex flex-col justify-center items-center p-8 bg-white rounded-2xl shadow-xl">
        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-spc-blue/10 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
            <span className="text-spc-blue text-3xl font-bold">🎓</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Parent Portal</h2>
          <p className="text-gray-600 text-lg">Track your child's school activity</p>
        </div>

        <div className="space-y-5 w-full flex flex-col items-center">
          <div className="relative w-full flex justify-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full px-6 py-4 rounded-2xl border border-gray-300 bg-gray-50 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-spc-blue focus:bg-white text-center"
            />
            <span className="absolute left-4 top-4 text-gray-400">📧</span>
          </div>

          <div className="relative w-full flex justify-center">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-6 py-4 rounded-2xl border border-gray-300 bg-gray-50 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-spc-blue focus:bg-white text-center"
            />
            <span className="absolute left-4 top-4 text-gray-400">🔒</span>
          </div>

          <button
            onClick={() => onLogin(email, password)}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-blue-800 transition-all duration-200"
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
