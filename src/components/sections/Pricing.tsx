"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, Zap, Crown, ArrowRight } from "lucide-react";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";

const plans = [
    {
        name: "Starter",
        price: { monthly: 19, yearly: 15 },
        description: "Perfect for individuals just getting started",
        icon: Sparkles,
        features: [
            "3 Social accounts",
            "100 scheduled posts/month",
            "Basic analytics",
            "AI content suggestions",
            "Email support",
        ],
        color: "from-blue-500 to-cyan-400",
        popular: false,
    },
    {
        name: "Professional",
        price: { monthly: 49, yearly: 39 },
        description: "For creators serious about growth",
        icon: Zap,
        features: [
            "10 Social accounts",
            "Unlimited scheduled posts",
            "Advanced analytics",
            "AI content generation",
            "Auto-optimization",
            "Priority support",
            "Team collaboration",
        ],
        color: "from-orange-500 to-amber-400",
        popular: true,
    },
    {
        name: "Enterprise",
        price: { monthly: 149, yearly: 119 },
        description: "For agencies and large teams",
        icon: Crown,
        features: [
            "Unlimited accounts",
            "Unlimited everything",
            "Custom AI training",
            "White-label options",
            "API access",
            "Dedicated account manager",
            "Custom integrations",
            "SLA guarantee",
        ],
        color: "from-purple-500 to-pink-400",
        popular: false,
    },
];

export default function Pricing() {
    const [isYearly, setIsYearly] = useState(true);

    return (
        <section className="py-24 relative" id="pricing">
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
                        Pricing Plans
                    </motion.span>
                    <motion.h2 variants={fadeInUp} className="heading-lg mb-4">
                        Simple, Transparent{" "}
                        <span className="gradient-text">Pricing</span>
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="text-body max-w-2xl mx-auto">
                        Choose the plan that fits your needs. All plans include a 14-day
                        free trial with no credit card required.
                    </motion.p>

                    {/* Billing Toggle */}
                    <motion.div
                        variants={fadeInUp}
                        className="flex items-center justify-center gap-4 mt-8"
                    >
                        <span
                            className={`text-sm ${!isYearly ? "text-white" : "text-white/50"
                                }`}
                        >
                            Monthly
                        </span>
                        <button
                            onClick={() => setIsYearly(!isYearly)}
                            className={`relative w-14 h-7 rounded-full transition-colors ${isYearly ? "bg-orange-500" : "bg-white/20"
                                }`}
                        >
                            <motion.div
                                className="absolute top-1 w-5 h-5 bg-white rounded-full"
                                animate={{ left: isYearly ? "calc(100% - 24px)" : "4px" }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                        </button>
                        <span
                            className={`text-sm ${isYearly ? "text-white" : "text-white/50"}`}
                        >
                            Yearly
                            <span className="ml-2 text-green-400 text-xs">Save 20%</span>
                        </span>
                    </motion.div>
                </motion.div>

                {/* Pricing Cards */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            variants={fadeInUp}
                            className={`relative rounded-3xl overflow-hidden ${plan.popular
                                    ? "glass-strong border-orange-500/50 scale-105 z-10"
                                    : "glass"
                                }`}
                            whileHover={{ y: -8, transition: { duration: 0.3 } }}
                        >
                            {/* Popular Badge */}
                            {plan.popular && (
                                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-orange-500 to-amber-400 text-center py-2 text-sm font-semibold text-black">
                                    Most Popular
                                </div>
                            )}

                            <div className={`p-8 ${plan.popular ? "pt-14" : ""}`}>
                                {/* Icon */}
                                <div
                                    className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${plan.color} mb-4`}
                                >
                                    <plan.icon className="w-6 h-6 text-white" />
                                </div>

                                {/* Plan Name */}
                                <h3 className="text-2xl font-bold text-white mb-2">
                                    {plan.name}
                                </h3>
                                <p className="text-sm text-white/60 mb-6">{plan.description}</p>

                                {/* Price */}
                                <div className="mb-6">
                                    <span className="text-5xl font-bold text-white">
                                        ${isYearly ? plan.price.yearly : plan.price.monthly}
                                    </span>
                                    <span className="text-white/50">/month</span>
                                    {isYearly && (
                                        <p className="text-sm text-white/40 mt-1">
                                            Billed annually
                                        </p>
                                    )}
                                </div>

                                {/* CTA Button */}
                                <motion.button
                                    className={`w-full btn-base mb-8 ${plan.popular
                                            ? "btn-primary"
                                            : "bg-white/10 text-white hover:bg-white/20"
                                        }`}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Get Started
                                    <ArrowRight className="w-4 h-4" />
                                </motion.button>

                                {/* Features */}
                                <ul className="space-y-3">
                                    {plan.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-center gap-3 text-sm text-white/70"
                                        >
                                            <Check
                                                className={`w-5 h-5 ${plan.popular ? "text-orange-400" : "text-green-400"
                                                    }`}
                                            />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Money Back Guarantee */}
                <motion.p
                    className="text-center text-sm text-white/50 mt-12"
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    💰 30-day money-back guarantee • No contracts • Cancel anytime
                </motion.p>
            </div>
        </section>
    );
}
