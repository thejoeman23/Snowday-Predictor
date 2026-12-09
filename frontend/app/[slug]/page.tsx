"use client";

import { useParams } from "next/navigation";
import { useState, useEffect, useMemo } from "react";
import * as utils from "@/lib/utils";
import type { WeeklyPredictions } from "@/lib/types";

export default function Home() {
  const { slug: locationSlug } = useParams<{ slug: string }>();
  const [data, setData] = useState<WeeklyPredictions | null>(null);

  const location = useMemo(() => utils.formatLocation(locationSlug), [locationSlug]);

  useEffect(() => {
    if (!location) return;

    const controller = new AbortController();
    fetch(`https://api.snowyay.ca/predict?lat=${location.lat}&lon=${location.lon}`, {
      signal: controller.signal,
    })
      .then(response => {
        if (!response.ok) throw new Error("Prediction request failed");
        return response.json();
      })
      .then(data => {
        if (!controller.signal.aborted) setData(utils.formatPredictions(data, location));
      })
      .catch(error => {
        if (error.name !== "AbortError") console.error(error);
      });

    return () => controller.abort();
  }, [location]);

  if (!location) return <p>City not found.</p>;

  return (
    <div>
      <h1>{location.name}</h1>
      <p>{data?.location === location ? JSON.stringify(data) : "Loading predictions…"}</p>
    </div>
  );
} 

