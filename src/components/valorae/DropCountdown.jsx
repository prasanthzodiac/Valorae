import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Next drop date — set to 7 days from a fixed date for demo
const DROP_DATE = new Date('2026-05-21T18:00:00Z');

function useCountdown(target) {
    const calc = () => {
        const diff = target - Date.now();
        if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        return {
            days: Math.floor(diff / 86400000),
            hours: Math.floor((diff % 86400000) / 3600000),
            minutes: Math.floor((diff % 3600000) / 60000),
            seconds: Math.floor((diff % 60000) / 1000),
        };
    };
    const [time, setTime] = useState(calc);
    useEffect(() => {
        const id = setInterval(() => setTime(calc()), 1000);
        return () => clearInterval(id);
    }, []);
    return time;
}

function TimeUnit({ value, label, index }) {
    const display = String(value).padStart(2, '0');
    return (
        <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
        >
            {/* Digit card */}
            <div
                className="relative flex items-center justify-center"
                style={{
                    width: '4rem',
                    height: '4.5rem',
                    background: 'linear-gradient(160deg, rgba(20,16,8,0.95) 0%, rgba(10,8,4,0.98) 100%)',
                    border: '1px solid rgba(197,160,89,0.25)',
                    boxShadow: '0 0 20px rgba(197,160,89,0.08), inset 0 1px 0 rgba(197,160,89,0.12)',
                }}
            >
                {/* Top reflection */}
                <div className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(197,160,89,0.4), transparent)' }} />

                {/* Digit */}
                <motion.span
                    key={display}
                    className="font-serif text-3xl font-light leading-none"
                    style={{ color: '#D4B470', textShadow: '0 0 20px rgba(197,160,89,0.4)' }}
                    initial={{ opacity: 0.4, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                >
                    {display}
                </motion.span>

                {/* Mid separator line */}
                <div className="absolute left-0 right-0"
                    style={{ top: '50%', height: '1px', background: 'rgba(197,160,89,0.08)' }} />
            </div>

            {/* Label */}
            <div className="mt-2 laser-label text-platinum/40" style={{ fontSize: '0.55rem', letterSpacing: '0.2em' }}>
                {label}
            </div>
        </motion.div>
    );
}

function Colon({ index }) {
    return (
        <motion.div
            className="flex flex-col gap-1.5 mb-5 px-0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.1 }}
        >
            <div className="w-1 h-1 rounded-full" style={{ background: 'rgba(197,160,89,0.4)' }} />
            <div className="w-1 h-1 rounded-full" style={{ background: 'rgba(197,160,89,0.4)' }} />
        </motion.div>
    );
}

export default function DropCountdown({ dropName = 'Next Drop', dropEdition = 'Genesis Collection' }) {
    const { days, hours, minutes, seconds } = useCountdown(DROP_DATE);

    return (
        <motion.div
            className="relative overflow-hidden"
            style={{
                background: 'rgba(8,6,2,0.85)',
                border: '1px solid rgba(197,160,89,0.18)',
                backdropFilter: 'blur(16px)',
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Ambient top glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(197,160,89,0.5), transparent)' }} />

            <div className="px-8 py-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <div className="laser-label text-gold/70 mb-1">{dropName}</div>
                        <div className="font-serif text-alabaster/90 text-lg font-light">{dropEdition}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#C5A059' }} />
                        <span className="laser-label text-gold/50" style={{ fontSize: '0.55rem' }}>Live Countdown</span>
                    </div>
                </div>

                {/* Timer */}
                <div className="flex items-end gap-2">
                    <TimeUnit value={days} label="Days" index={0} />
                    <Colon index={0} />
                    <TimeUnit value={hours} label="Hours" index={1} />
                    <Colon index={1} />
                    <TimeUnit value={minutes} label="Minutes" index={2} />
                    <Colon index={2} />
                    <TimeUnit value={seconds} label="Seconds" index={3} />
                </div>

                {/* Footer */}
                <div className="mt-5 pt-4 flex items-center justify-between"
                    style={{ borderTop: '1px solid rgba(197,160,89,0.08)' }}>
                    <span className="text-platinum/30 text-xs font-light">Limited to 10 authenticated pieces</span>
                    <motion.a
                        href="#genesis"
                        className="laser-label text-gold/60 flex items-center gap-1.5 hover:text-gold transition-colors"
                        style={{ fontSize: '0.6rem' }}
                        whileHover={{ x: 2 }}
                    >
                        Secure your piece →
                    </motion.a>
                </div>
            </div>

            {/* Bottom ambient */}
            <div className="absolute bottom-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(197,160,89,0.15), transparent)' }} />
        </motion.div>
    );
}