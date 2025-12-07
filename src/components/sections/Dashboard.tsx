"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    TrendingUp,
    Users,
    Eye,
    Zap,
    BarChart3,
    Target,
    ArrowUpRight,
} from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import {
    fadeInUp,
    staggerContainer,
    viewportConfig,
    cardHover,
} from "@/lib/animations";

const tabs = ["Overview", "Performance", "Engagement", "Audience"];

const metrics = [
    {
        label: "Growth Velocity",
        value: 842,
        suffix: "%",
        prefix: "+",
        icon: TrendingUp,
        color: "from-orange-500 to-amber-400",
        description: "Increase in follower growth",
    },
    {
        label: "Total Impressions",
        value: 2400000,
        icon: Eye,
        color: "from-blue-500 to-cyan-400",
        description: "Views across all platforms",
    },
    {
        label: "Engagement Rate",
        value: 12.8,
        suffix: "%",
        decimals: 1,
        icon: Users,
        color: "from-purple-500 to-pink-400",
        description: "Average engagement per post",
    },
    {
        label: "AI Optimizations",
        value: 1847,
        icon: Zap,
        color: "from-green-500 to-emerald-400",
        description: "Auto-optimizations this month",
    },
];

const chartData = [35, 55, 40, 70, 55, 85, 75, 95, 80, 110, 95, 120];

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState("Overview");

    return (
        <section className="py-24 relative" id="dashboard">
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
                        Performance Dashboard
                    </motion.span>
                    <motion.h2 variants={fadeInUp} className="heading-lg mb-4">
                        Real-Time <span className="gradient-text">Growth Analytics</span>
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="text-body max-w-2xl mx-auto">
                        Track your social media performance with our advanced AI-powered
                        analytics dashboard. See your growth in real-time.
                    </motion.p>
                </motion.div>

                {/* Dashboard Card */}
                <motion.div
                    className="glass-strong rounded-3xl p-6 md:p-8"
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    {/* Tabs */}
                    <div className="flex flex-wrap gap-2 mb-8">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === tab
                                        ? "bg-gradient-to-r from-orange-500 to-amber-400 text-black"
                                        : "text-white/60 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        {metrics.map((metric, index) => (
                            <motion.div
                                key={metric.label}
                                className="card group cursor-pointer"
                                variants={cardHover}
                                initial="rest"
                                whileHover="hover"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div
                                        className={`p-2.5 rounded-xl bg-gradient-to-br ${metric.color}`}
                                    >
                                        <metric.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div className="mb-1">
                                    <AnimatedCounter
                                        end={metric.value}
                                        prefix={metric.prefix || ""}
                                        suffix={metric.suffix || ""}
                                        decimals={metric.decimals || 0}
                                        className="text-3xl font-bold text-white"
                                    />
                                </div>
                                <p className="text-sm text-white/60">{metric.label}</p>
                                <p className="text-xs text-white/40 mt-1">{metric.description}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Chart Area */}
                    <div className="bg-black/30 rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <BarChart3 className="w-5 h-5 text-orange-400" />
                                <h3 className="font-semibold text-white">Growth Trend</h3>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                                <span className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-orange-500" />
                                    <span className="text-white/60">This Month</span>
                                </span>
                                <span className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-white/20" />
                                    <span className="text-white/60">Last Month</span>
                                </span>
                            </div>
                        </div>

                        {/* Simple Bar Chart */}
                        <div className="flex items-end justify-between h-40 gap-2">
                            {chartData.map((value, index) => (
                                <motion.div
                                    key={index}
                                    className="flex-1 bg-gradient-to-t from-orange-500/80 to-amber-400/80 rounded-t-md relative group"
                                    initial={{ height: 0 }}
                                    whileInView={{ height: `${(value / 120) * 100}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.05 }}
                                >
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-2 py-1 rounded text-xs whitespace-nowrap">
                                        {value}k
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-2 text-xs text-white/40">
                            <span>Jan</span>
                            <span>Feb</span>
                            <span>Mar</span>
                            <span>Apr</span>
                            <span>May</span>
                            <span>Jun</span>
                            <span>Jul</span>
                            <span>Aug</span>
                            <span>Sep</span>
                            <span>Oct</span>
                            <span>Nov</span>
                            <span>Dec</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4 mt-6 justify-center">
                        <motion.button
                            className="btn-base btn-primary"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Target className="w-4 h-4" />
                            Analyze Trends
                        </motion.button>
                        <motion.button
                            className="btn-base btn-secondary"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Export Report
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
