import React from "react";

interface Props {
    level: number; // 0 تا 255
}

const SoundLevelMeterComponent: React.FC<Props> = ({ level }) => {
    const percentage = Math.round(Math.min(Math.max((level / 255) * 100, 0), 100));

    return (
        <div
            style={{
                width: "100%",
                height: "4px",
                backgroundColor: "#000",
                borderRadius: "10px",
                overflow: "hidden",
            }}
        >
            <div
                style={{
                    width: `${percentage}%`,
                    height: "100%",
                    backgroundColor: "var(--themeColor)",
                    transition: "width 0.1s ease-in-out",
                }}
            />
        </div>
    );
};

export const SoundLevelMeter = React.memo(SoundLevelMeterComponent);
