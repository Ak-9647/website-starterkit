"use client";

import { motion } from "framer-motion";
import {
    Twitter,
    Instagram,
    Linkedin,
    Github,
    Mail,
    MapPin,
    ArrowUpRight,
} from "lucide-react";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";

const footerLinks = {
    Product: [
        { name: "Features", href: "#features" },
        { name: "Pricing", href: "#pricing" },
        { name: "Dashboard", href: "#dashboard" },
        { name: "API", href: "#" },
    ],
    Company: [
        { name: "About", href: "#" },
        { name: "Blog", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Contact", href: "#" },
    ],
    Resources: [
        { name: "Documentation", href: "#" },
        { name: "Help Center", href: "#" },
        { name: "Community", href: "#" },
        { name: "Status", href: "#" },
    ],
    Legal: [
        { name: "Privacy", href: "#" },
        { name: "Terms", href: "#" },
        { name: "Security", href: "#" },
        { name: "Cookies", href: "#" },
    ],
};

const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
];

export default function Footer() {
    return (
        <footer className="pt-24 pb-12 border-t border-white/5">
            <div className="section-container">
                <motion.div
                    className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16"
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    {/* Brand Column */}
                    <motion.div
                        variants={fadeInUp}
                        className="col-span-2"
                    >
                        <h3 className="text-2xl font-bold gradient-text mb-4">Luminous</h3>
                        <p className="text-sm text-white/60 mb-6 max-w-xs">
                            AI-powered social media automation that helps you grow your
                            audience on autopilot.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-3 text-sm text-white/50">
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                <a href="mailto:hello@luminous.ai" className="hover:text-white transition-colors">
                                    hello@luminous.ai
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span>San Francisco, CA</span>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-3 mt-6">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="p-2.5 rounded-full glass hover:bg-white/10 transition-colors group"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <social.icon className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <motion.div key={category} variants={fadeInUp}>
                            <h4 className="font-semibold text-white mb-4">{category}</h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-white/50 hover:text-white transition-colors inline-flex items-center gap-1 group"
                                        >
                                            {link.name}
                                            <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Newsletter */}
                <motion.div
                    className="py-8 border-y border-white/5 mb-8"
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <h4 className="font-semibold text-white mb-1">
                                Subscribe to our newsletter
                            </h4>
                            <p className="text-sm text-white/50">
                                Get the latest tips and tricks for social media growth.
                            </p>
                        </div>
                        <form className="flex gap-3" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-orange-500/50 text-sm min-w-[250px]"
                            />
                            <motion.button
                                type="submit"
                                className="btn-base btn-primary px-6"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Subscribe
                            </motion.button>
                        </form>
                    </div>
                </motion.div>

                {/* Bottom Bar */}
                <motion.div
                    className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40"
                    variants={fadeInUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={viewportConfig}
                >
                    <p>© {new Date().getFullYear()} Luminous. All rights reserved.</p>
                    <p>
                        Made with ❤️ using Next.js, Framer Motion & AI
                    </p>
                </motion.div>
            </div>
        </footer>
    );
}
