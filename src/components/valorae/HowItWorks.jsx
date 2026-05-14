import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Handshake, Video, QrCode, Package } from 'lucide-react';

const steps = [
    {
        number: '01',
        icon: Handshake,
        title: 'Curated Icon Partnership',
        desc: 'We partner exclusively with verified icons — athletes, actors, musicians, and creators. Every relationship is built on shared values of authenticity and cultural legacy.'
    },
    {
        number: '02',
        icon: Video,
        title: 'Live Signing & Documentation',
        desc: 'A dedicated Valorae authentication team oversees every signing session — captured on video, time-stamped, and sealed in the digital provenance record.'
    },
    {
        number: '03',
        icon: QrCode,
        title: 'QR-Based Authentication',
        desc: 'Each collectible receives a unique QR code linked to its immutable digital certificate — verifiable anywhere, forever. The signature and the story, locked in perpetuity.'
    },
    {
        number: '04',
        icon: Package,
        title: 'Limited Drop or Auction Release',
        desc: 'Numbered editions are released through timed drops or live auctions. Scarcity is not manufactured — it is absolute, documented, and permanent.'
    }
];

export default function HowItWorks() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end end'] });
    const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    return (
        <section id="authentication" className="relative py-32 lg:py-44 overflow-hidden" style={{ background: '#080808' }}>
            {/* Ambient glow */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 opacity-5 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #C5A059, transparent)', filter: 'blur(60px)' }} />

            <div className="max-w-[120rem] mx-auto px-6 lg:px-12">
                <motion.div
                    className="mb-20 text-center"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="laser-label text-gold/60 mb-4">The Valorae Process</div>
                    <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light text-alabaster leading-none">
                        From Signature<br />
                        <span className="text-gold-gradient italic">to Legacy.</span>
                    </h2>
                </motion.div>

                {/* Timeline */}
                <div ref={containerRef} className="relative max-w-4xl mx-auto">
                    {/* Gold lifeline */}
                    <div className="absolute left-8 lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-px bg-white/5">
                        <motion.div
                            className="w-full bg-gradient-to-b from-gold via-gold/80 to-gold/40"
                            style={{ height: lineHeight, originY: 0 }}
                        />
                    </div>

                    <div className="space-y-16 lg:space-y-24">
                        {steps.map((step, i) => {
                            const Icon = step.icon;
                            const isEven = i % 2 === 0;

                            return (
                                <motion.div
                                    key={i}
                                    className={`relative flex items-center gap-8 lg:gap-16 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: '-80px' }}
                                    transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                                >
                                    {/* Content */}
                                    <div className={`flex-1 pl-16 lg:pl-0 ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                                        <div className={`laser-label text-gold/50 mb-2`}>{step.number}</div>
                                        <h3 className="font-serif text-2xl lg:text-3xl font-light text-alabaster mb-3">
                                            {step.title}
                                        </h3>
                                        <p className="text-platinum/60 font-light leading-relaxed max-w-sm"
                                            style={{ marginLeft: isEven ? 'auto' : '0' }}>
                                            {step.desc}
                                        </p>
                                    </div>

                                    {/* Center node */}
                                    <div className="absolute left-8 lg:static lg:flex-shrink-0 z-10 flex items-center justify-center">
                                        <motion.div
                                            className="w-14 h-14 flex items-center justify-center"
                                            style={{ background: 'rgba(197, 160, 89, 0.1)', border: '1px solid rgba(197,160,89,0.4)' }}
                                            whileInView={{ boxShadow: '0 0 20px rgba(197,160,89,0.3)' }}
                                            viewport={{ once: true }}
                                        >
                                            <Icon size={20} className="text-gold" />
                                        </motion.div>
                                    </div>

                                    {/* Empty spacer */}
                                    <div className="hidden lg:block flex-1" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}