import React, {useEffect, useRef} from "react";
import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../../store";
import {setSelectedCam} from "../../store/deviceSlice";
import {fetchDevices} from "../../utils/fetchDevices";

export const CameraPreview: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const {cameras, selectedCam} = useSelector((state: RootState) => state.devices);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const currentStream = useRef<MediaStream | null>(null);

    useEffect(() => {
        const startCamera = async () => {
            if (!selectedCam) return;
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: {deviceId: selectedCam},
                    audio: false,
                });

                // stop قبلی و جایگزینی stream
                if (currentStream.current) {
                    currentStream.current.getTracks().forEach(track => track.stop());
                }

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.muted = true;
                    videoRef.current.play().catch(console.error);
                }

                currentStream.current = stream;
            } catch (err) {
                const e = err as DOMException;
                if (e.name === "NotAllowedError") {
                    console.warn("❌ دسترسی به دوربین داده نشده");
                } else if (e.name === "NotReadableError") {
                    console.warn("❌ دوربین در دسترس نیست یا توسط برنامه دیگری استفاده می‌شود");
                } else if (e.name === "SecurityError") {
                    console.warn("❌ برای استفاده از دوربین باید HTTPS یا localhost باشد");
                } else {
                    console.warn("❌ خطای دوربین:", err);
                }
            }
        };

        startCamera();

        // fallback اگر دوربین انتخابی موجود نبود
        if (selectedCam && !cameras.find(cam => cam.deviceId === selectedCam) && cameras.length > 0) {
            const fallback = cameras.find(cam => cam.deviceId === "default") || cameras[0];
            dispatch(setSelectedCam(fallback.deviceId));
        }

        // hotplug
        const handler = () => fetchDevices(dispatch);
        navigator.mediaDevices.addEventListener("devicechange", handler);

        return () => {
            if (currentStream.current) {
                currentStream.current.getTracks().forEach(track => track.stop());
                currentStream.current = null;
            }
            navigator.mediaDevices.removeEventListener("devicechange", handler);
        };
    }, [selectedCam, cameras, dispatch]);

    return (
        <div>
            <h2>نمایش تصویر دوربین</h2>
            <video ref={videoRef} autoPlay playsInline muted/>
        </div>
    );
};
