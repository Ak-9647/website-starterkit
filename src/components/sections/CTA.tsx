"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Check } from "lucide-react";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";

export default function CTA() {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-amber-500/10 pointer-events-none" />

            <div className="section-container relative z-10">
                <motion.div
                    className="max-w-4xl mx-auto text-center"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    {/* Badge */}
                    <motion.div variants={fadeInUp} className="mb-6">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm">
                            <Sparkles className="w-4 h-4 text-orange-400" />
                            <span className="text-white/80">
                                Start your free trial today
                            </span>
                        </span>
                    </motion.div>

                    {/* Heading */}
                    <motion.h2 variants={fadeInUp} className="heading-lg mb-6">
                        Ready to{" "}
                        <span className="gradient-text">Supercharge</span>
                        <br />
                        Your Social Growth?
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        variants={fadeInUp}
                        className="text-body max-w-2xl mx-auto mb-8"
                    >
                        Join 10,000+ creators and businesses who are already experiencing
                        explosive growth with Luminous AI automation.
                    </motion.p>

                    {/* Benefits */}
                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-wrap justify-center gap-6 mb-10"
                    >
                        {[
                            "14-day free trial",
                            "No credit card required",
                            "Cancel anytime",
                        ].map((benefit) => (
                            <div
                                key={benefit}
                                className="flex items-center gap-2 text-sm text-white/70"
                            >
                                <Check className="w-5 h-5 text-green-400" />
                                {benefit}
                            </div>
                        ))}
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <motion.a
                            href="#pricing"
                            className="btn-base btn-primary text-lg px-8 py-4 group"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Get Started Free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </motion.a>

                        <motion.a
                            href="#features"
                            className="btn-base btn-secondary text-lg px-8 py-4"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            See How It Works
                        </motion.a>
                    </motion.div>

                    {/* Trust Indicators */}
                    <motion.div
                        variants={fadeInUp}
                        className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/50"
                    >
                        <div className="flex items-center gap-2">
                            <div className="flex -space-x-1">
                                {["⭐", "⭐", "⭐", "⭐", "⭐"].map((star, i) => (
                                    <span key={i}>{star}</span>
                                ))}
                            </div>
                            <span>4.9/5 from 2,000+ reviews</span>
                        </div>
                        <span className="hidden sm:inline">•</span>
                        <span>Trusted by 10,000+ users</span>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
