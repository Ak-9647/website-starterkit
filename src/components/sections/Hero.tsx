"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import {
    fadeInUp,
    staggerContainer,
    revealText,
    viewportConfig,
} from "@/lib/animations";

export default function Hero() {
    const marqueeItems = [
        "SOCIAL REACH",
        "AUTOMATED GROWTH",
        "VIRAL RESULTS",
        "AI POWERED",
        "REAL ENGAGEMENT",
        "SMART ANALYTICS",
    ];

    return (
        <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-radial-glow">
            {/* Gradient Orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Main Content */}
            <div className="section-container relative z-10 pt-24 pb-12">
                <motion.div
                    className="text-center max-w-5xl mx-auto"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                >
                    {/* Badge */}
                    <motion.div variants={fadeInUp} className="mb-8">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-white/80">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                            AI-Powered Social Growth Platform
                        </span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        variants={revealText}
                        className="heading-xl gradient-text text-glow mb-6"
                    >
                        Luminous
                    </motion.h1>

                    {/* Subheading */}
                    <motion.p
                        variants={fadeInUp}
                        className="text-2xl md:text-3xl lg:text-4xl font-medium text-white/90 mb-4"
                    >
                        Social Growth, <span className="gradient-text">Autopilot Mode</span>
                    </motion.p>

                    {/* Description */}
                    <motion.p
                        variants={fadeInUp}
                        className="text-body max-w-2xl mx-auto mb-10"
                    >
                        Transform your social media presence with intelligent automation.
                        Let AI handle the growth while you focus on creating amazing content.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <motion.a
                            href="#pricing"
                            className="btn-base btn-primary group"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Get Started Free
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </motion.a>

                        <motion.a
                            href="#features"
                            className="btn-base btn-secondary group"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Play className="w-4 h-4" />
                            View Features
                        </motion.a>
                    </motion.div>

                    {/* Social Proof */}
                    <motion.div
                        variants={fadeInUp}
                        className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/60"
                    >
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div
                                    key={i}
                                    className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 border-2 border-black/50 flex items-center justify-center text-xs font-medium text-black"
                                >
                                    {String.fromCharCode(64 + i)}
                                </div>
                            ))}
                        </div>
                        <span>
                            Trusted by <strong className="text-white">10,000+</strong> creators
                            & businesses
                        </span>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scrolling Marquee */}
            <div className="relative py-8 overflow-hidden border-y border-white/5">
                <div className="flex animate-marquee">
                    {[...marqueeItems, ...marqueeItems].map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-4 px-8 whitespace-nowrap"
                        >
                            <span className="text-lg font-semibold text-white/20 tracking-widest">
                                {item}
                            </span>
                            <span className="text-orange-500">•</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.5 }}
            >
                <motion.div
                    className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2"
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <div className="w-1 h-2 bg-orange-500 rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    );
}
