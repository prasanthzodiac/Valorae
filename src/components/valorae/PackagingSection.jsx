import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Package, Shield, FileText, QrCode } from 'lucide-react';

const layers = [
    { icon: Package, label: 'Matte Black Collector Box', desc: 'Rigid, grain-textured matte black exterior with gold foil Valorae emboss', delay: 0 },
    { icon: Shield, label: 'Hologram Seal', desc: 'Proprietary holographic tamper-evident security strip, laser-serialized', delay: 0.1 },
    { icon: FileText, label: 'Certificate Card', desc: 'Heavyweight art paper certificate with gold foil signature panel', delay: 0.2 },
    { icon: QrCode, label: 'QR Verification Card', desc: 'Matte black NFC + QR card linked to the digital provenance record', delay: 0.3 },
];

export default function PackagingSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
    const y2 = useTransform(scrollYProgress, [0, 1], [30, -30]);
    const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

    return (
        <section ref={ref} className="relative py-32 lg:py-44 overflow-hidden" style={{ background: '#050505' }}>
            <div className="max-w-[120rem] mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Text side */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="laser-label text-gold/60 mb-4">Unboxing Experience</div>
                        <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light text-alabaster leading-none mb-8">
                            Designed Like a<br />
                            <span className="text-gold-gradient italic">Collector's Artifact.</span>
                        </h2>

                        <div className="space-y-6">
                            {layers.map((layer, i) => {
                                const Icon = layer.icon;
                                return (
                                    <motion.div
                                        key={i}
                                        className="flex gap-4 group"
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: layer.delay }}
                                    >
                                        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center mt-0.5 transition-all duration-300"
                                            style={{ border: '1px solid rgba(197,160,89,0.2)' }}>
                                            <Icon size={14} className="text-gold/60 group-hover:text-gold transition-colors" />
                                        </div>
                                        <div>
                                            <div className="text-alabaster font-medium text-sm mb-1">{layer.label}</div>
                                            <div className="text-platinum/40 text-sm font-light leading-relaxed">{layer.desc}</div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <div className="mt-10 flex items-center gap-3 text-platinum/40 text-sm font-light">
                            <div className="w-8 h-px bg-gold/30" />
                            Soft cloth wrapping included on every piece
                        </div>
                    </motion.div>

                    {/* 3D Packaging visualization */}
                    <div className="relative h-96 lg:h-[500px] flex items-center justify-center">
                        {/* Box layers with parallax */}
                        <motion.div
                            style={{ y: y1, rotate }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            {/* Outer box shadow */}
                            <motion.div
                                className="relative w-56 h-72"
                                whileHover={{ rotateY: 15, rotateX: -10 }}
                                transition={{ type: 'spring', stiffness: 200 }}
                                style={{ transformStyle: 'preserve-3d', perspective: '800px' }}
                            >
                                {/* Box front */}
                                <div className="absolute inset-0"
                                    style={{
                                        background: 'linear-gradient(145deg, #1a1a1a 0%, #0a0a0a 60%, #151005 100%)',
                                        border: '1px solid rgba(197,160,89,0.4)',
                                        boxShadow: '0 30px 80px rgba(0,0,0,0.8), 0 0 40px rgba(197,160,89,0.1)',
                                    }}>
                                    {/* Gold logo */}
                                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                                        <div className="font-serif text-2xl tracking-[0.3em] text-gold">VALORAE</div>
                                        <div className="w-12 h-px bg-gold/40" />
                                        <div className="laser-label text-gold/40">Authenticated</div>

                                        {/* Embossed V */}
                                        <div className="absolute bottom-6 right-6 font-serif text-4xl text-gold/10 font-bold">V</div>
                                    </div>

                                    {/* Corner marks */}
                                    {[['top-2 left-2', 'border-t border-l'],
                                    ['top-2 right-2', 'border-t border-r'],
                                    ['bottom-2 left-2', 'border-b border-l'],
                                    ['bottom-2 right-2', 'border-b border-r']].map(([pos, border], i) => (
                                        <div key={i} className={`absolute ${pos} w-3 h-3 ${border} border-gold/25`} />
                                    ))}
                                </div>

                                {/* Hologram strip */}
                                <motion.div
                                    className="absolute -right-1 top-8 bottom-8 w-2"
                                    style={{
                                        background: 'linear-gradient(180deg, #C5A059, #D4B470, #9A7A3A, #C5A059)',
                                        backgroundSize: '100% 200%',
                                        animation: 'shimmer 3s linear infinite'
                                    }}
                                />
                            </motion.div>
                        </motion.div>

                        {/* Certificate card floating in front */}
                        <motion.div
                            style={{ y: y2 }}
                            className="absolute bottom-10 left-8 lg:bottom-16 lg:left-12"
                        >
                            <motion.div
                                className="w-40 p-3"
                                style={{
                                    background: 'rgba(20,16,8,0.9)',
                                    border: '1px solid rgba(197,160,89,0.3)',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                                }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                            >
                                <div className="laser-label text-gold/60 mb-2">Certificate</div>
                                <div className="text-alabaster text-xs font-light mb-2">Edition 01 / 10</div>
                                <div className="h-px bg-gold/20 mb-2" />
                                <div className="text-platinum/30 text-xs font-mono">VLR-2024-001</div>
                            </motion.div>
                        </motion.div>

                        {/* QR card */}
                        <motion.div
                            style={{ y: y2 }}
                            className="absolute top-10 right-4 lg:top-16 lg:right-8"
                        >
                            <motion.div
                                className="w-20 h-20 p-3 flex items-center justify-center"
                                style={{
                                    background: 'rgba(15,15,15,0.9)',
                                    border: '1px solid rgba(197,160,89,0.2)',
                                }}
                                initial={{ opacity: 0, y: -20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.7 }}
                            >
                                <QrCode size={32} className="text-gold/60" />
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}