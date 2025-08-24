import React from "react";
import type { MediaDevice } from "./types.ts";

interface Props {
    cameras: MediaDevice[];
    selectedCam: string;
    onChange: (id: string) => void;
}

export const CameraSelector: React.FC<Props> = ({ cameras, selectedCam, onChange }) => (
    <div>
        <h2>ورودی تصویر</h2>
        <select value={selectedCam} onChange={e => onChange(e.target.value)}>
            {cameras.map(cam => (
                <option key={cam.deviceId} value={cam.deviceId}>
                    {cam.label || "Camera (Permission Required)"}
                </option>
            ))}
        </select>
    </div>
);
