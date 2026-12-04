export interface Prediction {
    date: Date;
    weekday: string;
    snowyay_prediction: number;
    instantweather_prediction: number | null;
    snowdaypredictor_prediction: number | null;
}

export interface WeeklyPredictions {
    location: Location;
    predictions: Prediction[];
}

export interface Location {
    lat: number;
    lon: number;
    name: string;
}

export interface WeatherAlert {
    title: string;
    description: string;
    severity: "advisory" | "watch" | "warning";
    effective: Date;
    expires: Date;
}