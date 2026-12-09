import type { WeeklyPredictions, Prediction, Location } from "./types";
import { cities } from "./cities";

export function formatPredictions(data: JSON, location: Location): WeeklyPredictions {
    const weeklyPredictions: WeeklyPredictions = {
        location: location,
        predictions: [],
    };

    for (const [key, value] of Object.entries(data)) {
        console.log(`Key: ${key}, Value: ${JSON.stringify(value)}`);
        const day: Date = new Date(value.date);
        day.setHours(24, 0, 0, 0); // Must set the time to 24:00 to avoid timezone issues when converting to local time
        const prediction: Prediction = {
            date: day,
            weekday: day.toLocaleDateString("en-US", { weekday: "long" }),
            snowyay_prediction: value.snowyay_prediction,
            instantweather_prediction: value.instantweather_prediction,
            snowdaypredictor_prediction: value.snowdaypredictor_prediction,
        };
        weeklyPredictions.predictions.push(prediction);
    }

    // Sort predictions by date
    weeklyPredictions.predictions.sort((a, b) => a.date.getTime() - b.date.getTime());

    // Limit to 7 days
    if (weeklyPredictions.predictions.length > 7) {
        weeklyPredictions.predictions = weeklyPredictions.predictions.slice(0, 7);
    }

    return weeklyPredictions;
}

export function citySlug(name: string): string {
    return name.toLowerCase().trim().replace(/\s+/g, "-");
}

export function formatLocation(slug: string): Location | null {
    return cities.find(city => citySlug(city.name) === citySlug(slug)) ?? null;
}
