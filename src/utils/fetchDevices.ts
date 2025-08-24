import type {MediaDevice} from "../components/DeviceSetting/types.ts";
import {setDevices, setMicsError} from "../store/deviceSlice.ts";

// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
export async function fetchDevices(dispatch: Function) {
    try {
        try {
            await navigator.mediaDevices.getUserMedia({ audio: true });
        } catch (err) {
            const e = err as DOMException;
            throw new Error(
                e.name === 'NotAllowedError'
                    ? 'اجازه دسترسی به میکروفن داده نشد'
                    : e.name === 'NotReadableError'
                        ? 'میکروفن توسط برنامه‌ی دیگری استفاده می‌شود'
                        : 'میکروفنی یافت نشد'
            );
        }

        try {
            await navigator.mediaDevices.getUserMedia({ video: true });
        } catch { /* ignore */ }

        const devices = await navigator.mediaDevices.enumerateDevices();
        const mapDevice = (d: MediaDeviceInfo): MediaDevice => ({
            deviceId: d.deviceId,
            kind: d.kind as 'audioinput' | 'audiooutput' | 'videoinput',
            label: d.label || 'Unknown Device',
        });

        dispatch(setDevices({
            mics: devices.filter(d => d.kind === 'audioinput').map(mapDevice),
            speakers: devices.filter(d => d.kind === 'audiooutput').map(mapDevice),
            cameras: devices.filter(d => d.kind === 'videoinput').map(mapDevice),
        }));
    } catch (err: unknown) {
        if (err instanceof Error) {
            dispatch(setMicsError(err.message));
        } else if (typeof err === "string") {
            dispatch(setMicsError(err));
        } else {
            dispatch(setMicsError("خطا در بارگذاری دستگاه‌ها"));
        }
    }
}