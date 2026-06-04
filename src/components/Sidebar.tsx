"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  Bug,

  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Posts", href: "/posts", icon: FolderKanban },
];

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <aside
      className={`relative flex flex-col h-screen bg-white border-r border-gray-100 transition-all duration-300 ease-in-out ${
        collapsed ? "w-[72px]" : "w-[240px]"
      }`}
    >
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 z-10 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow text-gray-500 hover:text-[#FE3643]"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
      
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-gray-100 ${collapsed ? "justify-center" : ""}`}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
            icon
        </div>
        {!collapsed && (
          <span className="font-bold text-gray-900 text-lg tracking-tight">
            Insta
          </span>
        )}
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group
                ${
                  isActive
                    ? "bg-[#FE3643]/10 text-[#FE3643]"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }
                ${collapsed ? "justify-center" : ""}
              `}
            >
              <Icon
                size={18}
                className={`flex-shrink-0 transition-colors ${
                  isActive ? "text-[#FE3643]" : "group-hover:text-gray-900"
                }`}
              />
              {!collapsed && (
                <span className="text-sm font-medium truncate">{label}</span>
              )}

              {isActive && collapsed && (
                <span className="absolute right-2 w-1.5 h-1.5 bg-[#FE3643] rounded-full" />
              )}
            </Link>
          );
        })}
      </nav>


      <div className={`px-3 py-3 border-t border-gray-100`}>
        <div
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-all cursor-pointer ${
            collapsed ? "justify-center" : ""
          }`}
        >


          {!collapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {session?.user?.name || "User"}
                </p>
                <p className="text-xs text-gray-400 truncate">
                  {session?.user?.email || ""}
                </p>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: "/signin" })}
                className="text-gray-400 hover:text-[#FE3643] transition-colors flex-shrink-0"
                title="Sign out"
              >
                <LogOut size={16} />
              </button>
            </>
          )}
        </div>


        {collapsed && (
          <button
            onClick={() => signOut({ callbackUrl: "/signin" })}
            className="w-full flex items-center justify-center px-3 py-2 mt-1 rounded-xl text-gray-400 hover:text-[#FE3643] hover:bg-gray-50 transition-all"
            title="Sign out"
          >
            <LogOut size={16} />
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;