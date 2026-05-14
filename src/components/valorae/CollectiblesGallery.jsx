import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const collectibles = [
    {
        id: 'VLR-001',
        title: 'Muhammad Ali',
        subtitle: 'Championship Gloves',
        category: 'Sports',
        edition: '01 / 12',
        price: '$18,500',
        status: 'Upcoming',
        color: '#C5A059',
        image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&q=80&fit=crop',
        tags: ['Signed', 'Verified', 'Numbered'],
    },
    {
        id: 'VLR-002',
        title: 'Quentin Tarantino',
        subtitle: 'Pulp Fiction Script',
        category: 'Cinema',
        edition: '01 / 8',
        price: '$9,200',
        status: 'Drops May 28',
        color: '#D4845A',
        image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80&fit=crop',
        tags: ['Original', 'Annotated', 'Signed'],
    },
    {
        id: 'VLR-003',
        title: 'Miles Davis',
        subtitle: 'Kind of Blue Vinyl',
        category: 'Music',
        edition: '01 / 20',
        price: '$6,800',
        status: 'Drops Jun 4',
        color: '#6B9FD4',
        image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80&fit=crop',
        tags: ['Pressed', 'Signed', 'Sealed'],
    },
    {
        id: 'VLR-004',
        title: 'Serena Williams',
        subtitle: 'Wimbledon Racquet',
        category: 'Sports',
        edition: '01 / 5',
        price: '$22,000',
        status: 'Auction',
        color: '#9FD46B',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=80&fit=crop',
        tags: ['Match-Worn', 'Verified', 'Framed'],
    },
    {
        id: 'VLR-005',
        title: 'Virgil Abloh',
        subtitle: 'Off-White Archive Piece',
        category: 'Fashion',
        edition: '01 / 3',
        price: '$31,000',
        status: 'Reserve Now',
        color: '#C59FD4',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&fit=crop',
        tags: ['Archive', 'Provenance', 'Signed'],
    },
    {
        id: 'VLR-006',
        title: 'Ninja',
        subtitle: 'World Championship Setup',
        category: 'Gaming',
        edition: '01 / 15',
        price: '$4,500',
        status: 'Drops Jun 12',
        color: '#6E8FD4',
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80&fit=crop',
        tags: ['Setup', 'Signed', 'Limited'],
    },
];

function CollectibleCard({ item, index }) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            className="relative flex-shrink-0 cursor-pointer overflow-hidden"
            style={{
                width: '300px',
                height: '420px',
                border: `1px solid rgba(197,160,89,0.12)`,
                background: '#0a0a0a',
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ borderColor: 'rgba(197,160,89,0.4)', y: -4 }}
        >
            {/* Background image */}
            <div className="absolute inset-0">
                <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    style={{ opacity: hovered ? 0.35 : 0.18, transition: 'opacity 0.5s ease' }}
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background: hovered
                            ? `linear-gradient(to top, #050505 40%, rgba(5,5,5,0.5) 100%)`
                            : `linear-gradient(to top, #050505 60%, rgba(5,5,5,0.7) 100%)`,
                        transition: 'background 0.5s ease',
                    }}
                />
            </div>

            {/* Color accent line top */}
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }} />

            {/* Category + ID */}
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                <span className="laser-label" style={{ color: item.color, opacity: 0.8, fontSize: '0.6rem' }}>
                    {item.category}
                </span>
                <span className="font-mono text-platinum/30" style={{ fontSize: '0.6rem', letterSpacing: '0.1em' }}>
                    {item.id}
                </span>
            </div>

            {/* Bottom content */}
            <div className="absolute bottom-0 left-0 right-0 z-10 p-5">
                {/* Title block */}
                <div className="mb-4">
                    <h3 className="font-serif text-2xl font-light text-alabaster leading-tight">{item.title}</h3>
                    <p className="text-platinum/50 text-sm font-light mt-1">{item.subtitle}</p>
                </div>

                {/* Tags */}
                <AnimatePresence>
                    {hovered && (
                        <motion.div
                            className="flex flex-wrap gap-1.5 mb-4"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 4 }}
                            transition={{ duration: 0.25 }}
                        >
                            {item.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="laser-label px-2 py-1"
                                    style={{
                                        fontSize: '0.55rem',
                                        border: `1px solid ${item.color}30`,
                                        color: item.color,
                                        background: `${item.color}08`,
                                    }}
                                >
                                    {tag}
                                </span>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Price + Edition */}
                <div className="flex items-end justify-between">
                    <div>
                        <div className="laser-label text-platinum/30 mb-1" style={{ fontSize: '0.55rem' }}>Starting from</div>
                        <div className="font-serif text-xl" style={{ color: item.color }}>{item.price}</div>
                    </div>
                    <div className="text-right">
                        <div className="laser-label text-platinum/30 mb-1" style={{ fontSize: '0.55rem' }}>Edition</div>
                        <div className="text-alabaster/70 text-sm font-light font-mono">{item.edition}</div>
                    </div>
                </div>

                {/* Hover CTA */}
                <AnimatePresence>
                    {hovered && (
                        <motion.div
                            className="mt-4 pt-4 flex items-center justify-between"
                            style={{ borderTop: `1px solid ${item.color}20` }}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div className="flex items-center gap-1.5">
                                <Shield size={10} style={{ color: item.color }} />
                                <span className="laser-label" style={{ color: item.color, fontSize: '0.55rem', opacity: 0.7 }}>
                                    {item.status}
                                </span>
                            </div>
                            <motion.div
                                className="flex items-center gap-1 laser-label text-alabaster/40"
                                style={{ fontSize: '0.55rem' }}
                                whileHover={{ x: 3 }}
                            >
                                View Details <ArrowRight size={8} />
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Verified badge */}
            <motion.div
                className="absolute top-5 right-5 w-6 h-6 flex items-center justify-center z-10"
                style={{ border: `1px solid ${item.color}40`, background: `${item.color}10` }}
                animate={{ opacity: hovered ? 1 : 0.4 }}
            >
                <Shield size={10} style={{ color: item.color }} />
            </motion.div>
        </motion.div>
    );
}

