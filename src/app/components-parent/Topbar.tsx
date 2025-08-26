"use client";
import { usePathname } from "next/navigation";

const titles: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Dashboard", subtitle: "Welcome back, Maria Santos" },
  "/students": { title: "My Children", subtitle: "Student profiles and information" },
  "/activity": { title: "Activity Log", subtitle: "Complete entry and exit history" },
  "/notifications": { title: "Notifications", subtitle: "Recent alerts and updates" },
  "/profile": { title: "My Profile", subtitle: "Account settings and information" },
};

export default function Topbar() {
  const pathname = usePathname();
  const { title, subtitle } = titles[pathname] || titles["/"];

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          <p className="text-gray-600">{subtitle}</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <div className="w-2 h-2 bg-green-500 rounded-full pulse-dot"></div>
            <span>System Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}
