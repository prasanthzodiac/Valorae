import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const drops = [
    {
        id: 1,
        title: 'Cinema Icon Drop',
        subtitle: 'Hollywood Legend Collection',
        status: 'Live Auction',
        statusColor: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
        edition: '1 of 10',
        price: 'Current Bid: $4,200',
        category: 'Cinema',
        gradient: 'from-[#1a0a00] to-[#0a0505]',
        accentGradient: 'from-amber-600/20 to-transparent',
        image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80&fit=crop',
    },
    {
        id: 2,
        title: 'Sports Legend Drop',
        subtitle: 'Championship Era Artifacts',
        status: 'Upcoming',
        statusColor: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
        edition: '1 of 7',
        price: 'Starting: $2,800',
        category: 'Sports',
        gradient: 'from-[#00051a] to-[#000a0f]',
        accentGradient: 'from-blue-600/20 to-transparent',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80&fit=crop',
    },
    {
        id: 3,
        title: 'Creator Genesis Drop',
        subtitle: 'Digital Culture Collectibles',
        status: 'Sold Out',
        statusColor: 'text-platinum bg-platinum/10 border-platinum/30',
        edition: '1 of 5',
        price: 'Final: $6,100',
        category: 'Creators',
        gradient: 'from-[#0a0015] to-[#05000a]',
        accentGradient: 'from-purple-600/20 to-transparent',
        image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80&fit=crop',
    }
];

function DropCard({ drop, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="group relative flex flex-col overflow-hidden gold-glow-hover transition-all duration-500"
            style={{
                background: 'rgba(15,15,15,0.8)',
                border: '1px solid rgba(197, 160, 89, 0.15)',
                borderRadius: '2px',
            }}
        >
            {/* Gold top border that illuminates on hover */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Image area */}
            <div className="relative h-72 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-b ${drop.accentGradient} z-10`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent z-10" />
                <motion.img
                    src={drop.image}
                    alt={drop.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                />

                {/* Status badge */}
                <div className={`absolute top-4 left-4 z-20 px-3 py-1 border text-xs font-medium tracking-widest uppercase ${drop.statusColor}`}>
                    {drop.status}
                </div>

                {/* Edition */}
                <div className="absolute top-4 right-4 z-20">
                    <div className="laser-label text-gold/80">{drop.edition}</div>
                </div>

                {/* Category */}
                <div className="absolute bottom-4 left-4 z-20">
                    <div className="laser-label text-platinum/50">{drop.category}</div>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-2xl text-alabaster font-light mb-1 group-hover:text-gold transition-colors duration-300">
                    {drop.title}
                </h3>
                <p className="text-platinum/60 text-sm mb-5 font-light">{drop.subtitle}</p>

                <div className="perf-line mb-5" />

                <div className="flex items-center justify-between mt-auto">
                    <div>
                        <div className="laser-label text-platinum/40 mb-1">Valuation</div>
                        <div className="text-gold font-serif text-lg">{drop.price}</div>
                    </div>
                    <motion.a
                        href="#"
                        className="btn-ghost-gold px-5 py-2.5 flex items-center gap-2 text-xs"
                        whileHover={{ gap: '12px' }}
                    >
                        View Drop <ArrowRight size={12} />
                    </motion.a>
                </div>
            </div>

            {/* Corner accent */}
            <div className="absolute bottom-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 right-0 w-full h-px bg-gold/50" />
                <div className="absolute bottom-0 right-0 w-px h-full bg-gold/50" />
            </div>
        </motion.div>
    );
}

export default function DropsSection() {
    return (
        <section id="drops" className="relative py-32 lg:py-40" style={{ background: '#050505' }}>
            {/* Background texture */}
            <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #C5A059 0%, transparent 50%), radial-gradient(circle at 80% 50%, #1a3a5c 0%, transparent 50%)' }} />

            <div className="max-w-[120rem] mx-auto px-6 lg:px-12">
                {/* Header */}
                <motion.div
                    className="mb-16 lg:mb-24"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="laser-label text-gold/60 mb-4">Curated Releases</div>
                    <div className="flex items-end justify-between flex-wrap gap-6">
                        <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light text-alabaster leading-none">
                            Featured Collector<br />
                            <span className="text-gold-gradient">Drops</span>
                        </h2>
                        <a href="#" className="btn-ghost-gold px-6 py-3 flex items-center gap-2 text-xs">
                            View All Drops <ArrowRight size={12} />
                        </a>
                    </div>
                </motion.div>

                {/* Cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {drops.map((drop, i) => (
                        <DropCard key={drop.id} drop={drop} index={i} />
                    ))}
                </div>

                {/* Bottom marquee */}
                <div className="mt-20 overflow-hidden">
                    <div className="perf-line mb-6" />
                    <div className="flex animate-marquee whitespace-nowrap">
                        {[...Array(4)].map((_, i) => (
                            <span key={i} className="laser-label text-gold/20 mr-12">
                                AUTHENTICATED · NUMBERED · VERIFIED · EXCLUSIVE · COLLECTIBLE · RARE · LEGACY ·&nbsp;
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}