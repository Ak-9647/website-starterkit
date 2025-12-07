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
} from "lucide-react";
import { fadeInUp, staggerContainer, viewportConfig, cardHover } from "@/lib/animations";

const features = [
    {
        icon: Sparkles,
        title: "AI Content Generation",
        description:
            "Generate engaging posts, captions, and hashtags tailored to your audience using advanced AI.",
        color: "from-orange-500 to-amber-400",
    },
    {
        icon: Calendar,
        title: "Smart Scheduling",
        description:
            "Automatically schedule posts at optimal times for maximum engagement across all platforms.",
        color: "from-blue-500 to-cyan-400",
    },
    {
        icon: BarChart2,
        title: "Advanced Analytics",
        description:
            "Track performance metrics, audience growth, and engagement trends with real-time dashboards.",
        color: "from-purple-500 to-pink-400",
    },
    {
        icon: Target,
        title: "Audience Targeting",
        description:
            "Reach the right audience with AI-powered targeting and personalized content recommendations.",
        color: "from-green-500 to-emerald-400",
    },
    {
        icon: Zap,
        title: "Auto-Optimization",
        description:
            "Let AI continuously optimize your content strategy based on performance data and trends.",
        color: "from-yellow-500 to-orange-400",
    },
    {
        icon: Users,
        title: "Community Management",
        description:
            "Engage with your community automatically with smart replies and sentiment analysis.",
        color: "from-red-500 to-rose-400",
    },
    {
        icon: Globe,
        title: "Multi-Platform Support",
        description:
            "Manage all your social accounts from one dashboard - Instagram, Twitter, LinkedIn, and more.",
        color: "from-indigo-500 to-violet-400",
    },
    {
        icon: Shield,
        title: "Brand Safety",
        description:
            "AI-powered content moderation ensures your brand reputation stays protected at all times.",
        color: "from-teal-500 to-cyan-400",
    },
];

export default function Features() {
    return (
        <section className="py-24 relative" id="features">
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
                        Powerful Features
                    </motion.span>
                    <motion.h2 variants={fadeInUp} className="heading-lg mb-4">
                        Everything You Need to{" "}
                        <span className="gradient-text">Go Viral</span>
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="text-body max-w-2xl mx-auto">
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
                            className="card group relative overflow-hidden"
                            variants={fadeInUp}
                            whileHover={{ y: -8, transition: { duration: 0.3 } }}
                        >
                            {/* Gradient Glow on Hover */}
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                            />

                            {/* Icon */}
                            <div
                                className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}
                            >
                                <feature.icon className="w-6 h-6 text-white" />
                            </div>

                            {/* Content */}
                            <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-white/60 leading-relaxed">
                                {feature.description}
                            </p>

                            {/* Bottom Border Gradient on Hover */}
                            <div
                                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${feature.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
