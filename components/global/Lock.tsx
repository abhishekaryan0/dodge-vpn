import React from 'react';
import Image from 'next/image';

interface LockProps {
    className?: string;
    isOpen?: boolean;
}

const Lock: React.FC<LockProps> = ({ className = "", isOpen = true }) => {
    return (
        <div className={`flex flex-col items-center gap-4 sm:gap-6 ${className}`}>
            {/* Lock Arch */}
            <div className={`
                sm:w-18 w-10 sm:h-14 h-7  border-10  border-[#D1B1FF] border-b-transparent border-b-0 rounded-t-full relative -mb-4 mr-1 
                ${isOpen ? 'rotate-[4deg]' : 'rotate-2'}
            `}>
            </div>

            {/* Lock Body */}
            <div className="bg-white px-4 sm:px-6 py-2 sm:py-3 rounded-b-full shadow-purple-400 shadow-md flex items-center justify-center border-b-2 border-gray-50">
                <div className="relative flex items-center justify-center">
                    {/* Glow effect behind shield */}
                    <div className="absolute inset-0 bg-purple-50 rounded-full blur-xl opacity-50" />
                    <div className="relative border sm:border-2 border-purple-50 shadow-xs p-1 sm:p-3 rounded-full">
                        <Image
                            src="/global/lock.png"
                            alt="Lock Icon"
                            width={40}
                            height={45}
                            className="object-contain filter brightness-110 sm:w-8 w-4"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Lock;
