import { motion } from 'framer-motion';
import { Shield, Fingerprint, Eye, Lock, Award, Package } from 'lucide-react';
import AuthCard from './AuthCard';

const features = [
    { icon: Eye, title: 'Live Signing Proof', desc: 'Video-documented signing session with timestamped provenance.' },
    { icon: Fingerprint, title: 'Serialized Numbering', desc: 'Every piece carries an individual edition number within its defined run.' },
    { icon: Shield, title: 'QR Verification', desc: 'Scan-anywhere QR code linked to the immutable digital certificate.' },
    { icon: Award, title: 'Digital Certificate', desc: 'A cryptographically-signed digital certificate of authenticity.' },
    { icon: Lock, title: 'Tamper-Proof Packaging', desc: 'Premium packaging sealed with a holographic tamper-evident strip.' },
    { icon: Package, title: 'Vault-Grade Storage', desc: 'Optional climate-controlled vault storage for the most precious pieces.' },
];

export default function AuthSection() {
    return (
        <section className="relative py-32 lg:py-44 overflow-hidden" style={{ background: '#060606' }}>
            {/* Gold ambient */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 opacity-5 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #C5A059, transparent)', filter: 'blur(80px)' }} />

            <div className="max-w-[120rem] mx-auto px-6 lg:px-12">
                {/* Header */}
                <motion.div
                    className="mb-20"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="laser-label text-gold/60 mb-4">Trust Protocol</div>
                    <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light text-alabaster leading-none">
                        Verified<br />
                        <span className="text-gold-gradient italic">Forever.</span>
                    </h2>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Auth card + description */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-10"
                    >
                        <p className="text-platinum/60 text-lg font-light leading-relaxed max-w-lg">
                            Every Valorae collectible includes live signing proof, serialized numbering, QR verification,
                            digital certificate, and premium tamper-proof packaging. Trust is not claimed — it is engineered.
                        </p>

                        <AuthCard />

                        <motion.a
                            href="#"
                            className="btn-ghost-gold inline-flex items-center gap-3 px-8 py-4"
                            whileHover={{ x: 4 }}
                        >
                            <Shield size={14} />
                            <span>Verify Your Collectible</span>
                        </motion.a>
                    </motion.div>

                    {/* Feature grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {features.map((f, i) => {
                            const Icon = f.icon;
                            return (
                                <motion.div
                                    key={i}
                                    className="group p-5 transition-all duration-300"
                                    style={{ border: '1px solid rgba(197,160,89,0.1)', background: 'rgba(15,15,15,0.5)' }}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.08 }}
                                    whileHover={{ borderColor: 'rgba(197,160,89,0.3)', background: 'rgba(15,15,15,0.8)' }}
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-8 h-8 flex items-center justify-center"
                                            style={{ border: '1px solid rgba(197,160,89,0.2)' }}>
                                            <Icon size={14} className="text-gold/70 group-hover:text-gold transition-colors" />
                                        </div>
                                        <div className="text-alabaster text-sm font-medium">{f.title}</div>
                                    </div>
                                    <p className="text-platinum/40 text-xs font-light leading-relaxed">{f.desc}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}