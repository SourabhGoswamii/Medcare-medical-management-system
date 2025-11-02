"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarMenus } from "@/config/sidebar";
import { roleThemes } from "@/config/theme";
import { useState } from "react";
import { motion } from "framer-motion";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();
  const role = (session?.user?.role as "admin" | "doctor" | "user") || "user";
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menus = sidebarMenus[role] || [];
  const theme = roleThemes[role];
  const pathname = usePathname();

  const handleLogout = async () => {
    const { signOut } = await import("next-auth/react");
    await signOut({ callbackUrl: "/signin" });
  };

  const gradientThemes = {
    admin: "bg-gradient-to-br from-red-600 via-red-700 to-red-800",
    doctor: "bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800",
    user: "bg-gradient-to-br from-green-600 via-green-700 to-green-800",
  };

  const roleColors = {
    admin: "text-red-100",
    doctor: "text-blue-100",
    user: "text-green-100",
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${
          isCollapsed ? "w-16" : "w-64"
        } transition-all duration-300 ease-in-out ${gradientThemes[role]} shadow-xl relative overflow-hidden`}
      >
        {/* Gradient glow effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent"></div>
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 blur-2xl rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 blur-2xl rounded-full"></div>

        <div className="relative z-10 p-4 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`flex items-center space-x-3 ${
                isCollapsed ? "justify-center" : ""
              }`}
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shadow-md backdrop-blur-sm">
                <span className="text-2xl font-bold text-white drop-shadow-md">
                  M
                </span>
              </div>
              {!isCollapsed && (
                <div>
                  <h2 className="text-xl font-bold text-white tracking-wide">
                    MedCare
                  </h2>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <p className="text-xs text-white/90 capitalize">
                      {role} Portal
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all backdrop-blur-sm"
            >
              <svg
                className={`w-4 h-4 text-white transition-transform ${
                  isCollapsed ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                />
              </svg>
            </button>
          </div>

          {/* User Profile */}
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-6 p-3 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/20 transition"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center overflow-hidden">
                  {session?.user?.image ? (
                    <img
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement!.innerHTML = `<span class="text-white font-semibold text-sm">${session?.user?.name?.charAt(0)?.toUpperCase() || "U"}</span>`;
                      }}
                    />
                  ) : (
                    <span className="text-white font-semibold text-sm">
                      {session?.user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {session?.user?.name || "User"}
                  </p>
                  <p className="text-xs text-white/70 truncate">
                    {session?.user?.uid}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto scrollbar-hide">
            <ul className="space-y-1">
              {menus.map((item, index) => {
                const isActive = pathname === item.path;
                return (
                  <motion.li
                    key={item.path}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.path}
                      className={`group flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 ${
                        isActive
                          ? "bg-white text-gray-800 shadow-lg transform scale-[1.03]"
                          : `hover:bg-white/20 ${roleColors[role]} hover:translate-x-1`
                      }`}
                      title={isCollapsed ? item.name : ""}
                    >
                      <div
                        className={`w-5 h-5 flex-shrink-0 ${
                          isActive
                            ? "text-gray-600"
                            : "text-white/70 group-hover:text-white"
                        }`}
                      >
                        <svg fill="currentColor" viewBox="0 0 20 20">
                          <circle cx="10" cy="10" r="3" />
                        </svg>
                      </div>
                      {!isCollapsed && (
                        <span className="font-medium truncate">
                          {item.name}
                        </span>
                      )}
                      {!isCollapsed && isActive && (
                        <div className="w-2 h-2 bg-gray-600 rounded-full animate-pulse"></div>
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* Logout Button */}
          <div className="mt-auto pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleLogout}
              className={`group flex items-center space-x-3 p-3 rounded-xl w-full text-left transition-all duration-200 hover:bg-red-500/30 text-white/90 hover:text-white border border-white/20 hover:border-red-400/50 ${
                isCollapsed ? "justify-center" : ""
              }`}
              title={isCollapsed ? "Logout" : ""}
            >
              <svg
                className="w-5 h-5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              {!isCollapsed && <span className="font-medium">Logout</span>}
            </motion.button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <div className="h-full bg-gray-50 p-6 overflow-y-auto">
          {/* Header bar */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`mb-6 rounded-2xl shadow-lg bg-white border-l-4 ${
              role === "admin"
                ? "border-red-500"
                : role === "doctor"
                ? "border-blue-500"
                : "border-green-500"
            } p-6 relative overflow-hidden`}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 blur-xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12 blur-xl"></div>

            <div className="relative z-10 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-800 mb-1">
                  Welcome back, {session?.user?.name?.split(" ")[0] || "User"}
                </h1>
                <p className="text-gray-600 capitalize flex items-center space-x-2">
                  <time className="font-medium">
                    {new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div
                  className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${
                    role === "admin"
                      ? "bg-red-100 text-red-700"
                      : role === "doctor"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {role}
                </div>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center overflow-hidden ${gradientThemes[role]}`}
                >
                  {session?.user?.image ? (
                    <img
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement!.innerHTML = `<span class="text-white font-semibold text-sm">${session?.user?.name?.charAt(0)?.toUpperCase() || "U"}</span>`;
                      }}
                    />
                  ) : (
                    <span className="text-white font-semibold text-sm">
                      {session?.user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Page Content */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </div>
      </main>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
