"use client";
import { useState } from "react";
import LoginScreen from "./components-parent/LoginScreen";
import ParentDashboard from "./components-parent/ParentDashboard";
import StudentProfile from "./components-parent/StudentProfile";
import ParentProfile from "./components-parent/ParentProfile";
import Sidebar from "./components-parent//Sidebar";
import Topbar from "./components-parent/Topbar";
import NotificationToast from "./components-parent/NotificationToast";

export default function HomePage() {
  const [screen, setScreen] = useState("login");

  const handleLogin = () => setScreen("dashboard");
  const handleProfile = () => setScreen("profile");
  const handleStudent = () => setScreen("student");
  const handleBack = () => setScreen("dashboard");

  // If not logged in, just show login screen (no sidebar/topbar)
  if (screen === "login") {
    return (
      <main className="min-h-screen bg-gray-50">
        <LoginScreen onLogin={handleLogin} />
      </main>
    );
  }

  // Layout with sidebar + topbar + notification toast
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar (always visible after login) */}
      <Sidebar onNavigate={setScreen} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <Topbar currentScreen={screen} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6">
          {screen === "dashboard" && (
            <ParentDashboard onProfile={handleProfile} onStudent={handleStudent} />
          )}
          {screen === "profile" && <ParentProfile onBack={handleBack} />}
          {screen === "student" && <StudentProfile onBack={handleBack} />}
        </main>
      </div>

      {/* Notification Toast (can trigger anywhere) */}
      <NotificationToast />
    </div>
  );
}
