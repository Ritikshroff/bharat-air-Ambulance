"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  FaLock,
  FaPhoneAlt,
  FaWhatsapp,
  FaSyncAlt,
  FaSignOutAlt,
  FaSearch,
  FaDownload,
  FaClock,
} from "react-icons/fa";

const SESSION_KEY = "bharat_admin_leads_pw";

function formatIstDateTime(iso) {
  try {
    return new Date(iso).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  } catch {
    return iso || "-";
  }
}

function sanitizePhoneForWa(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export default function AdminLeadsClient() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [serviceFilter, setServiceFilter] = useState("all");

  const fetchLeads = async (pw) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (res.status === 401 && typeof window !== "undefined") {
          sessionStorage.removeItem(SESSION_KEY);
          setAuthenticated(false);
        }
        throw new Error(data.error || "Unable to unlock leads dashboard.");
      }

      setLeads(data.leads || []);
      setAuthenticated(true);
      if (typeof window !== "undefined") {
        sessionStorage.setItem(SESSION_KEY, pw);
      }
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedPw = sessionStorage.getItem(SESSION_KEY);
    if (savedPw) {
      setPassword(savedPw);
      fetchLeads(savedPw);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    fetchLeads(password);
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(SESSION_KEY);
    }
    setAuthenticated(false);
    setPassword("");
    setLeads([]);
  };

  const uniqueServices = useMemo(() => {
    const set = new Set(leads.map((l) => l.service).filter(Boolean));
    return Array.from(set);
  }, [leads]);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesService =
        serviceFilter === "all" || lead.service === serviceFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        String(lead.name || "").toLowerCase().includes(q) ||
        String(lead.phone || "").toLowerCase().includes(q) ||
        String(lead.requirements || "").toLowerCase().includes(q) ||
        String(lead.page_path || "").toLowerCase().includes(q);
      return matchesService && matchesSearch;
    });
  }, [leads, searchTerm, serviceFilter]);

  const todayCount = useMemo(() => {
    const todayIst = new Date().toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
    });
    return leads.filter((l) => {
      try {
        return (
          new Date(l.submitted_at).toLocaleDateString("en-IN", {
            timeZone: "Asia/Kolkata",
          }) === todayIst
        );
      } catch {
        return false;
      }
    }).length;
  }, [leads]);

  const handleExportCsv = () => {
    const headers = ["ID", "Name", "Phone", "Service", "Requirements", "Source", "Page", "Submitted At (IST)"];
    const escapeCsv = (val) => `"${String(val || "").replace(/"/g, '""')}"`;
    const rows = filteredLeads.map((l) =>
      [
        l.id,
        l.name,
        l.phone,
        l.service,
        l.requirements,
        l.source,
        l.page_path,
        formatIstDateTime(l.submitted_at),
      ]
        .map(escapeCsv)
        .join(",")
    );
    const csvContent = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bharat-emergency-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div className="min-h-[75vh] bg-medical-grey flex items-center justify-center px-4 py-16">
        <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-2xl w-full max-w-md border border-gray-100">
          <div className="w-14 h-14 bg-medical-blue text-white rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FaLock size={22} />
          </div>
          <h1 className="text-2xl font-black text-medical-dark text-center mb-2">
            Emergency Dispatch Leads
          </h1>
          <p className="text-sm text-gray-500 text-center mb-6">
            Enter your admin password to view live caller inquiries.
          </p>

          {error && (
            <div className="mb-4 p-3.5 bg-red-50 text-red-700 rounded-xl text-xs font-bold border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin Password"
              required
              autoFocus
              className="w-full px-5 py-4 bg-medical-grey rounded-2xl outline-none focus:ring-2 focus:ring-medical-blue font-medium"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-medical-blue hover:bg-medical-blue-dark text-white rounded-2xl font-black text-base transition-colors disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Unlock Leads Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-medical-grey py-10 md:py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-black text-medical-red uppercase tracking-widest">
              Internal Dispatch Console
            </span>
            <h1 className="text-3xl font-black text-medical-dark">
              Live Emergency Leads
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => fetchLeads(password)}
              disabled={loading}
              className="bg-white hover:bg-gray-50 text-medical-dark border border-gray-200 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm"
            >
              <FaSyncAlt className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
            <button
              onClick={handleExportCsv}
              className="bg-medical-blue hover:bg-medical-blue-dark text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm"
            >
              <FaDownload /> Export CSV
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-50 hover:bg-red-100 text-medical-red px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2"
            >
              <FaSignOutAlt /> Lock
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase mb-1">
              Total Captured Leads
            </p>
            <p className="text-3xl font-black text-medical-dark">{leads.length}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase mb-1">
              Leads Today (IST)
            </p>
            <p className="text-3xl font-black text-medical-red">{todayCount}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm col-span-2 md:col-span-1">
            <p className="text-xs font-bold text-gray-400 uppercase mb-1">
              Showing Filtered
            </p>
            <p className="text-3xl font-black text-medical-blue">
              {filteredLeads.length}
            </p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by phone, caller name, city, or page..."
              className="w-full pl-11 pr-4 py-3 bg-medical-grey rounded-xl outline-none focus:ring-2 focus:ring-medical-blue text-sm font-medium"
            />
          </div>
          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="px-4 py-3 bg-medical-grey rounded-xl outline-none focus:ring-2 focus:ring-medical-blue text-sm font-bold text-medical-dark"
          >
            <option value="all">All Services ({leads.length})</option>
            {uniqueServices.map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
        </div>

        {/* Leads List */}
        {filteredLeads.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl text-center border border-gray-100">
            <p className="text-lg font-bold text-gray-500">
              No leads found matching your filter.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredLeads.map((lead) => {
              const waPhone = sanitizePhoneForWa(lead.phone);
              const waFollowUp = encodeURIComponent(
                `Namaste ${lead.name || ""}, this is Bharat Air Ambulance Dispatch Desk calling regarding your inquiry for ${lead.service || "emergency support"}. How can we help you right now?`
              );

              return (
                <div
                  key={lead.id}
                  className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="bg-medical-red/10 text-medical-red text-xs font-black px-3 py-1 rounded-full">
                        {lead.service || "General Emergency"}
                      </span>
                      <span className="text-xs text-gray-400 font-semibold flex items-center gap-1">
                        <FaClock /> {formatIstDateTime(lead.submitted_at)}
                      </span>
                      {lead.page_path && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded-md font-medium">
                          {lead.page_path}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-baseline gap-3">
                      <h2 className="text-xl font-black text-medical-dark">
                        {lead.name || "Emergency Caller"}
                      </h2>
                      <span className="text-lg font-extrabold text-medical-blue">
                        {lead.phone}
                      </span>
                    </div>

                    {lead.requirements ? (
                      <p className="text-sm text-gray-600 leading-relaxed bg-medical-grey/60 p-3 rounded-xl">
                        {lead.requirements}
                      </p>
                    ) : (
                      <p className="text-xs text-gray-400 italic">
                        Quick callback request (no extra note entered)
                      </p>
                    )}

                    <p className="text-[11px] text-gray-400 font-medium">
                      Source: {lead.source || "Website Form"}
                    </p>
                  </div>

                  {/* 1-Tap Action Buttons */}
                  <div className="flex sm:flex-row gap-3 shrink-0">
                    <a
                      href={`tel:${lead.phone}`}
                      className="flex-1 sm:flex-none bg-medical-red hover:bg-medical-red-dark text-white px-6 py-3.5 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-md transition-transform active:scale-95"
                    >
                      <FaPhoneAlt /> Call Now
                    </a>
                    {waPhone && (
                      <a
                        href={`https://wa.me/${waPhone}?text=${waFollowUp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-none bg-green-600 hover:bg-green-700 text-white px-5 py-3.5 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-md transition-transform active:scale-95"
                      >
                        <FaWhatsapp size={18} /> WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
