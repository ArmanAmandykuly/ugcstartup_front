"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAnalytics } from "../../hooks/useAnalytics";
import { api } from "../../lib/api";
import { KPICard } from "../../components/KPICard";
import { GrowthChart } from "../../components/GrowthChart";
import { VideoTable } from "../../components/VideoTable";
import { AdminDrawer } from "../../components/AdminDrawer";

export default function DashboardPage() {
  const router = useRouter();
  const {
    summary,
    creators,
    selectedCreator,
    setSelectedCreator,
    selectedPlatform,
    setSelectedPlatform,
    analytics,
    dailyMetrics,
    loading,
    error,
    refresh,
  } = useAnalytics();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const platforms = [
    { id: undefined, name: "All Platforms" },
    { id: "META", name: "Meta" },
    { id: "TIKTOK", name: "TikTok" },
    { id: "YOUTUBE", name: "YouTube" },
  ];

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-red-100">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Connection Error
          </h2>
          <p className="text-gray-500 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-200">
              U
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">UGC Dynamics</h1>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">
                Analytics OS
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsAdminOpen(true)}
              className="px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 transition-all flex items-center space-x-2 shadow-lg shadow-gray-200"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
              <span>Admin Panel</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-6 py-8 space-y-8">
        {/* Platform Selector Tabs */}
        <div className="flex border-b border-gray-100 overflow-x-auto no-scrollbar">
          {platforms.map((platform) => (
            <button
              key={platform.name}
              onClick={() => setSelectedPlatform(platform.id as any)}
              className={`px-8 py-4 text-sm font-bold uppercase tracking-widest whitespace-nowrap transition-all border-b-2 ${
                selectedPlatform === platform.id
                  ? "text-blue-600 border-blue-600"
                  : "text-gray-400 border-transparent hover:text-gray-600"
              }`}
            >
              {platform.name}
            </button>
          ))}
        </div>

        {/* Global KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title={
              selectedCreator
                ? `${selectedCreator.name} Total Views`
                : "Total System Views"
            }
            value={
              selectedCreator
                ? analytics?.overall_views || 0
                : summary?.total_views || 0
            }
            loading={loading}
            icon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            }
          />
          <KPICard
            title={
              selectedCreator
                ? `${selectedCreator.name} Videos`
                : "Tracked Videos"
            }
            value={
              selectedCreator
                ? analytics?.total_videos || 0
                : summary?.total_videos || 0
            }
            loading={loading}
            icon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                />
              </svg>
            }
          />
          <KPICard
            title="Active Creators"
            value={creators.length}
            loading={loading}
            icon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            }
          />
          <KPICard
            title="Market Share"
            value={
              analytics
                ? `${Math.round((analytics.overall_views / (summary?.total_views || 1)) * 100)}%`
                : "0%"
            }
            loading={loading}
            icon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            }
          />
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-12 gap-8">
          {/* Sidebar / Selector */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
                Select Creator
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCreator(null)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    selectedCreator === null
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                      : "text-gray-600 hover:bg-gray-50 border border-transparent"
                  }`}
                >
                  🌐 All Creators (Global)
                </button>
                <div className="h-px bg-gray-100 my-2" />
                {creators.map((creator) => (
                  <button
                    key={creator.id}
                    onClick={() => setSelectedCreator(creator)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      selectedCreator?.id === creator.id
                        ? "bg-blue-50 text-blue-600 border border-blue-100"
                        : "text-gray-600 hover:bg-gray-50 border border-transparent"
                    }`}
                  >
                    {creator.name}
                  </button>
                ))}
                {creators.length === 0 && !loading && (
                  <p className="text-sm text-gray-400 italic">
                    No creators registered.
                  </p>
                )}
              </div>
            </div>

            {selectedCreator && (
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-xl text-white shadow-xl shadow-blue-100">
                <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-1">
                  Focus Profile
                </p>
                <h4 className="text-xl font-bold mb-4">
                  {selectedCreator.name}
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-blue-200 text-[10px] font-bold uppercase">
                      Total Views
                    </p>
                    <p className="text-lg font-bold">
                      {analytics?.overall_views.toLocaleString() || 0}
                    </p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-[10px] font-bold uppercase">
                      Videos
                    </p>
                    <p className="text-lg font-bold">
                      {analytics?.total_videos || 0}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="col-span-12 lg:col-span-9 space-y-8">
            <GrowthChart data={dailyMetrics} loading={loading} />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">
                  Content Performance
                </h3>
                <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <span>Sorted by Views</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
              <VideoTable
                videos={analytics?.top_videos || []}
                loading={loading}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Admin Drawer */}
      <AdminDrawer
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onCreatorAdded={refresh}
        creators={creators}
      />
    </div>
  );
}
