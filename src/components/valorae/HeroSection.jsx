import { useRef, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Shield } from 'lucide-react';
import HeroScene from './HeroScene';
import DropCountdown from './DropCountdown';

const wordVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    visible: (i) => ({
        opacity: 1, y: 0, filter: 'blur(0px)',
        transition: { duration: 0.8, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] }
    })
};

const words1 = ['Own', 'a', 'Piece'];
const words2 = ['of', 'History.'];

export default function HeroSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
    const y = useTransform(scrollYProgress, [0, 0.6], [0, -80]);
    const sceneOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    return (
        <section
            ref={ref}
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{ background: 'linear-gradient(180deg, #050505 0%, #0a0a0a 60%, #050505 100%)' }}
        >
            {/* Atmospheric gradient */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #C5A059 0%, transparent 70%)', filter: 'blur(60px)' }} />
                <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-8"
                    style={{ background: 'radial-gradient(circle, #1a3a5c 0%, transparent 70%)', filter: 'blur(80px)' }} />
            </div>

            {/* Floating particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-px h-px rounded-full bg-gold/60 particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDuration: `${4 + Math.random() * 8}s`,
                            animationDelay: `${Math.random() * 4}s`,
                        }}
                    />
                ))}
            </div>

            {/* Top label */}
            <div className="absolute top-28 left-1/2 -translate-x-1/2">
                <motion.div
                    className="laser-label opacity-50 flex items-center gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ delay: 1.5 }}
                >
                    <span className="w-8 h-px bg-gold/40 inline-block" />
                    Limited Authenticated Collectibles
                    <span className="w-8 h-px bg-gold/40 inline-block" />
                </motion.div>
            </div>

            {/* Main layout: text left, 3D right */}
            <div className="max-w-[120rem] mx-auto w-full px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center pt-20">
                {/* Text Column */}
                <motion.div style={{ opacity, y }} className="relative z-10">
                    <motion.div
                        className="laser-label text-gold mb-6 opacity-70"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 0.7, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    >
                        Est. 2024 — The Sovereign Archive
                    </motion.div>

                    {/* Headline split */}
                    <h1 className="font-serif text-[clamp(3.5rem,8vw,7rem)] font-light leading-none mb-2 tracking-tight">
                        <div className="flex flex-wrap gap-x-4">
                            {words1.map((word, i) => (
                                <motion.span
                                    key={i}
                                    custom={i}
                                    variants={wordVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="text-alabaster inline-block"
                                >
                                    {word}
                                </motion.span>
                            ))}
                        </div>
                        <div className="flex flex-wrap gap-x-4 mt-1">
                            {words2.map((word, i) => (
                                <motion.span
                                    key={i}
                                    custom={i + words1.length}
                                    variants={wordVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="text-gold-gradient inline-block"
                                >
                                    {word}
                                </motion.span>
                            ))}
                        </div>
                    </h1>

                    <motion.div
                        className="perf-line my-8 w-32"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1, delay: 1.2, ease: 'easeOut' }}
                        style={{ transformOrigin: 'left' }}
                    />

                    <motion.p
                        className="text-platinum text-lg font-light leading-relaxed max-w-lg mb-10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.0 }}
                    >
                        Valorae transforms rare signed items into authenticated cultural collectibles —
                        verified, numbered, and released through exclusive drops and auctions.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                    >
                        <a href="#drops" className="btn-gold px-8 py-4 text-center">
                            Explore Drops
                        </a>
                        <a href="#authentication" className="btn-ghost-gold px-8 py-4 flex items-center justify-center gap-2">
                            <Shield size={14} />
                            Verify a Collectible
                        </a>
                    </motion.div>

                    {/* Countdown */}
                    <motion.div
                        className="mt-10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.4 }}
                    >
                        <DropCountdown dropName="Upcoming Drop" dropEdition="Genesis Collection" />
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        className="flex gap-8 mt-10 pt-8 border-t border-white/5"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1.5 }}
                    >
                        {[['100+', 'Icons'], ['10K+', 'Collectors'], ['500+', 'Drops']].map(([val, label]) => (
                            <div key={label}>
                                <div className="font-serif text-2xl text-gold">{val}</div>
                                <div className="laser-label text-platinum/60 mt-1">{label}</div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* 3D Scene Column */}
                <motion.div
                    style={{ opacity: sceneOpacity }}
                    className="relative h-[500px] lg:h-[700px]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                >
                    <Suspense fallback={
                        <div className="w-full h-full flex items-center justify-center">
                            <div className="w-16 h-16 border border-gold/30 border-t-gold animate-spin rounded-full" />
                        </div>
                    }>
                        <HeroScene />
                    </Suspense>

                    {/* Floating label overlay */}
                    <motion.div
                        className="absolute bottom-16 left-0 glass px-4 py-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 2 }}
                    >
                        <div className="laser-label text-gold">Genesis Edition</div>
                        <div className="text-alabaster text-sm font-light mt-1">01 / 10 — Authenticated</div>
                    </motion.div>

                    <motion.div
                        className="absolute top-12 right-0 glass px-4 py-3 text-right"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 2.2 }}
                    >
                        <div className="laser-label text-gold">Valorae ID</div>
                        <div className="text-alabaster text-xs font-mono mt-1 opacity-60">VLR-2024-001</div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
                onClick={() => document.getElementById('drops')?.scrollIntoView({ behavior: 'smooth' })}
            >
                <span className="laser-label text-platinum/40">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <ChevronDown size={16} className="text-gold/50" />
                </motion.div>
            </motion.div>
        </section>
    );
}