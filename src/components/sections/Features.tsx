"use client";

import { motion } from "framer-motion";
import {
    Sparkles,
    Calendar,
    BarChart2,
    Target,
    Zap,
    Users,
    Globe,
    Shield,
    Layers,
} from "lucide-react";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";

const features = [
    {
        icon: Sparkles,
        title: "AI Content Generation",
        description:
            "Generate engaging posts, captions, and hashtags tailored to your audience using advanced AI.",
        color: "from-orange-500 to-amber-400",
        shadowColor: "rgba(255, 107, 0, 0.3)",
    },
    {
        icon: Calendar,
        title: "Smart Scheduling",
        description:
            "Automatically schedule posts at optimal times for maximum engagement across all platforms.",
        color: "from-blue-500 to-cyan-400",
        shadowColor: "rgba(59, 130, 246, 0.3)",
    },
    {
        icon: BarChart2,
        title: "Advanced Analytics",
        description:
            "Track performance metrics, audience growth, and engagement trends with real-time dashboards.",
        color: "from-purple-500 to-pink-400",
        shadowColor: "rgba(168, 85, 247, 0.3)",
    },
    {
        icon: Target,
        title: "Audience Targeting",
        description:
            "Reach the right audience with AI-powered targeting and personalized content recommendations.",
        color: "from-green-500 to-emerald-400",
        shadowColor: "rgba(34, 197, 94, 0.3)",
    },
    {
        icon: Zap,
        title: "Auto-Optimization",
        description:
            "Let AI continuously optimize your content strategy based on performance data and trends.",
        color: "from-yellow-500 to-orange-400",
        shadowColor: "rgba(234, 179, 8, 0.3)",
    },
    {
        icon: Users,
        title: "Community Management",
        description:
            "Engage with your community automatically with smart replies and sentiment analysis.",
        color: "from-red-500 to-rose-400",
        shadowColor: "rgba(239, 68, 68, 0.3)",
    },
    {
        icon: Globe,
        title: "Multi-Platform Support",
        description:
            "Manage all your social accounts from one dashboard - Instagram, Twitter, LinkedIn, and more.",
        color: "from-indigo-500 to-violet-400",
        shadowColor: "rgba(99, 102, 241, 0.3)",
    },
    {
        icon: Shield,
        title: "Brand Safety",
        description:
            "AI-powered content moderation ensures your brand reputation stays protected at all times.",
        color: "from-teal-500 to-cyan-400",
        shadowColor: "rgba(20, 184, 166, 0.3)",
    },
];

export default function Features() {
    return (
        <section className="py-28 relative" id="features">
            <div className="section-container">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-20"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    <motion.span
                        variants={fadeInUp}
                        className="badge mb-6"
                    >
                        <Layers className="w-4 h-4" />
                        Powerful Features
                    </motion.span>
                    <motion.h2 variants={fadeInUp} className="heading-lg mb-5">
                        Everything You Need to{" "}
                        <span className="gradient-text">Go Viral</span>
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="text-body max-w-2xl mx-auto text-lg">
                        Our AI-powered platform provides all the tools you need to automate,
                        optimize, and scale your social media presence.
                    </motion.p>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            className="group relative"
                            variants={fadeInUp}
                            whileHover={{ y: -8 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {/* Card */}
                            <div className="relative h-full bg-gradient-to-b from-white/[0.04] to-transparent rounded-2xl p-7 border border-white/[0.05] overflow-hidden transition-all duration-500 group-hover:border-orange-500/20 group-hover:bg-white/[0.06]">
                                {/* Gradient Glow on Hover */}
                                <div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    style={{
                                        background: `radial-gradient(circle at 30% 0%, ${feature.shadowColor}, transparent 60%)`,
                                    }}
                                />

                                {/* Content */}
                                <div className="relative z-10">
                                    {/* Icon */}
                                    <div
                                        className={`inline-flex p-3.5 rounded-xl bg-gradient-to-br ${feature.color} mb-5 shadow-lg transition-transform duration-500 group-hover:scale-110`}
                                        style={{ boxShadow: `0 8px 24px -4px ${feature.shadowColor}` }}
                                    >
                                        <feature.icon className="w-6 h-6 text-white" />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-orange-400 transition-colors duration-300">
                                        {feature.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-sm text-white/55 leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                                        {feature.description}
                                    </p>
                                </div>

                                {/* Bottom Border Gradient on Hover */}
                                <div
                                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${feature.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                                />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
