import React from 'react';
import ServerCard from './ServerCard';

interface Server {
    country: string;
    ip: string;
    flag: string;
    theme: string;
    active: boolean;
}

interface ServerCarouselProps {
    servers: Server[];
    className?: string;
}

const ServerCarousel: React.FC<ServerCarouselProps> = ({ servers, className = "" }) => {
    return (
        <div className={`w-full snap-y  overflow-y-auto scrollbar-hide max-h-[45px] sm:max-h-[70px] ${className}`}>
            {servers.map((server, idx) => (
                <div key={idx} className="snap-start  snap-always w-full min-h-[45px] sm:min-h-[70px] flex items-center">
                    <ServerCard
                        country={server.country}
                        ip={server.ip}
                        flagIcon={server.flag}
                        theme={server.theme as 'light' | 'dark'}
                        isActive={server.active}
                        className="w-full"
                    />
                </div>
            ))}
        </div>
    );
};

export default ServerCarousel;
