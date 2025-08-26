"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Dashboard", path: "/", icon: "🏠" },
  { name: "My Children", path: "/students", icon: "👥" },
  { name: "Activity Log", path: "/activity", icon: "📊" },
  { name: "Notifications", path: "/notifications", icon: "🔔" },
  { name: "Profile", path: "/profile", icon: "👤" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 gradient-bg text-white flex flex-col">
      <div className="p-6 border-b border-white/20">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">🎓</div>
          <div>
            <h1 className="text-xl font-bold">SPC BED</h1>
            <p className="text-blue-100 text-sm">Parent Portal</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                  pathname === item.path ? "bg-white/20" : "hover:bg-white/10"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-white/20">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">👩</div>
          <div>
            <p className="font-medium">Maria Santos</p>
            <p className="text-blue-100 text-sm">Parent Account</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
