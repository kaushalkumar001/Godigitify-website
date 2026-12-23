"use client";

import React, { useCallback, useEffect, useState } from "react";
import { INSIGHTS, type Insight } from "../insightsData";
import InsightsOpening from "./InsightsOpening";
import InsightsLibrary from "./InsightsLibrary";
import InsightReader from "./InsightReader";

const fromUrl = () => INSIGHTS.find((i) => i.id === new URLSearchParams(window.location.search).get("read")) ?? null;

/** Holds the open piece and keeps it in the address (?read=id), so it can be shared and Back closes it. */
export default function InsightsExperience() {
  const [reading, setReading] = useState<Insight | null>(null);

  useEffect(() => {
    const sync = () => setReading(fromUrl());
    const frame = requestAnimationFrame(sync);
    window.addEventListener("popstate", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const open = useCallback((item: Insight) => {
    const url = `/insights?read=${item.id}`;
    if (new URLSearchParams(window.location.search).has("read")) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
    setReading(item);
  }, []);

  const close = useCallback(() => {
    window.history.replaceState(null, "", "/insights");
    setReading(null);
  }, []);

  return (
    <>
      <InsightsOpening onOpen={open} />
      <InsightsLibrary onOpen={open} />
      <InsightReader item={reading} onClose={close} onOpen={open} />
    </>
  );
}