export default function CollectiblesGallery() {
    const scrollRef = useRef(null);

    const scroll = (dir) => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
    };

    return (
        <section className="relative py-20 overflow-hidden" style={{ background: '#050505' }}>
            {/* Ambient top separator */}
            <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(197,160,89,0.2), transparent)' }} />

            {/* Header row */}
            <div className="max-w-[120rem] mx-auto px-6 lg:px-12 mb-10 flex items-end justify-between">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="laser-label text-gold/60 mb-3">Upcoming Drops</div>
                    <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] font-light text-alabaster leading-none">
                        Authenticated <span className="text-gold-gradient italic">Collectibles</span>
                    </h2>
                </motion.div>

                {/* Scroll arrows */}
                <motion.div
                    className="hidden md:flex items-center gap-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    <button
                        onClick={() => scroll(-1)}
                        className="w-10 h-10 flex items-center justify-center transition-all duration-200"
                        style={{ border: '1px solid rgba(197,160,89,0.2)', color: '#C5A059' }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(197,160,89,0.5)'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(197,160,89,0.2)'}
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <button
                        onClick={() => scroll(1)}
                        className="w-10 h-10 flex items-center justify-center transition-all duration-200"
                        style={{ border: '1px solid rgba(197,160,89,0.2)', color: '#C5A059' }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(197,160,89,0.5)'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(197,160,89,0.2)'}
                    >
                        <ChevronRight size={16} />
                    </button>
                </motion.div>
            </div>

            {/* Horizontal scroll track */}
            <div
                ref={scrollRef}
                className="flex gap-5 overflow-x-auto pb-4"
                style={{
                    paddingLeft: 'max(1.5rem, calc((100vw - 120rem) / 2 + 3rem))',
                    paddingRight: '3rem',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                }}
            >
                <style>{`.hide-scroll::-webkit-scrollbar { display: none; }`}</style>
                {collectibles.map((item, i) => (
                    <CollectibleCard key={item.id} item={item} index={i} />
                ))}
            </div>

            {/* Fade edges */}
            <div className="absolute top-0 left-0 bottom-0 w-24 pointer-events-none"
                style={{ background: 'linear-gradient(to right, #050505, transparent)' }} />
            <div className="absolute top-0 right-0 bottom-0 w-24 pointer-events-none"
                style={{ background: 'linear-gradient(to left, #050505, transparent)' }} />
        </section>
    );
}