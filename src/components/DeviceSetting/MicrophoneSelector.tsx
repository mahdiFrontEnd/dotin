import React from "react";
import type { MediaDevice } from "./types.ts";

interface Props {
    mics: MediaDevice[];
    selectedMic: string;
    onChange: (id: string) => void;
    error?: string | null;
}

export const MicrophoneSelector: React.FC<Props> = ({ mics, selectedMic, onChange, error }) => (
    <div>
        <h2>ورودی صدا</h2>
        {mics.length ? (
            <select value={selectedMic} onChange={e => onChange(e.target.value)}>
                {mics.map(mic => (
                    <option key={mic.deviceId} value={mic.deviceId}>
                        {mic.label || "Microphone (Permission Required)"}
                    </option>
                ))}
            </select>
        ) : <p className="error">{error}</p>}
    </div>
);
