import React, { useState, useEffect, useRef } from "react";

const Stopwatch: React.FC = () => {
    const [isRunning, setIsRunning] = useState<boolean>(false);
    const [elapsedTime, setElapsedTime] = useState<number>(0);
    const intervalIdRef = useRef<number | null>(null);
    const startTimeRef = useRef<number>(0);

    useEffect(() => {
        if (isRunning) {
            intervalIdRef.current = window.setInterval(() => {
                setElapsedTime(Date.now() - startTimeRef.current);
            }, 10);
        }

        return () => {
            if (intervalIdRef.current !== null) {
                clearInterval(intervalIdRef.current);
            }
        };
    }, [isRunning]);

    function start(): void {
        setIsRunning(true);
        startTimeRef.current = Date.now() - elapsedTime;
    }

    function stop(): void {
        setIsRunning(false);
    }

    function reset(): void {
        setIsRunning(false);
        setElapsedTime(0);
    }

    function formatTime(): string {
        let hours: number | string = Math.floor(elapsedTime / (1000 * 60 * 60));
        let minutes: number | string = Math.floor((elapsedTime / (1000 * 60)) % 60);
        let seconds: number | string = Math.floor((elapsedTime / 1000) % 60);
        let milliseconds: number | string = Math.floor((elapsedTime % 1000) / 10);

        hours = String(hours).padStart(2, "0");
        minutes = String(minutes).padStart(2, "0");
        seconds = String(seconds).padStart(2, "0");
        milliseconds = String(milliseconds).padStart(2, "0");

        return `${hours}:${minutes}:${seconds}.${milliseconds}`;
    }

    return (
        <div className="stopwatch">
            <div className="display">{formatTime()}</div>
            <div className="controls">
                <button onClick={start} className="start-button">
                    Start
                </button>
                <button onClick={stop} className="stop-button">
                    Stop
                </button>
                <button onClick={reset} className="reset-button">
                    Reset
                </button>
            </div>
        </div>
    );
};

export default Stopwatch;
