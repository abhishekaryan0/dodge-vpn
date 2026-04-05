"use client"
import { Icon } from '@iconify/react';

const Loader = () => {
    return (
        <div className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-white">
            <div className="relative flex items-center justify-center">
                {/* Outer Rotating Gradient Ring */}
                <div
                    className="absolute w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-transparent border-t-[#8000ED] border-r-[#FFBCE6]/30 animate-spin"
                    style={{ animationDuration: '3s' }}
                />

                {/* Second Counter-Rotating Ring */}
                <div
                    className="absolute w-20 h-20 sm:w-28 sm:h-28 rounded-full border-4 border-transparent border-b-[#FFBCE6] border-l-[#8000ED]/30 animate-spin"
                    style={{ animationDirection: 'reverse', animationDuration: '2s' }}
                />

                {/* Central Icon with Pulse */}
                <div
                    className="relative z-10 bg-white p-4 rounded-full shadow-lg animate-pulse"
                >
                    <Icon
                        icon="mingcute:safe-lock-line"
                        className="text-[#8000ED] w-10 h-10 sm:w-14 sm:h-14"
                    />
                </div>
            </div>

            {/* Loading Text */}
            <div
                className="mt-8 flex flex-col items-center gap-2"
            >
                <h2 className="text-xl font-semibold bg-clip-text text-transparent bg-linear-to-r from-[#8000ED] to-[#FFBCE6]">
                    DodgeVPN
                </h2>
                <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            className="w-1.5 h-1.5 rounded-full bg-[#8000ED] animate-pulse"
                            style={{ animationDelay: `${i * 0.2}s` }}
                        />
                    ))}
                </div>
                <p className="text-gray-400 text-sm font-medium tracking-wide mt-2">
                    Securing your connection...
                </p>
            </div>
        </div>
    );
};

export default Loader;
