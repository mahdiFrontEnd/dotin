import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { MediaDevice } from "../components/DeviceSetting/types.ts";

interface DeviceState {
    mics: MediaDevice[];
    speakers: MediaDevice[];
    cameras: MediaDevice[];
    selectedMic: string;
    selectedSpeaker: string;
    selectedCam: string;
    micsError: string | null;
    soundLevel: number;
}

const initialState: DeviceState = {
    mics: [],
    speakers: [],
    cameras: [],
    selectedMic: localStorage.getItem('selectedMic') || '',
    selectedSpeaker: localStorage.getItem('selectedSpeaker') || '',
    selectedCam: localStorage.getItem('selectedCam') || '',
    micsError: null,
    soundLevel: 0,
};

const deviceSlice = createSlice({
    name: 'devices',
    initialState,
    reducers: {
        setSelectedMic(state, action: PayloadAction<string>) {
            state.selectedMic = action.payload;
            localStorage.setItem('selectedMic', action.payload);
        },
        setSelectedSpeaker(state, action: PayloadAction<string>) {
            state.selectedSpeaker = action.payload;
            localStorage.setItem('selectedSpeaker', action.payload);
        },
        setSelectedCam(state, action: PayloadAction<string>) {
            state.selectedCam = action.payload;
            localStorage.setItem('selectedCam', action.payload);
        },
        setSoundLevel(state, action: PayloadAction<number>) {
            state.soundLevel = action.payload;
        },
        setMicsError(state, action: PayloadAction<string | null>) {
            state.micsError = action.payload;
        },
        setDevices(state, action: PayloadAction<{ mics: MediaDevice[]; speakers: MediaDevice[]; cameras: MediaDevice[] }>) {
            state.mics = action.payload.mics;
            state.speakers = action.payload.speakers;
            state.cameras = action.payload.cameras;
            state.micsError = null;

            // fallback خودکار اگر selectedMic در لیست جدید نیست
            if (state.mics.length > 0 && !state.mics.find(m => m.deviceId === state.selectedMic)) {
                state.selectedMic = state.mics[0].deviceId;
                localStorage.setItem('selectedMic', state.selectedMic);
            }
        },
    },
});

export const {
    setSelectedMic,
    setSelectedSpeaker,
    setSelectedCam,
    setSoundLevel,
    setMicsError,
    setDevices,
} = deviceSlice.actions;

export default deviceSlice.reducer;