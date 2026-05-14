import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Globe, Award } from 'lucide-react';

const partnerPerks = [
    'Valorae handles all manufacturing & packaging',
    'Premium authentication & documentation',
    'Custom website & auction execution',
    'Global marketing & PR strategy',
    'Logistics & fulfilment worldwide',
    '60 / 40 transparent revenue split',
];

export default function CreatorSection() {
    return (
        <section id="apply" className="relative py-32 lg:py-44 overflow-hidden" style={{ background: '#060606' }}>
            {/* Ambient */}
            <div className="absolute inset-0 pointer-events-none opacity-5"
                style={{ background: 'radial-gradient(ellipse at 30% 50%, #C5A059, transparent 60%)' }} />

            <div className="max-w-[120rem] mx-auto px-6 lg:px-12">
                {/* Header */}
                <motion.div
                    className="mb-20 text-center"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="laser-label text-gold/60 mb-4">Partnership Program</div>
                    <h2 className="font-serif text-[clamp(2rem,4.5vw,4rem)] font-light text-alabaster leading-none mb-6 max-w-3xl mx-auto">
                        For Icons, Creators &amp;<br />
                        <span className="text-gold-gradient italic">Cultural Leaders.</span>
                    </h2>
                    <p className="text-platinum/60 text-lg font-light max-w-2xl mx-auto leading-relaxed">
                        Valorae partners with creators, actors, athletes, musicians, gamers, and public figures
                        to launch premium authenticated collector drops for their strongest fans.
                    </p>
                </motion.div>

                {/* Two CTA cards */}
                <div className="grid lg:grid-cols-2 gap-6 mb-20">
                    {/* Partner Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="group relative overflow-hidden p-10 lg:p-12"
                        style={{
                            background: 'linear-gradient(135deg, #0f0a02, #080503)',
                            border: '1px solid rgba(197,160,89,0.2)',
                        }}
                    >
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                            style={{ background: 'radial-gradient(circle at 70% 50%, rgba(197,160,89,0.06), transparent)' }} />

                        <Globe size={28} className="text-gold mb-6" />
                        <div className="laser-label text-gold/60 mb-3">For Agencies & Brands</div>
                        <h3 className="font-serif text-3xl text-alabaster mb-4 font-light">Partner With Valorae</h3>
                        <p className="text-platinum/50 font-light leading-relaxed mb-8 max-w-md">
                            Launch a world-class authenticated collectible drop for your client.
                            We handle everything from concept to delivery.
                        </p>
                        <motion.a
                            href="#"
                            className="btn-gold inline-flex items-center gap-3 px-8 py-4"
                            whileHover={{ gap: '16px' }}
                        >
                            Start Partnership <ArrowRight size={14} />
                        </motion.a>

                        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent
              opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </motion.div>

                    {/* Creator Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="group relative overflow-hidden p-10 lg:p-12"
                        style={{
                            background: 'rgba(15,15,15,0.6)',
                            border: '1px solid rgba(197,160,89,0.1)',
                        }}
                    >
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                            style={{ background: 'radial-gradient(circle at 30% 50%, rgba(197,160,89,0.04), transparent)' }} />

                        <Award size={28} className="text-gold/70 mb-6" />
                        <div className="laser-label text-gold/60 mb-3">For Individuals</div>
                        <h3 className="font-serif text-3xl text-alabaster mb-4 font-light">Apply as a Creator</h3>
                        <p className="text-platinum/50 font-light leading-relaxed mb-8 max-w-md">
                            Athletes, actors, musicians, gamers, and creators can apply to launch
                            a limited authenticated drop directly with Valorae.
                        </p>
                        <motion.a
                            href="#"
                            className="btn-ghost-gold inline-flex items-center gap-3 px-8 py-4"
                            whileHover={{ gap: '16px' }}
                        >
                            Apply Now <ArrowRight size={14} />
                        </motion.a>
                    </motion.div>
                </div>

                {/* Revenue split + perks */}
                <motion.div
                    className="p-8 lg:p-12"
                    style={{ border: '1px dashed rgba(197,160,89,0.2)', background: 'rgba(5,5,5,0.5)' }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    <div className="grid lg:grid-cols-3 gap-8 items-center">
                        {/* Revenue split visual */}
                        <div className="text-center">
                            <div className="font-serif text-6xl text-gold mb-2">60/40</div>
                            <div className="laser-label text-platinum/50">Transparent Revenue Split</div>
                            <div className="flex items-center justify-center gap-4 mt-4">
                                <div className="text-center">
                                    <div className="font-serif text-xl text-gold">60%</div>
                                    <div className="text-xs text-platinum/40 mt-1 font-light">Creator</div>
                                </div>
                                <div className="h-8 w-px bg-gold/20" />
                                <div className="text-center">
                                    <div className="font-serif text-xl text-platinum/60">40%</div>
                                    <div className="text-xs text-platinum/40 mt-1 font-light">Valorae Ops</div>
                                </div>
                            </div>
                        </div>

                        {/* Perks list */}
                        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-3">
                            {partnerPerks.map((perk) => (
                                <div key={perk} className="flex items-center gap-3">
                                    <TrendingUp size={12} className="text-gold/50 flex-shrink-0" />
                                    <span className="text-platinum/60 text-sm font-light">{perk}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}