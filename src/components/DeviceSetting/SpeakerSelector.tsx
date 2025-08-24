import React, { useEffect, useRef } from "react";
import type { MediaDevice } from "./types.ts";
import { RxSpeakerLoud } from "react-icons/rx";

interface Props {
    speakers: MediaDevice[];
    selectedSpeaker: string;
    onChange: (id: string) => void;
}

declare global {
    interface HTMLMediaElement {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        setSinkId?(sinkId: string): Promise<void>;
    }
}

export const SpeakerSelector: React.FC<Props> = ({ speakers, selectedSpeaker, onChange }) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // fallback اگر اسپیکر انتخابی در لیست نباشد
    useEffect(() => {
        if (speakers.length === 0) return;
        if (!speakers.find(sp => sp.deviceId === selectedSpeaker)) {
            onChange(speakers[0].deviceId);
        }
    }, [speakers, selectedSpeaker, onChange]);

    // تنظیم خروجی صدا
    useEffect(() => {
        if (!audioRef.current || !audioRef.current.setSinkId) return;
        if (selectedSpeaker) {
            audioRef.current.setSinkId(selectedSpeaker).catch(err => {
                console.error("خطا در تنظیم خروجی صدا:", err);
            });
        }
    }, [selectedSpeaker]);

    const playTestSound = () => {
        if (!audioRef.current) return;
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(err => console.error("خطا در پخش صدای تست:", err));
    };

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h2>خروجی صدا</h2>
                <button className="voiceBtn" onClick={playTestSound} aria-label="تست اسپیکر">
                    <RxSpeakerLoud size={20} />
                </button>
            </div>

            <audio ref={audioRef} src="./test.wav" preload="auto" />

            <select value={selectedSpeaker} onChange={e => onChange(e.target.value)} aria-label="انتخاب اسپیکر">
                {speakers.map(sp => (
                    <option key={sp.deviceId} value={sp.deviceId}>
                        {sp.label || "Speaker (Permission Required)"}
                    </option>
                ))}
            </select>
        </div>
    );
};
