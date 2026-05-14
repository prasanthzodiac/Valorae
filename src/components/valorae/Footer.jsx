import { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Youtube, ArrowRight } from 'lucide-react';

const footerLinks = {
    Collect: ['Drops', 'Authentication', 'Vault', 'Genesis Drop'],
    Partner: ['Partner With Valorae', 'Apply as Creator', 'About', 'Press'],
    Legal: ['Privacy Policy', 'Terms of Use', 'Contact', 'Cookie Policy'],
};

export default function Footer() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    return (
        <footer className="relative pt-24 pb-10 overflow-hidden" style={{ background: '#030303', borderTop: '1px solid rgba(197,160,89,0.1)' }}>
            {/* Top ambient */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(197,160,89,0.4), transparent)' }} />

            <div className="max-w-[120rem] mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 mb-20">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="font-serif text-3xl tracking-[0.15em] text-alabaster mb-3">
                            V<span className="text-gold">A</span>LOR<span className="text-gold">AE</span>
                        </div>
                        <p className="font-serif italic text-gold/60 text-lg mb-6">"Own a Piece of History."</p>
                        <p className="text-platinum/40 text-sm font-light leading-relaxed max-w-xs mb-8">
                            Limited authenticated collectibles signed by global icons.
                            The world's most exclusive fan ownership platform.
                        </p>

                        {/* Social */}
                        <div className="flex gap-4">
                            {[Instagram, Twitter, Youtube].map((Icon, i) => (
                                <a key={i} href="#"
                                    className="w-10 h-10 flex items-center justify-center transition-all duration-300 hover:border-gold/40"
                                    style={{ border: '1px solid rgba(197,160,89,0.15)' }}>
                                    <Icon size={14} className="text-platinum/40 hover:text-gold transition-colors" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([section, links]) => (
                        <div key={section}>
                            <div className="laser-label text-gold/60 mb-5">{section}</div>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a href="#"
                                            className="text-platinum/40 text-sm font-light hover:text-platinum/80 transition-colors duration-200">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Newsletter */}
                <motion.div
                    className="p-8 lg:p-10 mb-16"
                    style={{ border: '1px solid rgba(197,160,89,0.12)', background: 'rgba(10,8,5,0.5)' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="grid lg:grid-cols-2 gap-8 items-center">
                        <div>
                            <div className="laser-label text-gold/60 mb-2">Collector List</div>
                            <h3 className="font-serif text-2xl text-alabaster font-light">
                                Join for early access to future drops.
                            </h3>
                        </div>

                        {submitted ? (
                            <div className="font-serif text-xl text-gold italic">You're on the list.</div>
                        ) : (
                            <form className="flex gap-0" onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }}>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Your email address"
                                    required
                                    className="flex-1 bg-transparent border-b border-gold/20 py-3 px-1 text-alabaster text-sm placeholder-platinum/20 outline-none focus:border-gold/50 transition-colors"
                                />
                                <button type="submit" className="btn-gold px-6 py-3 ml-4 text-xs tracking-widest flex-shrink-0 flex items-center gap-2">
                                    Subscribe <ArrowRight size={12} />
                                </button>
                            </form>
                        )}
                    </div>
                </motion.div>

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
                    <div className="text-platinum/20 text-xs font-light tracking-widest text-center sm:text-left">
                        © {new Date().getFullYear()} VALORAE. ALL RIGHTS RESERVED.
                        <span className="block sm:inline sm:ml-2 mt-1 sm:mt-0 text-platinum/30">
                            Built by Prasanth Zodiac.
                        </span>
                    </div>
                    <div className="flex gap-6">
                        {['Privacy', 'Terms', 'Contact'].map((link) => (
                            <a key={link} href="#" className="text-platinum/20 text-xs font-light hover:text-platinum/50 transition-colors tracking-wider">
                                {link}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}