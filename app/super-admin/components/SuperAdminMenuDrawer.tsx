"use client";

import React, { useEffect } from "react";
import {
  LayoutDashboard,
  Store,
  Layers,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
  Sun,
  Moon,
  X,
  type LucideIcon,
} from "lucide-react";

interface SuperAdminMenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string | number | null;
}

interface SuperAdminMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeNav: string;
  onSelectNav: (nav: string) => void;
  theme?: "dark" | "light";
  toggleTheme?: () => void;
  onLogout?: () => void;
}

export default function SuperAdminMenuDrawer({
  isOpen,
  onClose,
  activeNav,
  onSelectNav,
  theme = "dark",
  toggleTheme,
  onLogout,
}: SuperAdminMenuDrawerProps) {
  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const menuItems: SuperAdminMenuItem[] = [
    { id: "Dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "Restaurants", label: "Restaurants", icon: Store },
    { id: "Subscriptions & Plans", label: "Subscriptions & Plans", icon: Layers },
    { id: "Payments", label: "Payments", icon: CreditCard },
    { id: "Analytics", label: "Analytics", icon: BarChart3 },
    { id: "Settings", label: "Settings", icon: Settings },
  ];

  if (!isOpen) return null;

  const handleSelectTab = (nav: string) => {
    onSelectNav(nav);
    onClose();
  };

  const handleLogoutClick = () => {
    onClose();
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] lg:hidden">
      {/* Dark Backdrop with blur */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
        aria-hidden="true"
      />

      {/* Slide-Up Bottom Sheet using theme CSS variables */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
        className="fixed inset-x-0 bottom-0 z-[101] bg-[var(--bg-deep)] border-t border-[var(--border)] rounded-t-3xl p-3.5 sm:p-5 pb-8 shadow-2xl transition-all duration-300 max-h-[85vh] overflow-y-auto custom-scrollbar animate-in slide-in-from-bottom duration-300 select-none"
      >
        {/* Pull Handle Pill */}
        <div className="w-12 h-1 bg-[var(--border-hi)] rounded-full mx-auto mb-4" />

        {/* Top Header Row */}
        <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
          <h2 className="text-xl font-bold text-[var(--text-hi)] font-display tracking-tight">
            Menu
          </h2>
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            {toggleTheme && (
              <button
                type="button"
                onClick={toggleTheme}
                className="p-1.5 text-[var(--gold)] hover:opacity-80 transition-opacity cursor-pointer"
                aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5 text-[var(--text-hi)]" />
                )}
              </button>
            )}

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[var(--text-lo)] hover:text-[var(--text-hi)] transition-colors cursor-pointer"
              aria-label="Close Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 4-Column Icon Grid adapting dynamically to theme without overflowing text */}
        <div className="grid grid-cols-4 gap-1.5 min-[360px]:gap-2 sm:gap-3 pt-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`flex flex-col items-center justify-center gap-1.5 sm:gap-2 px-1 py-2 sm:px-2.5 sm:py-3.5 rounded-2xl transition-all cursor-pointer relative select-none min-h-[76px] sm:min-h-[84px] text-center overflow-hidden ${
                  isActive
                    ? "border border-[var(--gold)] bg-[var(--gold-dim)] text-[var(--gold)] font-semibold shadow-sm"
                    : "border border-transparent text-[var(--text-hi)] hover:bg-[var(--surface-hi)]"
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110 shrink-0 ${
                      isActive ? "text-[var(--gold)]" : "text-[var(--text-hi)]"
                    }`}
                  />
                  {Boolean(item.badge && Number(item.badge) > 0) && (
                    <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-[var(--gold)] text-[var(--bg-deep)] text-[10px] font-mono font-bold flex items-center justify-center shadow-sm">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[9px] min-[360px]:text-[10px] sm:text-xs text-center leading-[1.15] tracking-tight sm:tracking-normal w-full px-0.5 max-w-full break-words line-clamp-2 ${
                    isActive ? "text-[var(--gold)] font-bold" : "text-[var(--text-lo)] font-medium"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* Log Out Special Card with theme-adaptive red */}
          <button
            type="button"
            onClick={handleLogoutClick}
            className="flex flex-col items-center justify-center gap-1.5 sm:gap-2 px-1 py-2 sm:px-2.5 sm:py-3.5 rounded-2xl border border-[var(--red)]/40 bg-[var(--red-dim)] text-[var(--red)] hover:bg-[var(--red-dim)]/80 transition-all cursor-pointer select-none min-h-[76px] sm:min-h-[84px] text-center overflow-hidden"
          >
            <LogOut className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--red)] shrink-0" />
            <span className="text-[9px] min-[360px]:text-[10px] sm:text-xs font-bold text-center leading-tight text-[var(--red)] tracking-tight sm:tracking-normal">
              Log Out
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
