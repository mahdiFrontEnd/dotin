import React, {useEffect, useRef} from "react";
import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../../store";
import {setSelectedCam} from "../../store/deviceSlice";
import {fetchDevices} from "../../utils/fetchDevices";

export const CameraPreview: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const {cameras, selectedCam} = useSelector((state: RootState) => state.devices);
    const videoRef = useRef<HTMLVideoElement | null>(null);

    useEffect(() => {
        const startCamera = async () => {
            if (!selectedCam) return;

            try {
                // قطع جریان قبلی
                if (videoRef.current?.srcObject) {
                    (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
                }

                const stream = await navigator.mediaDevices.getUserMedia({
                    video: {deviceId: selectedCam},
                    audio: false // preview بدون صدا
                });

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.muted = true; // mute
                    videoRef.current.play().catch(console.error);
                }
            } catch (err) {
                const e = err as DOMException;
                if (e.name === "NotAllowedError") {
                    console.warn("دسترسی به دوربین داده نشده");
                } else if (e.name === "NotReadableError") {
                    console.warn("دوربین در دسترس نیست یا توسط برنامه دیگری استفاده می‌شود");
                } else {
                    console.warn("خطای دوربین:", err);
                }
            }
        };

        startCamera();

        // fallback خودکار اگر دوربین انتخاب شده موجود نباشد
        if (selectedCam && !cameras.find(cam => cam.deviceId === selectedCam) && cameras.length > 0) {
            dispatch(setSelectedCam(cameras[0].deviceId));
        }

        // listener برای تغییرات device (disconnect یا وصل شدن دوربین جدید)
        const handler = () => fetchDevices(dispatch);
        navigator.mediaDevices.addEventListener("devicechange", handler);

        return () => {
            if (videoRef.current?.srcObject) {
                (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
            }
            navigator.mediaDevices.removeEventListener("devicechange", handler);
        };
    }, [selectedCam, cameras, dispatch]);

    return (
        <div>
            <h2>نمایش تصویر دوربین</h2>
            <video ref={videoRef} autoPlay playsInline/>
        </div>
    );
};
