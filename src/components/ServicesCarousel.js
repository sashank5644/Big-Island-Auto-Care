"use client";
import { useState, useRef, useEffect } from "react";
import { motion, useAnimation, useMotionValue } from "framer-motion";
import { ChevronDown, Clock, Sparkles } from "lucide-react";
import businessInfo from "@/data/businessInfo.json";

export default function ServicesCarousel() {
    const [width, setWidth] = useState(0);
    const carousel = useRef();
    const controls = useAnimation();
    const x = useMotionValue(0);
    const [isHovered, setIsHovered] = useState(false);

    // Duplicate items for infinite loop
    const items = [...businessInfo.services, ...businessInfo.services];

    useEffect(() => {
        if (carousel.current) {
            // Calculate width of one set of items (half the total scroll width)
            // We assume the gap is consistent. 
            // Total scrollWidth includes the gap between the two sets.
            setWidth(carousel.current.scrollWidth / 2);
        }
    }, []);

    useEffect(() => {
        if (width > 0 && !isHovered) {
            controls.start({
                x: -width,
                transition: {
                    duration: 25,
                    ease: "linear",
                    repeat: Infinity,
                    repeatType: "loop",
                },
            });
        } else {
            controls.stop();
        }
    }, [width, isHovered, controls]);

    return (
        <div className="w-full overflow-hidden">
            <motion.div
                className="overflow-hidden"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
            >
                <motion.div
                    ref={carousel}
                    animate={controls}
                    className="flex gap-6 px-4 md-px-20 py-10 w-max"
                >
                    {items.map((category, idx) => (
                        <ServiceCard key={idx} category={category} />
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
}

function ServiceCard({ category }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            className="min-w-300 md:min-w-350 glass-panel p-6 rounded-3xl border border-white-10 relative overflow-hidden group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            {/* Background Blur/Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none group-hover-bg-primary-20 transition-colors" />

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{category.category}</h3>
                    <Sparkles className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors" />
                </div>

                <div className="space-y-4">
                    {/* Show first 2 items as preview */}
                    {category.items.slice(0, 2).map((service, idx) => (
                        <div key={idx} className="border-b border-white-5 pb-3 last-border-0">
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="font-medium text-sm text-gray-200">{service.name}</h4>
                                {service.price && (
                                    <span className="text-primary text-sm font-bold ml-2">{service.price}</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    className="overflow-hidden"
                >
                    <div className="space-y-4 pt-4 border-t border-white-5 mt-4">
                        {category.items.slice(2).map((service, idx) => (
                            <div key={idx} className="border-b border-white-5 pb-3 last-border-0">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-medium text-sm text-gray-200">{service.name}</h4>
                                    {service.price && (
                                        <span className="text-primary text-sm font-bold ml-2">{service.price}</span>
                                    )}
                                </div>
                                {service.description && (
                                    <p className="text-xs text-gray-500 mb-1">{service.description}</p>
                                )}
                                {service.duration && (
                                    <div className="flex items-center gap-1 text-xs text-gray-600">
                                        <Clock className="w-3 h-3" />
                                        <span>{service.duration}</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </motion.div>

                {category.items.length > 2 && (
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="w-full mt-6 flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white transition-colors py-2 rounded-xl hover:bg-white-5"
                    >
                        {isOpen ? "Show Less" : `View All (${category.items.length})`}
                        <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                        >
                            <ChevronDown className="w-4 h-4" />
                        </motion.div>
                    </button>
                )}
            </div>
        </motion.div>
    );
}
