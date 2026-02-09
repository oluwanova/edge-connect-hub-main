import { useState, useEffect, useCallback } from 'react';

interface Position {
    latitude: number;
    longitude: number;
}

interface GeolocateHook {
    location: Position | null;
    error: string | null;
    isLoading: boolean;
    getCurrentLocation: () => void;
}

export const useGeolocate = (): GeolocateHook => {
    const [location, setLocation] = useState<Position | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const getCurrentLocation = useCallback(() => {
        setIsLoading(true);
        setError(null);

        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser.");
            setIsLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                });
                setIsLoading(false);
            },
            (err) => {
                let errorMessage = "Geolocation failed.";
                switch (err.code) {
                    case err.PERMISSION_DENIED:
                        errorMessage = "User denied the request for Geolocation.";
                        break;
                    case err.POSITION_UNAVAILABLE:
                        errorMessage = "Location information is unavailable.";
                        break;
                    case err.TIMEOUT:
                        errorMessage = "The request to get user location timed out.";
                        break;
                    default:
                        errorMessage = `An unknown error occurred: ${err.message}`;
                }
                setError(errorMessage);
                setIsLoading(false);
            },
            { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
        );
    }, []);

    // Optional: Load location on first component mount
    // useEffect(() => {
    //     getCurrentLocation();
    // }, [getCurrentLocation]);

    return { location, error, isLoading, getCurrentLocation };
};