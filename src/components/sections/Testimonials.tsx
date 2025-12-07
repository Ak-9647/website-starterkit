"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";

const testimonials = [
    {
        name: "Sarah Chen",
        role: "Content Creator",
        avatar: "SC",
        content:
            "Luminous completely transformed my social media game. I went from 5k to 50k followers in just 3 months. The AI knows exactly when and what to post!",
        rating: 5,
        stats: { followers: "50K+", growth: "900%" },
    },
    {
        name: "Marcus Johnson",
        role: "E-commerce Founder",
        avatar: "MJ",
        content:
            "The ROI on Luminous is incredible. Our social traffic increased by 400% and we've seen a direct impact on sales. Best investment we've made.",
        rating: 5,
        stats: { followers: "120K+", growth: "400%" },
    },
    {
        name: "Emily Rodriguez",
        role: "Marketing Director",
        avatar: "ER",
        content:
            "Managing 15 client accounts used to be a nightmare. Now with Luminous, I handle it all in an hour a day. The AI automation is pure magic.",
        rating: 5,
        stats: { followers: "1M+", growth: "650%" },
    },
    {
        name: "David Kim",
        role: "Startup CEO",
        avatar: "DK",
        content:
            "We launched our product with zero social following. Luminous helped us build an engaged community of 25k in just 8 weeks. Absolutely essential.",
        rating: 5,
        stats: { followers: "25K+", growth: "∞" },
    },
];

const logos = [
    "TechCorp",
    "MediaFlow",
    "GrowthLabs",
    "Viral.io",
    "ContentPro",
    "ScaleUp",
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prev = () => {
        setCurrentIndex(
            (prev) => (prev - 1 + testimonials.length) % testimonials.length
        );
    };

    return (
        <section className="py-24 relative" id="testimonials">
            <div className="section-container">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    <motion.span
                        variants={fadeInUp}
                        className="inline-block px-4 py-1.5 rounded-full glass text-sm text-orange-400 mb-4"
                    >
                        Testimonials
                    </motion.span>
                    <motion.h2 variants={fadeInUp} className="heading-lg mb-4">
                        Loved by <span className="gradient-text">Creators Worldwide</span>
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="text-body max-w-2xl mx-auto">
                        Join thousands of creators and businesses who have transformed their
                        social media presence with Luminous.
                    </motion.p>
                </motion.div>

                {/* Testimonial Carousel */}
                <motion.div
                    className="max-w-4xl mx-auto"
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    <div className="relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.3 }}
                                className="glass-strong rounded-3xl p-8 md:p-12"
                            >
                                {/* Quote Icon */}
                                <Quote className="w-12 h-12 text-orange-500/30 mb-6" />

                                {/* Content */}
                                <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
                                    &ldquo;{testimonials[currentIndex].content}&rdquo;
                                </p>

                                {/* Author */}
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center text-lg font-bold text-black">
                                            {testimonials[currentIndex].avatar}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-semibold text-white">
                                                {testimonials[currentIndex].name}
                                            </h4>
                                            <p className="text-white/60">
                                                {testimonials[currentIndex].role}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Stats */}
                                    <div className="flex gap-8">
                                        <div>
                                            <p className="text-2xl font-bold gradient-text">
                                                {testimonials[currentIndex].stats.followers}
                                            </p>
                                            <p className="text-sm text-white/50">Followers</p>
                                        </div>
                                        <div>
                                            <p className="text-2xl font-bold text-green-400">
                                                {testimonials[currentIndex].stats.growth}
                                            </p>
                                            <p className="text-sm text-white/50">Growth</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Rating */}
                                <div className="flex gap-1 mt-6">
                                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className="w-5 h-5 fill-amber-400 text-amber-400"
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation */}
                        <div className="flex justify-center gap-4 mt-8">
                            <motion.button
                                onClick={prev}
                                className="p-3 rounded-full glass hover:bg-white/10 transition-colors"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </motion.button>

                            {/* Dots */}
                            <div className="flex items-center gap-2">
                                {testimonials.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentIndex(index)}
                                        className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                                ? "w-8 bg-orange-500"
                                                : "bg-white/20 hover:bg-white/40"
                                            }`}
                                    />
                                ))}
                            </div>

                            <motion.button
                                onClick={next}
                                className="p-3 rounded-full glass hover:bg-white/10 transition-colors"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <ChevronRight className="w-5 h-5" />
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                {/* Logos */}
                <motion.div
                    className="mt-20"
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    <p className="text-center text-sm text-white/40 mb-8">
                        Trusted by leading brands and agencies
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                        {logos.map((logo) => (
                            <div
                                key={logo}
                                className="text-xl md:text-2xl font-bold text-white/20 hover:text-white/40 transition-colors cursor-default"
                            >
                                {logo}
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
