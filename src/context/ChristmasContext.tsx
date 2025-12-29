"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface ChristmasContextType {
    isChristmasMode: boolean;
    disableChristmasMode: () => void;
}

const ChristmasContext = createContext<ChristmasContextType | undefined>(undefined);

export function ChristmasProvider({ children }: { children: ReactNode }) {
    const [isChristmasMode, setIsChristmasMode] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Check if we are past the target date (Jan 1, 2026)
        const targetDate = new Date("2026-01-01T00:00:00");
        if (new Date() >= targetDate) {
            setIsChristmasMode(false);
        }
    }, []);

    const disableChristmasMode = () => {
        setIsChristmasMode(false);
    };

    if (!mounted) {
        return null;
    }

    return (
        <ChristmasContext.Provider value={{ isChristmasMode, disableChristmasMode }}>
            {children}
        </ChristmasContext.Provider>
    );
}

export function useChristmas() {
    const context = useContext(ChristmasContext);
    if (context === undefined) {
        throw new Error("useChristmas must be used within a ChristmasProvider");
    }
    return context;
}
