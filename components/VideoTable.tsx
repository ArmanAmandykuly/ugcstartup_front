import React from "react";
import { VideoMetricDetail } from "../types";

interface VideoTableProps {
  videos: VideoMetricDetail[];
  loading?: boolean;
}

export const VideoTable: React.FC<VideoTableProps> = ({ videos, loading }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden animate-pulse">
        <div className="h-12 bg-gray-50 border-b border-gray-100"></div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 border-b border-gray-50 mx-4"></div>
        ))}
      </div>
    );
  }

  const getPlatformBadge = (url: string) => {
    const isTikTok = url.includes("tiktok.com");
    const isYoutube = url.includes("youtube.com") || url.includes("youtu.be");
    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-semibold ${
          isTikTok
            ? "bg-black text-white"
            : isYoutube
              ? "bg-red-500 text-white"
              : "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
        }`}
      >
        {isTikTok ? "TikTok" : isYoutube ? "YouTube" : "Meta"}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Video Content
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Platform
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                Total Views
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                Likes
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                Velocity
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {videos.map((video, idx) => (
              <tr
                key={video.id}
                className={`hover:bg-gray-50 transition-colors ${idx === 0 ? "bg-blue-50/30" : ""}`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-16 bg-gray-200 rounded-md overflow-hidden flex-shrink-0">
                      {/* Placeholder for actual thumbnail */}
                      <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center text-gray-400">
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-blue-600 hover:underline line-clamp-1"
                      >
                        Video #{video.id}
                      </a>
                      <p className="text-xs text-gray-400">
                        Posted {new Date(video.posted_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">{getPlatformBadge(video.url)}</td>
                <td className="px-6 py-4 text-right">
                  <span className="text-sm font-bold text-gray-900">
                    {video.views.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-sm text-gray-600">
                    {(video.likes || 0).toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div
                    className={`text-sm font-medium flex items-center justify-end ${
                      (video.velocity || 0) > 0
                        ? "text-green-600"
                        : "text-gray-400"
                    }`}
                  >
                    {(video.velocity || 0) > 0 && (
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 10l7-7m0 0l7 7m-7-7v18"
                        />
                      </svg>
                    )}
                    {Math.round(video.velocity || 0)}/hr
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {videos.length === 0 && (
        <div className="p-12 text-center">
          <p className="text-gray-400">No videos tracked yet.</p>
        </div>
      )}
    </div>
  );
};
