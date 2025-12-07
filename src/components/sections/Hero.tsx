"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import {
    fadeInUp,
    staggerContainer,
    revealText,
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
        <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
            {/* Premium Background Effects */}
            <div className="absolute inset-0 bg-radial-glow" />

            {/* Animated Gradient Orbs */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, rgba(255,107,0,0.15) 0%, transparent 70%)",
                    filter: "blur(60px)",
                }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
            <motion.div
                className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, rgba(255,193,7,0.1) 0%, transparent 70%)",
                    filter: "blur(60px)",
                }}
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Main Content */}
            <div className="section-container relative z-10 pt-28 pb-16">
                <motion.div
                    className="text-center max-w-6xl mx-auto"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                >
                    {/* Badge */}
                    <motion.div variants={fadeInUp} className="mb-10">
                        <span className="badge">
                            <Sparkles className="w-4 h-4" />
                            AI-Powered Social Growth Platform
                        </span>
                    </motion.div>

                    {/* Main Heading - Ultra Large */}
                    <motion.h1
                        variants={revealText}
                        className="heading-xl gradient-text text-glow mb-8"
                    >
                        Luminous
                    </motion.h1>

                    {/* Subheading */}
                    <motion.p
                        variants={fadeInUp}
                        className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-white mb-5 tracking-tight"
                    >
                        Social Growth,{" "}
                        <span className="gradient-text">Autopilot Mode</span>
                    </motion.p>

                    {/* Description */}
                    <motion.p
                        variants={fadeInUp}
                        className="text-body max-w-2xl mx-auto mb-12 text-lg"
                    >
                        Transform your social media presence with intelligent automation.
                        Let AI handle the growth while you focus on creating amazing content.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-col sm:flex-row gap-5 justify-center items-center"
                    >
                        <motion.a
                            href="#pricing"
                            className="btn-base btn-primary text-base px-8 py-4 group"
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Get Started Free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </motion.a>

                        <motion.a
                            href="#features"
                            className="btn-base btn-secondary text-base px-8 py-4 group"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Play className="w-5 h-5 fill-current" />
                            View Features
                        </motion.a>
                    </motion.div>

                    {/* Social Proof */}
                    <motion.div
                        variants={fadeInUp}
                        className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8"
                    >
                        <div className="flex -space-x-3">
                            {[
                                "from-orange-500 to-yellow-400",
                                "from-pink-500 to-rose-400",
                                "from-blue-500 to-cyan-400",
                                "from-green-500 to-emerald-400",
                                "from-purple-500 to-violet-400",
                            ].map((gradient, i) => (
                                <motion.div
                                    key={i}
                                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradient} border-2 border-[#030303] flex items-center justify-center text-sm font-bold text-white shadow-lg`}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.8 + i * 0.1 }}
                                >
                                    {String.fromCharCode(65 + i)}
                                </motion.div>
                            ))}
                        </div>
                        <div className="text-center sm:text-left">
                            <p className="text-white font-semibold text-lg">
                                10,000+ <span className="text-white/60 font-normal">creators & businesses</span>
                            </p>
                            <div className="flex items-center gap-1 justify-center sm:justify-start mt-1">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="text-yellow-400">★</span>
                                ))}
                                <span className="text-white/50 text-sm ml-2">4.9/5 rating</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scrolling Marquee - More Premium */}
            <div className="relative py-10 overflow-hidden border-y border-white/[0.03]">
                <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-transparent to-[#030303] z-10 pointer-events-none" />
                <div className="flex animate-marquee">
                    {[...marqueeItems, ...marqueeItems].map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-6 px-10 whitespace-nowrap"
                        >
                            <span className="text-xl font-bold text-white/[0.08] tracking-[0.2em] uppercase">
                                {item}
                            </span>
                            <span className="text-orange-500/50 text-2xl">✦</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.5 }}
            >
                <motion.div
                    className="w-7 h-12 rounded-full border-2 border-white/10 flex justify-center pt-3"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <motion.div
                        className="w-1.5 h-3 bg-gradient-to-b from-orange-500 to-yellow-400 rounded-full"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
