"use client";
import { useState } from "react";

export default function NotificationToast() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");

  function simulateExitRequest() {
    setMessage("Juan Santos is requesting to exit school for a medical appointment.");
    setVisible(true);
    setTimeout(() => setVisible(false), 10000);
  }

  return (
    <>
      <button
        onClick={simulateExitRequest}
        className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-900 transition-colors"
      >
        Test Alert
      </button>

      {visible && (
        <div className="fixed top-5 right-5 bg-white border-l-4 border-amber-500 shadow-lg p-4 rounded-xl w-96">
          <h4 className="font-bold text-lg text-gray-800">Exit Request Alert</h4>
          <p className="text-gray-600">{message}</p>
          <div className="flex space-x-2 mt-3">
            <button className="px-3 py-2 bg-green-500 text-white rounded-lg">✓ Approve</button>
            <button className="px-3 py-2 bg-red-500 text-white rounded-lg">✗ Deny</button>
          </div>
        </div>
      )}
    </>
  );
}
