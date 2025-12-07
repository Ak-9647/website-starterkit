"use client";

import { motion } from "framer-motion";
import { Link2, Sparkles, Rocket, TrendingUp } from "lucide-react";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";

const steps = [
    {
        number: "01",
        icon: Link2,
        title: "Connect Your Accounts",
        description:
            "Link your social media accounts in seconds. We support all major platforms including Instagram, Twitter, LinkedIn, and TikTok.",
        color: "from-blue-500 to-cyan-400",
    },
    {
        number: "02",
        icon: Sparkles,
        title: "AI Analyzes Your Content",
        description:
            "Our AI studies your brand voice, audience preferences, and best-performing content to create a personalized strategy.",
        color: "from-purple-500 to-pink-400",
    },
    {
        number: "03",
        icon: Rocket,
        title: "Automate & Optimize",
        description:
            "Set your preferences and let AI handle scheduling, posting, and engagement. Watch your growth accelerate automatically.",
        color: "from-orange-500 to-amber-400",
    },
    {
        number: "04",
        icon: TrendingUp,
        title: "Track & Scale",
        description:
            "Monitor your results in real-time, get actionable insights, and scale your success with data-driven decisions.",
        color: "from-green-500 to-emerald-400",
    },
];

export default function HowItWorks() {
    return (
        <section className="py-24 relative overflow-hidden" id="how-it-works">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent pointer-events-none" />

            <div className="section-container relative z-10">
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
                        How It Works
                    </motion.span>
                    <motion.h2 variants={fadeInUp} className="heading-lg mb-4">
                        Get Started in{" "}
                        <span className="gradient-text">4 Simple Steps</span>
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="text-body max-w-2xl mx-auto">
                        From connecting your accounts to watching your growth explode, our
                        streamlined process makes social automation effortless.
                    </motion.p>
                </motion.div>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            className="relative"
                            variants={fadeInUp}
                            initial="initial"
                            whileInView="animate"
                            viewport={viewportConfig}
                            transition={{ delay: index * 0.1 }}
                        >
                            {/* Connector Line */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-white/10 to-transparent z-0" />
                            )}

                            {/* Step Card */}
                            <div className="relative z-10">
                                {/* Step Number */}
                                <div className="flex items-center gap-4 mb-4">
                                    <span
                                        className={`text-5xl font-bold bg-gradient-to-br ${step.color} bg-clip-text text-transparent opacity-30`}
                                    >
                                        {step.number}
                                    </span>
                                </div>

                                {/* Icon */}
                                <div
                                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${step.color} mb-4 shadow-lg`}
                                >
                                    <step.icon className="w-8 h-8 text-white" />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-white/60 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
