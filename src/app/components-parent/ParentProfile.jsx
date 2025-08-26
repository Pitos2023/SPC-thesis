// components/ParentProfile.js
"use client";
import { useState } from "react";

export default function ParentProfile({ onBack }) {
  const [email, setEmail] = useState("maria.santos@email.com");
  const [phone, setPhone] = useState("+63 917 123 4567");

  const updateProfile = () => {
    alert("Profile updated successfully!");
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-spc-blue to-spc-light-blue text-white p-4 flex items-center space-x-3">
        <button onClick={onBack} className="p-2 bg-white/20 backdrop-blur-sm rounded-xl">
          <span className="text-xl">←</span>
        </button>
        <h3 className="text-lg font-semibold">My Profile</h3>
      </div>

      {/* Profile Info */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-3xl font-bold">👩</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">Maria Santos</h3>
            <p className="text-gray-600">Parent Account</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                value="Maria Santos"
                disabled
                className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-gray-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-spc-blue focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-spc-blue focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Relationship</label>
              <input
                type="text"
                value="Mother"
                disabled
                className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-gray-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Children</label>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="font-medium text-gray-800">Juan Santos</span>
                  <span className="text-sm text-gray-600">Grade 9-A</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="font-medium text-gray-800">Ana Santos</span>
                  <span className="text-sm text-gray-600">Grade 7-B</span>
                </div>
              </div>
            </div>

            <button
              onClick={updateProfile}
              className="w-full bg-spc-blue text-white py-3 rounded-xl font-semibold hover:bg-spc-navy transition-colors"
            >
              Update Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
