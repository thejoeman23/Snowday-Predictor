"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import * as utils from "@/lib/utils";
import { WeeklyPredictions } from "@/lib/types";

const url = 'http://localhost:8080/predict'

export default function Home() {
  const { slug: locationSlug } = useParams<{ slug: string }>();
  const [data, setData] = useState<WeeklyPredictions | null>(null);

  useEffect(() => {
    // Fetch data
    fetch('https://api.snowyay.ca/predict?lat=44.56&lon=-80.93')
      .then(response => response.json())
      .then(data => setData(utils.formatPredictions(data, { lat: 44.56, lon: -80.93, name: locationSlug })));
  }, []);

  return (
    <div>
      <h1>{locationSlug}</h1>
      <p>{JSON.stringify(data)}</p>
    </div>
  );
} 

