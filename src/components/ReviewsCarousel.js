"use client";
import { useState, useRef, useEffect } from "react";
import { motion, useAnimation, useMotionValue } from "framer-motion";
import { Star, Quote } from "lucide-react";
import businessInfo from "@/data/businessInfo.json";

export default function ReviewsCarousel() {
    const [width, setWidth] = useState(0);
    const carousel = useRef();
    const controls = useAnimation();
    const [isHovered, setIsHovered] = useState(false);

    // Duplicate items for infinite loop
    const items = [...businessInfo.reviews, ...businessInfo.reviews, ...businessInfo.reviews, ...businessInfo.reviews];

    useEffect(() => {
        if (carousel.current) {
            setWidth(carousel.current.scrollWidth / 4);
        }
    }, []);

    useEffect(() => {
        if (width > 0 && !isHovered) {
            controls.start({
                x: -width,
                transition: {
                    duration: 10, // Faster speed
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
        <div className="w-full overflow-hidden py-10">
            <motion.div
                className="overflow-hidden"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
            >
                <motion.div
                    ref={carousel}
                    animate={controls}
                    className="flex gap-6 px-4 md-px-20 w-max"
                >
                    {items.map((review, idx) => (
                        <ReviewCard key={idx} review={review} />
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
}

function ReviewCard({ review }) {
    return (
        <motion.div
            className="min-w-400px md:min-w-500px glass-panel p-8 rounded-3xl border border-white-10 relative overflow-hidden group flex flex-col justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            {/* Background Blur/Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none group-hover-bg-secondary-20 transition-colors" />

            <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                    <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`w-4 h-4 ${i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-600"}`}
                            />
                        ))}
                    </div>
                    <Quote className="w-8 h-8 text-white-10" />
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                    "{review.text}"
                </p>

                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white-5">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                        {review.author.charAt(0)}
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-sm">{review.author}</h4>
                        <p className="text-xs text-gray-500">{review.date}</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
