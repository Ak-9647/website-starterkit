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
    Activity,
} from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import {
    fadeInUp,
    staggerContainer,
    viewportConfig,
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
        bgColor: "rgba(255, 107, 0, 0.1)",
        description: "Increase in follower growth",
    },
    {
        label: "Total Impressions",
        value: 2400000,
        icon: Eye,
        color: "from-blue-500 to-cyan-400",
        bgColor: "rgba(59, 130, 246, 0.1)",
        description: "Views across all platforms",
    },
    {
        label: "Engagement Rate",
        value: 12.8,
        suffix: "%",
        decimals: 1,
        icon: Users,
        color: "from-purple-500 to-pink-400",
        bgColor: "rgba(168, 85, 247, 0.1)",
        description: "Average engagement per post",
    },
    {
        label: "AI Optimizations",
        value: 1847,
        icon: Zap,
        color: "from-green-500 to-emerald-400",
        bgColor: "rgba(34, 197, 94, 0.1)",
        description: "Auto-optimizations this month",
    },
];

const chartData = [35, 55, 40, 70, 55, 85, 75, 95, 80, 110, 95, 120];

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState("Overview");

    return (
        <section className="py-28 relative" id="dashboard">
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
                        <Activity className="w-4 h-4" />
                        Performance Dashboard
                    </motion.span>
                    <motion.h2 variants={fadeInUp} className="heading-lg mb-5">
                        Real-Time <span className="gradient-text">Growth Analytics</span>
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="text-body max-w-2xl mx-auto text-lg">
                        Track your social media performance with our advanced AI-powered
                        analytics dashboard. See your growth in real-time.
                    </motion.p>
                </motion.div>

                {/* Dashboard Card */}
                <motion.div
                    className="glass-strong rounded-[2rem] p-8 md:p-10 relative overflow-hidden"
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    {/* Inner Glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

                    {/* Tabs */}
                    <div className="flex flex-wrap gap-2 mb-10">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-400 ${activeTab === tab
                                        ? "bg-gradient-to-r from-orange-500 to-amber-400 text-black shadow-lg shadow-orange-500/25"
                                        : "text-white/50 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                        {metrics.map((metric, index) => (
                            <motion.div
                                key={metric.label}
                                className="group relative bg-gradient-to-b from-white/[0.03] to-transparent rounded-2xl p-6 border border-white/[0.04] hover:border-orange-500/20 transition-all duration-500"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -4 }}
                            >
                                {/* Hover Glow */}
                                <div
                                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    style={{ background: `radial-gradient(circle at 50% 0%, ${metric.bgColor}, transparent 70%)` }}
                                />

                                <div className="relative z-10">
                                    <div className="flex items-start justify-between mb-5">
                                        <div
                                            className={`p-3 rounded-xl bg-gradient-to-br ${metric.color} shadow-lg`}
                                            style={{ boxShadow: `0 8px 24px -8px ${metric.bgColor}` }}
                                        >
                                            <metric.icon className="w-5 h-5 text-white" />
                                        </div>
                                        <ArrowUpRight className="w-5 h-5 text-green-400 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0" />
                                    </div>
                                    <div className="mb-2">
                                        <AnimatedCounter
                                            end={metric.value}
                                            prefix={metric.prefix || ""}
                                            suffix={metric.suffix || ""}
                                            decimals={metric.decimals || 0}
                                            className="text-4xl font-bold text-white tracking-tight"
                                        />
                                    </div>
                                    <p className="text-sm font-medium text-white/70">{metric.label}</p>
                                    <p className="text-xs text-white/40 mt-1">{metric.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Chart Area */}
                    <div className="bg-black/40 rounded-2xl p-7 border border-white/[0.03]">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-orange-500/10">
                                    <BarChart3 className="w-5 h-5 text-orange-400" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white text-lg">Growth Trend</h3>
                                    <p className="text-xs text-white/40">Monthly performance overview</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 text-sm">
                                <span className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
                                    <span className="text-white/60">This Year</span>
                                </span>
                                <span className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-white/20" />
                                    <span className="text-white/60">Last Year</span>
                                </span>
                            </div>
                        </div>

                        {/* Bar Chart */}
                        <div className="flex items-end justify-between h-48 gap-3">
                            {chartData.map((value, index) => (
                                <motion.div
                                    key={index}
                                    className="flex-1 rounded-t-lg relative group cursor-pointer"
                                    style={{
                                        background: `linear-gradient(to top, rgba(255,107,0,0.9), rgba(255,193,7,0.8))`,
                                    }}
                                    initial={{ height: 0 }}
                                    whileInView={{ height: `${(value / 120) * 100}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                                    whileHover={{ filter: "brightness(1.2)" }}
                                >
                                    {/* Tooltip */}
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border border-white/10">
                                        {value}k views
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-4 text-xs text-white/30 font-medium">
                            {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => (
                                <span key={month}>{month}</span>
                            ))}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4 mt-8 justify-center">
                        <motion.button
                            className="btn-base btn-primary"
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Target className="w-5 h-5" />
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
