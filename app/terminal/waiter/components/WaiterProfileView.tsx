"use client";

import React, { useMemo } from "react";
import {
  User,
  Mail,
  Phone,
  Shield,
  Clock,
  Calendar,
  Store,
  Building2,
  CheckCircle2,
  BadgeCheck,
  Timer,
  UtensilsCrossed,
  Sparkles,
  Layers,
} from "lucide-react";
import { useAuth } from "@/app/admin/context/AuthContext";
import {
  parseShiftOption,
  getShiftStartLabel,
  getShiftEndLabel,
  getShiftWindowLabel,
  getRestaurantShiftConfig,
  getEffectiveShiftsList,
  format24HourTo12Hour,
} from "@/lib/shiftSchedule";

interface WaiterProfileViewProps {
  onBackToOrdering: () => void;
  activeTicketsCount?: number;
  seatedTablesCount?: number;
  totalTablesCount?: number;
}

export default function WaiterProfileView({
  onBackToOrdering,
  activeTicketsCount = 0,
  seatedTablesCount = 0,
  totalTablesCount = 0,
}: WaiterProfileViewProps) {
  const { user, shiftValidation } = useAuth();

  const roleLabel =
    user?.staffRole?.toUpperCase() ||
    (user?.role === "STAFF_MEMBER" ? "WAITER" : user?.role || "FLOOR SERVER");

  // Determine assigned shift schedule details dynamically from admin shift config
  const restId = user?.restaurantId || (user as any)?.restId || user?.organizationId;
  const shiftConfig = useMemo(() => getRestaurantShiftConfig(restId, user), [restId, user]);
  const effectiveShifts = useMemo(() => getEffectiveShiftsList(shiftConfig), [shiftConfig]);
  const parsedShift = parseShiftOption(user?.assignedShift || shiftValidation?.assignedShift, shiftConfig);
  const shiftTitle = user?.assignedShift || shiftValidation?.assignedShift || effectiveShifts[0]?.name || "Assigned Shift";
  const shiftWindowLabel = parsedShift
    ? getShiftWindowLabel(parsedShift, shiftConfig)
    : shiftValidation?.windowLabel || (effectiveShifts[0] ? `${format24HourTo12Hour(effectiveShifts[0].start)} - ${format24HourTo12Hour(effectiveShifts[0].end)}` : "Operating Hours");
  const shiftStartFormatted = getShiftStartLabel(parsedShift, shiftConfig);
  const shiftEndFormatted = parsedShift
    ? getShiftEndLabel(parsedShift, shiftConfig)
    : shiftValidation?.shiftEndLabel || (effectiveShifts[0] ? format24HourTo12Hour(effectiveShifts[0].end) : "12:00 AM");

  return (
    <div className="flex-1 min-w-0 h-full overflow-y-auto pb-24 lg:pb-12 scrollbar-thin bg-[var(--bg)]">
      <div className="px-4 sm:px-6 md:px-8 py-6 space-y-6 sm:space-y-8 max-w-[1400px] w-full mx-auto animate-in fade-in duration-200">
        {/* ========================================================================= */}
        {/* 1. TOP BAR HEADING & QUICK RETURN BUTTON                                  */}
        {/* ========================================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[var(--text-hi)] tracking-tight">
              Waiter{" "}
              <span className="bg-gradient-to-r from-[#fcebc0] via-[#e3b13b] to-[#e04e17] bg-clip-text text-transparent">
                Profile
              </span>
            </h1>
            <p className="text-xs font-mono text-[var(--text-lo)] mt-1">
              Personal credentials, table service assignments &amp; dynamic shift schedule
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToOrdering}
            className="btn-gold font-bold px-4 py-2.5 rounded-xl text-xs text-[#342c14] flex items-center gap-2 cursor-pointer shadow-md hover:scale-105 active:scale-95 transition-all self-start sm:self-auto font-mono"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Back to Table Ordering</span>
          </button>
        </div>

        {/* ========================================================================= */}
        {/* 2. BALANCED PROFESSIONAL IDENTITY HERO CARD                               */}
        {/* ========================================================================= */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[var(--border)] relative overflow-hidden group">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Left: Avatar & Identity Core */}
            <div className="flex items-center gap-5">
              <div className="relative shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--gold)] to-amber-600 flex items-center justify-center text-zinc-950 font-black text-3xl font-display shadow-lg shadow-amber-500/20">
                  {user?.name ? user.name.charAt(0).toUpperCase() : "W"}
                </div>
                <span
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[var(--bg-deep)] flex items-center justify-center shadow-xs"
                  title="Active Waiter Terminal Session"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                </span>
              </div>

              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="text-2xl font-display font-extrabold tracking-tight text-[var(--text-hi)] truncate">
                    {user?.name || "Floor Waiter"}
                  </h2>
                  <span className="px-3 py-0.5 rounded-full bg-[var(--gold-dim)] border border-[var(--gold)]/40 text-[var(--gold)] text-xs font-mono font-bold uppercase tracking-wider">
                    {roleLabel}
                  </span>
                  <span className="px-3 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                    <UtensilsCrossed className="w-3 h-3 text-emerald-400" />
                    <span>TABLE SERVICE</span>
                  </span>
                </div>
                <p className="text-xs text-[var(--text-lo)] font-mono truncate">
                  {user?.email || "waiter@restaurant.com"}
                </p>
                <div className="flex items-center gap-2 pt-1 text-xs text-emerald-400 font-mono font-medium">
                  <BadgeCheck className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>Verified Staff Member • Live Floor Session</span>
                </div>
              </div>
            </div>

            {/* Right: Branch & Restaurant Pill */}
            <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-center gap-1.5 font-mono text-xs border-t md:border-t-0 md:border-l border-[var(--border)] pt-4 md:pt-0 md:pl-6 shrink-0">
              <div className="flex items-center gap-2 text-[var(--text-hi)] font-bold">
                <Building2 className="w-4 h-4 text-[var(--gold)] shrink-0" />
                <span>{user?.restaurantName || "Omnibites Restaurant"}</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-lo)]">
                <Store className="w-4 h-4 text-[var(--text-faint)] shrink-0" />
                <span>{user?.branchName || "Main Dining Area"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. OPERATIONAL STATS QUICK STRIP                                          */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 font-mono">
          <div className="p-4 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase text-[var(--text-lo)] block">Floor Duty</span>
              <span className="text-sm font-bold text-emerald-400">On Table Service</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--gold-dim)] border border-[var(--gold)]/30 text-[var(--gold)] flex items-center justify-center shrink-0">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase text-[var(--text-lo)] block">Seated Tables</span>
              <span className="text-sm font-bold text-[var(--text-hi)]">
                {seatedTablesCount} / {totalTablesCount || 8}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center gap-3 col-span-2 sm:col-span-1">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase text-[var(--text-lo)] block">Live Queue</span>
              <span className="text-sm font-bold text-amber-400">{activeTicketsCount} Active Orders</span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. PROFESSIONAL DETAILS GRID: CREDENTIALS & SHIFT TIMINGS                 */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Staff Member Credentials & Contact Details */}
          <div className="glass-panel p-6 rounded-3xl border border-[var(--border)] space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[var(--border)]">
              <div className="w-9 h-9 rounded-xl bg-[var(--gold-dim)] border border-[var(--gold)]/30 flex items-center justify-center text-[var(--gold)] shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-[var(--text-hi)]">
                  Waiter Credentials &amp; Contact
                </h3>
                <p className="text-[11px] text-[var(--text-lo)]">Staff record &amp; terminal assignment</p>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[var(--text-lo)]">
                  <User className="w-4 h-4 text-[var(--text-faint)]" />
                  <span>Full Name:</span>
                </div>
                <span className="text-[var(--text-hi)] font-bold truncate max-w-[200px]">
                  {user?.name || "N/A"}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[var(--text-lo)]">
                  <Mail className="w-4 h-4 text-[var(--text-faint)]" />
                  <span>Email Address:</span>
                </div>
                <span className="text-[var(--text-hi)] font-bold truncate max-w-[200px]">
                  {user?.email || "N/A"}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[var(--text-lo)]">
                  <Phone className="w-4 h-4 text-[var(--text-faint)]" />
                  <span>Contact Phone:</span>
                </div>
                <span className="text-[var(--text-hi)] font-bold">
                  {user?.phone || "Not registered"}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[var(--text-lo)]">
                  <Layers className="w-4 h-4 text-[var(--gold)]" />
                  <span>Assigned Duty:</span>
                </div>
                <span className="text-[var(--gold)] font-bold uppercase">
                  Table-Side Service &amp; Pickup
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[var(--text-lo)]">
                  <Store className="w-4 h-4 text-[var(--text-faint)]" />
                  <span>Dining Section:</span>
                </div>
                <span className="text-[var(--text-hi)] font-bold">
                  {user?.branchName || "Main Floor"}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[var(--text-lo)]">
                  <Shield className="w-4 h-4 text-[var(--text-faint)]" />
                  <span>Terminal Role:</span>
                </div>
                <span className="text-[var(--gold)] font-bold">
                  {roleLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Shift Timings & Working Window */}
          <div className="glass-panel p-6 rounded-3xl border border-[var(--border)] space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[var(--border)]">
              <div className="w-9 h-9 rounded-xl bg-[var(--gold-dim)] border border-[var(--gold)]/30 flex items-center justify-center text-[var(--gold)] shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-[var(--text-hi)]">
                  Waiter Shift Schedule
                </h3>
                <p className="text-[11px] text-[var(--text-lo)]">Assigned daily floor operational schedule</p>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[var(--text-lo)]">
                  <Calendar className="w-4 h-4 text-[var(--text-faint)]" />
                  <span>Assigned Shift:</span>
                </div>
                <span className="text-[var(--text-hi)] font-bold">
                  {shiftTitle}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[var(--text-lo)]">
                  <Clock className="w-4 h-4 text-[var(--text-faint)]" />
                  <span>Operating Window:</span>
                </div>
                <span className="text-[var(--gold)] font-bold">
                  {shiftWindowLabel}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[var(--text-lo)]">
                  <Timer className="w-4 h-4 text-emerald-400" />
                  <span>Shift Start:</span>
                </div>
                <span className="text-emerald-400 font-bold">
                  {shiftStartFormatted}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[var(--text-lo)]">
                  <Clock className="w-4 h-4 text-[var(--gold)]" />
                  <span>Shift End:</span>
                </div>
                <span className="text-[var(--gold)] font-bold">
                  {shiftEndFormatted}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--surface-hi)]/60 border border-[var(--border)] flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-[var(--text-lo)]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Floor Status:</span>
                </div>
                <span className="text-emerald-400 font-bold">
                  Active on Table Service
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Note / System Sync Notice */}
        <div className="p-4 rounded-2xl bg-[var(--gold-dim)]/40 border border-[var(--gold)]/30 text-xs font-mono text-[var(--text-lo)] flex items-start gap-3">
          <Sparkles className="w-4 h-4 text-[var(--gold)] shrink-0 mt-0.5" />
          <p>
            Shift schedules and operational windows are centrally set and updated by your Restaurant Administrator in Admin Settings. Your login session is actively synchronized with these operational timings.
          </p>
        </div>
      </div>
    </div>
  );
}
