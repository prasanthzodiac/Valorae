import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Lock, ArrowRight } from 'lucide-react';

function VaultRing({ size, delay, duration }) {
    return (
        <motion.div
            className="absolute rounded-full"
            style={{
                width: size,
                height: size,
                border: '1px solid rgba(197, 160, 89, 0.15)',
                left: '50%',
                top: '50%',
                translateX: '-50%',
                translateY: '-50%',
            }}
            animate={{ rotate: 360, scale: [1, 1.02, 1] }}
            transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
        />
    );
}

export default function VaultSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

    return (
        <section
            id="vault"
            ref={ref}
            className="relative py-44 lg:py-56 overflow-hidden flex items-center justify-center min-h-screen"
            style={{ background: 'linear-gradient(180deg, #050505 0%, #0a0806 50%, #050505 100%)' }}
        >
            {/* Deep background glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[600px] h-[600px] rounded-full opacity-8"
                    style={{ background: 'radial-gradient(circle, rgba(197,160,89,0.15) 0%, transparent 70%)', filter: 'blur(40px)' }} />
            </div>

            <motion.div style={{ scale }} className="relative z-10 text-center px-6">
                {/* Rings */}
                <div className="relative w-80 h-80 mx-auto mb-16">
                    <VaultRing size="320px" delay={0} duration={20} />
                    <VaultRing size="250px" delay={0.5} duration={15} />
                    <VaultRing size="180px" delay={1} duration={10} />
                    <VaultRing size="120px" delay={1.5} duration={7} />

                    {/* Center vault */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                            className="w-24 h-24 flex items-center justify-center"
                            style={{
                                background: 'linear-gradient(135deg, #1a1a1a, #0a0a0a)',
                                border: '1px solid rgba(197,160,89,0.5)',
                                boxShadow: '0 0 40px rgba(197,160,89,0.2)',
                            }}
                            animate={{ boxShadow: ['0 0 20px rgba(197,160,89,0.2)', '0 0 50px rgba(197,160,89,0.4)', '0 0 20px rgba(197,160,89,0.2)'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <Lock size={28} className="text-gold" />
                        </motion.div>
                    </div>
                </div>

                {/* Text */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="laser-label text-gold/60 mb-4">Exclusive Access</div>
                    <h2 className="font-serif text-[clamp(3rem,6vw,6rem)] font-light text-alabaster leading-none mb-6">
                        The Vault.
                    </h2>
                    <p className="text-platinum/60 font-light text-lg leading-relaxed max-w-xl mx-auto mb-10">
                        Reserved for the rarest authenticated pieces — one-of-one collectibles,
                        auction-only releases, and legacy editions. Entry is by invitation only.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <motion.a
                            href="#"
                            className="btn-gold px-10 py-4 inline-flex items-center gap-3"
                            whileHover={{ scale: 1.02 }}
                        >
                            Enter the Vault <ArrowRight size={14} />
                        </motion.a>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-10 justify-center mt-14 pt-10 border-t border-white/5">
                        {[['12', 'Vault Pieces'], ['$0.5M+', 'Total Value'], ['1/1', 'Edition Rarity']].map(([val, label]) => (
                            <div key={label} className="text-center">
                                <div className="font-serif text-3xl text-gold mb-1">{val}</div>
                                <div className="laser-label text-platinum/40">{label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
                style={{ background: 'linear-gradient(to bottom, transparent, #050505)' }} />
        </section>
    );
}