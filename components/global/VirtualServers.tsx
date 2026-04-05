"use client"

import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import Heading from './Heading';
import { virtualServers } from '@/const/const';

const VirtualServers = ({ title, description }: { title?: string, description?: string }) => {
    const firstRow = virtualServers.slice(0, Math.ceil(virtualServers.length / 2));
    const secondRow = virtualServers.slice(Math.ceil(virtualServers.length / 2));

    const MarqueeRow = ({ items, direction }: { items: typeof virtualServers, direction: 'left' | 'right' }) => {
        return (
            <div className="flex overflow-hidden  select-none">
                <motion.div
                    className="flex sm:gap-4 gap-2 whitespace-nowrap"
                    initial={{ x: direction === 'left' ? 0 : "-50%" }}
                    animate={{ x: direction === 'left' ? "-50%" : 0 }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    {/* Duplicate items for infinite scroll */}
                    {[...items, ...items, ...items, ...items].map((item, index) => (
                        <div
                            key={index}
                            className="bg-[#666666] flex items-center gap-2 sm:gap-3 sm:px-3 sm:py-1 px-2 py-0.5 rounded-sm min-w-[150px] sm:min-w-[200px]"
                        >
                            <div className="w-10 h-10 flex items-center justify-center shrink-0">
                                <Icon icon={item.flag} className="sm:text-3xl text-xl" />
                            </div>
                            <span className="text-white font-medium sm:text-base text-sm leading-none">
                                {item.country}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        );
    };

    return (
        <section className="overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <div className="max-w-350 mx-auto px-4 mb-6 sm:mb-12">
                    <Heading
                        sectionTitle={title || "Virtual Servers All Over World"}
                        titleHighlights={[1]}
                        description={description || "One account gives complete protection and unlimited privacy across all your devices.\n"}
                        align="left"
                        descHighlights={[7, 18]}
                    />
                </div>

                <div className="relative">
                    {/* Gradient Fades for edges */}
                    <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-white to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-white to-transparent z-10 pointer-events-none" />

                    <div className="space-y-4">
                        {/* Top part goes right */}
                        <MarqueeRow items={firstRow} direction="right" />
                        {/* Bottom part goes left */}
                        <MarqueeRow items={secondRow} direction="left" />
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default VirtualServers;
