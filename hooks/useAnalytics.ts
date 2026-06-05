"use client";

import { useState, useEffect } from "react";
import { api } from "../lib/api";
import {
  GlobalSummary,
  Creator,
  CreatorAnalytics,
  DailyMetric,
  Platform,
} from "../types";

export function useAnalytics() {
  const [summary, setSummary] = useState<GlobalSummary | null>(null);
  const [creators, setCreators] = useState<Creator[]>([]);
  const [selectedCreator, _setSelectedCreator] = useState<Creator | null>(null);
  const [selectedPlatform, _setSelectedPlatform] = useState<
    Platform | undefined
  >(undefined);
  const [analytics, setAnalytics] = useState<CreatorAnalytics | null>(null);
  const [dailyMetrics, setDailyMetrics] = useState<DailyMetric[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const setSelectedCreator = (creator: Creator | null) => {
    setLoading(true);
    setAnalytics(null);
    setDailyMetrics([]);
    _setSelectedCreator(creator);
  };

  const setSelectedPlatform = (platform: Platform | undefined) => {
    setLoading(true);
    setSummary(null);
    setAnalytics(null);
    setDailyMetrics([]);
    _setSelectedPlatform(platform);
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      
      const id = selectedCreator ? selectedCreator.id : null;
      const platform = selectedPlatform;

      // Prepare all promises to run in parallel
      const summaryPromise = api.getSummary(platform);
      const creatorsPromise = api.getCreators();
      
      let analyticsPromise;
      let dailyMetricsPromise;

      if (id === null) {
        analyticsPromise = api.getGlobalAnalytics(platform);
        dailyMetricsPromise = api.getGlobalDaily(7, platform);
      } else {
        analyticsPromise = api.getCreatorAnalytics(id, platform);
        dailyMetricsPromise = api.getCreatorDaily(id, 7, platform);
      }

      const [sum, crs, ana, day] = await Promise.all([
        summaryPromise,
        creatorsPromise,
        analyticsPromise,
        dailyMetricsPromise,
      ]);

      setSummary(sum);
      setCreators(crs);
      setAnalytics(ana);
      setDailyMetrics(day);
      setError(null);
    } catch (err: any) {
      console.error("Failed to fetch data:", err);
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedCreator, selectedPlatform]);

  return {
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
    refresh: fetchData,
  };
}
