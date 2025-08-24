export interface MediaDevice {
    deviceId: string;
    kind: "audioinput" | "audiooutput" | "videoinput";
    label: string;
}