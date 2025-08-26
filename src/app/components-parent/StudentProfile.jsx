// components/StudentProfile.js
"use client";

export default function StudentProfile({ student, onBack }) {
  // fallback if no student selected
  const studentData = {
    juan: {
      name: "Juan Santos",
      grade: "Grade 9 - Section A",
      id: "2024-09-001",
      rfid: "RF001234567",
      dob: "March 15, 2009",
      avatar: "👦",
      avatarBg: "from-blue-400 to-blue-600",
    },
    ana: {
      name: "Ana Santos",
      grade: "Grade 7 - Section B",
      id: "2024-07-002",
      rfid: "RF001234568",
      dob: "August 22, 2011",
      avatar: "👧",
      avatarBg: "from-pink-400 to-pink-600",
    },
  }[student] || {};

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-spc-blue to-spc-light-blue text-white p-4 flex items-center space-x-3">
        <button onClick={onBack} className="p-2 bg-white/20 backdrop-blur-sm rounded-xl">
          <span className="text-xl">←</span>
        </button>
        <h3 className="text-lg font-semibold">Student Profile</h3>
      </div>

      {/* Profile Info */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="text-center mb-6">
            <div
              className={`w-24 h-24 bg-gradient-to-br ${studentData.avatarBg} rounded-full flex items-center justify-center mx-auto mb-4`}
            >
              <span className="text-white text-3xl font-bold">{studentData.avatar}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{studentData.name}</h3>
            <p className="text-gray-600">{studentData.grade}</p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Student ID</label>
                <p className="text-gray-800 font-medium">{studentData.id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">RFID Tag</label>
                <p className="text-gray-800 font-medium">{studentData.rfid}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Date of Birth</label>
                <p className="text-gray-800 font-medium">{studentData.dob}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Status</label>
                <p className="text-green-600 font-medium">✅ Active</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Emergency Contact</label>
              <p className="text-gray-800 font-medium">Maria Santos - +63 917 123 4567</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Address</label>
              <p className="text-gray-800">123 Main Street, Barangay Centro, City</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
