import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import {setSelectedCam,
    setSelectedMic,
    setSelectedSpeaker,
    setSoundLevel
} from "../../store/deviceSlice";

import "../../styles/DeviceSettings.scss";
import { MicrophoneSelector } from "./MicrophoneSelector";
import { SpeakerSelector } from "./SpeakerSelector";
import { CameraSelector } from "./CameraSelector";
import { CameraPreview } from "./CameraPreview";
import { SoundLevelMeter } from "./SoundLevelMeter";
import {fetchDevices} from "../../utils/fetchDevices";

export const DeviceSettings: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { mics, speakers, cameras, selectedMic, selectedSpeaker, selectedCam, micsError, soundLevel } =
        useSelector((state: RootState) => state.devices);

    useEffect(() => {
        fetchDevices(dispatch);
        const handler = () => fetchDevices(dispatch);
        navigator.mediaDevices.addEventListener("devicechange", handler);
        return () => navigator.mediaDevices.removeEventListener("devicechange", handler);
    }, []);

    // تحلیل سطح صدا
    useEffect(() => {
        if (!selectedMic) return;
        let rafId: number;
        let streamRef: MediaStream | null = null;

        navigator.mediaDevices.getUserMedia({ audio: { deviceId: selectedMic } })
            .then(stream => {
                streamRef = stream;
                const ctx = new AudioContext();
                const source = ctx.createMediaStreamSource(stream);
                const analyser = ctx.createAnalyser();
                source.connect(analyser);
                const dataArray = new Uint8Array(analyser.frequencyBinCount);

                const tick = () => {
                    analyser.getByteFrequencyData(dataArray);
                    const level = Math.round(dataArray.reduce((a, b) => a + b, 0) / dataArray.length);
                    dispatch(setSoundLevel(level));
                    rafId = requestAnimationFrame(tick);
                };
                tick();
            }).catch(err => console.error(err));

        return () => {
            cancelAnimationFrame(rafId);
            if (streamRef) {
                streamRef.getTracks().forEach(track => track.stop());
            }
        };
    }, [selectedMic, dispatch]);

    return (
        <div className="device-settings p-4 space-y-4">
            <MicrophoneSelector
                mics={mics}
                selectedMic={selectedMic}
                onChange={id => dispatch(setSelectedMic(id))}
                error={micsError}
            />
            <SoundLevelMeter level={soundLevel} />
            <SpeakerSelector
                speakers={speakers}
                selectedSpeaker={selectedSpeaker}
                onChange={id => dispatch(setSelectedSpeaker(id))}
            />
            <CameraSelector
                cameras={cameras}
                selectedCam={selectedCam}
                onChange={id => dispatch(setSelectedCam(id))}
            />
            <CameraPreview />
        </div>
    );
};
