import React from 'react';
import { Icon } from '@iconify/react';

interface ServerCardProps {
    country: string;
    ip: string;
    flagIcon: string;
    isActive?: boolean;
    theme?: 'light' | 'dark';
    className?: string;
}

const ServerCard: React.FC<ServerCardProps> = ({
    country,
    ip,
    flagIcon,
    isActive = false,
    theme = 'light',
    className = ''
}) => {
    const isDark = theme === 'dark';

    return (
        <div className={`
            sm:p-4 p-2 flex items-center gap-3 rounded-lg  justify-between transition-all duration-300
            ${isDark ? 'bg-black/70 ' : 'bg-white  border border-gray-200'}
            ${className}
        `}>
            <div className="flex items-center gap-3">
                <Icon icon={flagIcon} width="   " className="shrink-0 h-6 w-6 sm:h-10 sm:w-10" />
                <div>
                    <p className={`text-[8px] sm:text-sm font-normal ${isDark ? 'text-white' : 'text-gray-800'}`}>
                        {country}
                    </p>
                    <p className="text-[8px] sm:text-[10px] text-[#C2C2C2]">
                        IP: {ip}
                    </p>
                </div>
            </div>

            <div className={`
                w-10 h-5 rounded-full relative cursor-pointer transition-colors duration-300
                ${isDark ? (isActive ? 'bg-[#0099FF]' : 'bg-gray-600') : (isActive ? 'bg-[#0099FF]' : 'bg-gray-200')}
            `}>
                <div className={`
                    absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-300
                    ${isActive ? 'right-1' : 'left-1'}
                `}></div>
            </div>
        </div>
    );
};

export default ServerCard;
