import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Video, FileCheck, QrCode, Star } from 'lucide-react';

function CountdownUnit({ value, label }) {
    return (
        <div className="flex flex-col items-center">
            <motion.div
                key={value}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] text-gold leading-none"
                style={{ fontVariantNumeric: 'tabular-nums' }}
            >
                {String(value).padStart(2, '0')}
            </motion.div>
            <div className="laser-label text-platinum/40 mt-2">{label}</div>
        </div>
    );
}

function useCountdown(targetDate) {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const calc = () => {
            const diff = new Date(targetDate).getTime() - Date.now();
            if (diff <= 0) return;
            setTimeLeft({
                days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((diff % (1000 * 60)) / 1000),
            });
        };
        calc();
        const id = setInterval(calc, 1000);
        return () => clearInterval(id);
    }, [targetDate]);

    return timeLeft;
}

const features = [
    { icon: Package, label: '10 Limited Pieces' },
    { icon: FileCheck, label: 'Numbered Certificates' },
    { icon: Video, label: 'Signing Video Proof' },
    { icon: Package, label: 'Luxury Collector Box' },
    { icon: QrCode, label: 'QR Authentication' },
];

export default function GenesisSection() {
    const countdown = useCountdown('2024-12-31T00:00:00');
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) setSubmitted(true);
    };

    return (
        <section id="genesis" className="relative py-32 lg:py-44 overflow-hidden" style={{ background: '#070605' }}>
            {/* Gold background */}
            <div className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(197,160,89,0.06) 0%, transparent 70%)' }} />

            <div className="max-w-[120rem] mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: text + countdown */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="laser-label text-gold/60 mb-4">First Collection</div>
                        <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light text-alabaster leading-none mb-6">
                            Valorae<br />
                            <span className="text-gold-gradient italic">Genesis Drop.</span>
                        </h2>
                        <p className="text-platinum/60 text-lg font-light leading-relaxed mb-10">
                            The first collection. The beginning of authenticated fan ownership.
                            Ten pieces. Ten stories. One moment in cultural history.
                        </p>

                        {/* Feature pills */}
                        <div className="flex flex-wrap gap-3 mb-12">
                            {features.map((f) => {
                                const Icon = f.icon;
                                return (
                                    <div key={f.label} className="flex items-center gap-2 px-3 py-1.5"
                                        style={{ border: '1px solid rgba(197,160,89,0.2)', background: 'rgba(197,160,89,0.04)' }}>
                                        <Icon size={11} className="text-gold/60" />
                                        <span className="laser-label text-platinum/60">{f.label}</span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Countdown */}
                        <div className="mb-12">
                            <div className="laser-label text-platinum/40 mb-6">Drop Countdown</div>
                            <div className="flex gap-8">
                                <CountdownUnit value={countdown.days} label="Days" />
                                <div className="font-serif text-3xl text-gold/30 self-center">:</div>
                                <CountdownUnit value={countdown.hours} label="Hours" />
                                <div className="font-serif text-3xl text-gold/30 self-center">:</div>
                                <CountdownUnit value={countdown.minutes} label="Minutes" />
                                <div className="font-serif text-3xl text-gold/30 self-center">:</div>
                                <CountdownUnit value={countdown.seconds} label="Seconds" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: The Ledger form */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="p-8 lg:p-12" style={{
                            background: 'rgba(10,8,5,0.8)',
                            border: '1px solid rgba(197,160,89,0.15)',
                            boxShadow: '0 0 60px rgba(197,160,89,0.05)',
                        }}>
                            {/* Header */}
                            <div className="flex items-center gap-3 mb-8">
                                <Star size={14} className="text-gold" />
                                <div>
                                    <div className="laser-label text-gold mb-1">The Collector's Ledger</div>
                                    <div className="text-platinum/40 text-sm font-light">Reserve your position</div>
                                </div>
                            </div>

                            {submitted ? (
                                <motion.div
                                    className="text-center py-8"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                >
                                    <div className="font-serif text-3xl text-gold mb-3">You're on the list.</div>
                                    <p className="text-platinum/50 font-light">We'll contact you before the drop opens.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-8">
                                    {/* Gold-line inputs */}
                                    {['Full Name', 'Email Address', 'Country'].map((placeholder) => (
                                        <div key={placeholder} className="group">
                                            <label className="laser-label text-platinum/40 block mb-2">{placeholder}</label>
                                            <input
                                                type={placeholder === 'Email Address' ? 'email' : 'text'}
                                                placeholder={`Enter ${placeholder.toLowerCase()}`}
                                                required={placeholder !== 'Country'}
                                                onChange={placeholder === 'Email Address' ? (e) => setEmail(e.target.value) : undefined}
                                                className="w-full bg-transparent border-b border-gold/20 focus:border-gold/60 outline-none py-2 text-alabaster placeholder-platinum/20 text-sm font-light transition-colors duration-300 group-focus-within:border-gold/60"
                                            />
                                        </div>
                                    ))}

                                    <div>
                                        <label className="laser-label text-platinum/40 block mb-2">Interest</label>
                                        <select className="w-full bg-transparent border-b border-gold/20 focus:border-gold/60 outline-none py-2 text-platinum/60 text-sm font-light transition-colors duration-300"
                                            style={{ background: 'transparent' }}>
                                            <option value="" style={{ background: '#0F0F0F' }}>Select primary interest</option>
                                            {['Cinema', 'Sports', 'Music', 'Gaming', 'Creators', 'Fashion'].map(c => (
                                                <option key={c} value={c} style={{ background: '#0F0F0F' }}>{c}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <motion.button
                                        type="submit"
                                        className="btn-gold w-full py-4 text-xs tracking-widest font-semibold"
                                        whileHover={{ scale: 1.01 }}
                                        whileTap={{ scale: 0.99 }}
                                    >
                                        Join Genesis Waitlist
                                    </motion.button>

                                    <p className="text-platinum/30 text-xs text-center font-light">
                                        Reserved for the world's most dedicated fans. Limited to 500 positions.
                                    </p>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}