// components/Dashboard.js
"use client";
import { useState } from "react";

export default function ParentDashboard({ onProfile, onStudent }) {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationText, setNotificationText] = useState("");

  const simulateExitRequest = () => {
    const students = ["Juan Santos", "Ana Santos"];
    const randomStudent = students[Math.floor(Math.random() * students.length)];
    setNotificationText(`${randomStudent} wants to exit school for medical appointment`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 10000);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-spc-blue to-spc-light-blue text-black p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-black">Welcome, Maria Santos</h3>
            <p className="text-black text-sm">Parent Dashboard</p>
          </div>
          <button onClick={onProfile} className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
            <span className="text-xl text-black">👤</span>
          </button>
        </div>
      </div>

      {/* Example Student Cards */}
      <div className="flex-1 p-4 space-y-6 overflow-y-auto">
        {/* Student Card: Juan Santos */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-black font-bold">👦</span>
              </div>
              <div>
                <h4 className="font-bold text-black">Juan Santos</h4>
                <p className="text-sm text-black">Grade 9 - Section A</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="h-2 w-2 rounded-full bg-green-500"></span>
                  <span className="text-green-600 text-xs font-medium">In School</span>
                </div>
              </div>
            </div>
            <button onClick={() => onStudent("juan")} className="text-spc-blue text-sm font-medium">
              View Details
            </button>
          </div>
          <div className="p-4">
            <h5 className="font-semibold text-black mb-3">Recent Activity</h5>
            <div className="space-y-3">
              {/* School Entry */}
              <div className="flex items-center bg-gray-50 rounded-xl p-3">
                <span className="text-green-600 text-xl mr-3">✅</span>
                <div className="flex-1">
                  <div className="font-medium text-black">School Entry</div>
                  <div className="text-xs text-gray-500">7:45 AM</div>
                </div>
                <div className="text-xs text-gray-400">Today</div>
              </div>
              {/* Lunch Exit */}
              <div className="flex items-center bg-gray-50 rounded-xl p-3">
                <span className="text-yellow-700 text-xl mr-3">🍱</span>
                <div className="flex-1">
                  <div className="font-medium text-black">Lunch Exit</div>
                  <div className="text-xs text-gray-500">12:15 PM</div>
                </div>
                <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold">Approved</span>
              </div>
            </div>
          </div>
        </div>

        {/* Student Card: Ana Santos */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-xl flex items-center justify-center">
                <span className="text-black font-bold">👧</span>
              </div>
              <div>
                <h4 className="font-bold text-black">Ana Santos</h4>
                <p className="text-sm text-black">Grade 7 - Section B</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="h-2 w-2 rounded-full bg-green-500"></span>
                  <span className="text-green-600 text-xs font-medium">In School</span>
                </div>
              </div>
            </div>
            <button onClick={() => onStudent("ana")} className="text-spc-blue text-sm font-medium">
              View Details
            </button>
          </div>
          <div className="p-4">
            <h5 className="font-semibold text-black mb-3">Recent Activity</h5>
            <div className="space-y-3">
              {/* School Entry */}
              <div className="flex items-center bg-gray-50 rounded-xl p-3">
                <span className="text-green-600 text-xl mr-3">✅</span>
                <div className="flex-1">
                  <div className="font-medium text-black">School Entry</div>
                  <div className="text-xs text-gray-500">7:52 AM</div>
                </div>
                <div className="text-xs text-gray-400">Today</div>
              </div>
              {/* Exit Request */}
              <div className="flex items-center bg-gray-50 rounded-xl p-3">
                <span className="text-yellow-700 text-xl mr-3">⏳</span>
                <div className="flex-1">
                  <div className="font-medium text-black">Exit Request</div>
                  <div className="text-xs text-gray-500">11:30 AM</div>
                </div>
                <span className="bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full font-semibold">Pending</span>
              </div>
            </div>
          </div>
        </div>

        {/* Simulate Exit Request Button */}
        <div className="flex justify-end">
          <button
            onClick={simulateExitRequest}
            className="bg-spc-blue text-white px-6 py-2 rounded-xl font-semibold shadow hover:bg-spc-blue/80 transition"
          >
            Simulate Exit Request
          </button>
        </div>
      </div>

      {/* Notification */}
      {showNotification && (
        <div className="fixed top-20 right-6 bg-white border-l-4 border-spc-gold rounded-lg p-4 shadow-xl">
          <h4 className="font-semibold text-black">Exit Request</h4>
          <p className="text-sm text-black">{notificationText}</p>
        </div>
      )}
    </div>
  );
}
