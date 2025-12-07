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
            {/* Dynamic Lava/Flowing Background */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Main flowing gradient blob */}
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px]"
                    style={{
                        background: `
              radial-gradient(ellipse at 30% 30%, rgba(255, 107, 0, 0.4) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 60%, rgba(255, 149, 0, 0.3) 0%, transparent 45%),
              radial-gradient(ellipse at 40% 80%, rgba(255, 193, 7, 0.25) 0%, transparent 40%)
            `,
                        filter: "blur(60px)",
                    }}
                    animate={{
                        rotate: [0, 360],
                        scale: [1, 1.1, 0.95, 1.05, 1],
                    }}
                    transition={{
                        rotate: { duration: 60, repeat: Infinity, ease: "linear" },
                        scale: { duration: 15, repeat: Infinity, ease: "easeInOut" },
                    }}
                />

                {/* Flowing lava stream 1 */}
                <motion.div
                    className="absolute w-[600px] h-[300px] rounded-full"
                    style={{
                        background: "linear-gradient(135deg, rgba(255, 107, 0, 0.5) 0%, rgba(255, 69, 0, 0.3) 50%, transparent 100%)",
                        filter: "blur(80px)",
                        top: "20%",
                        left: "-10%",
                    }}
                    animate={{
                        x: [0, 400, 200, 500, 0],
                        y: [0, 100, -50, 150, 0],
                        scale: [1, 1.3, 0.9, 1.2, 1],
                        opacity: [0.6, 0.9, 0.5, 0.8, 0.6],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                {/* Flowing lava stream 2 */}
                <motion.div
                    className="absolute w-[500px] h-[400px] rounded-full"
                    style={{
                        background: "linear-gradient(225deg, rgba(255, 193, 7, 0.4) 0%, rgba(255, 140, 0, 0.3) 50%, transparent 100%)",
                        filter: "blur(70px)",
                        bottom: "10%",
                        right: "-5%",
                    }}
                    animate={{
                        x: [0, -300, -100, -400, 0],
                        y: [0, -80, 60, -120, 0],
                        scale: [1, 1.2, 0.85, 1.15, 1],
                        opacity: [0.5, 0.8, 0.4, 0.7, 0.5],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                {/* Floating orb 1 */}
                <motion.div
                    className="absolute w-[200px] h-[200px] rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(255, 107, 0, 0.6) 0%, rgba(255, 69, 0, 0.2) 50%, transparent 70%)",
                        filter: "blur(40px)",
                        top: "30%",
                        right: "25%",
                    }}
                    animate={{
                        y: [0, -60, 30, -40, 0],
                        x: [0, 40, -20, 30, 0],
                        scale: [1, 1.4, 0.8, 1.2, 1],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                {/* Floating orb 2 */}
                <motion.div
                    className="absolute w-[150px] h-[150px] rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(255, 193, 7, 0.5) 0%, rgba(255, 165, 0, 0.2) 50%, transparent 70%)",
                        filter: "blur(35px)",
                        bottom: "35%",
                        left: "20%",
                    }}
                    animate={{
                        y: [0, 50, -30, 40, 0],
                        x: [0, -30, 40, -20, 0],
                        scale: [1, 1.3, 0.7, 1.1, 1],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                {/* Pulsing center glow */}
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(255, 107, 0, 0.15) 0%, transparent 60%)",
                    }}
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                {/* Subtle noise overlay */}
                <div className="absolute inset-0 opacity-[0.015]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                    }}
                />
            </div>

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

                    {/* Main Heading - Ultra Large with Glow */}
                    <motion.h1
                        variants={revealText}
                        className="heading-xl gradient-text mb-8 relative"
                        style={{
                            textShadow: "0 0 80px rgba(255, 107, 0, 0.5), 0 0 120px rgba(255, 149, 0, 0.3)",
                        }}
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
                            className="btn-base btn-primary text-base px-8 py-4 group relative overflow-hidden"
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {/* Button inner glow animation */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                animate={{ x: ["-100%", "100%"] }}
                                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                            />
                            <span className="relative">Get Started Free</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative" />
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
                            <motion.span
                                className="text-orange-500/50 text-2xl"
                                animate={{ rotate: [0, 180, 360], scale: [1, 1.2, 1] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            >
                                ✦
                            </motion.span>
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
