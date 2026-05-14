import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Trophy, Music, Gamepad2, Users, Gem } from 'lucide-react';

const categories = [
    {
        icon: Film,
        title: 'Cinema',
        subtitle: 'Silver Screen Artifacts',
        items: ['Signed posters', 'Worn costumes', 'Production scripts', 'Prop replicas'],
        image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80&fit=crop',
        color: '#C5A059',
    },
    {
        icon: Trophy,
        title: 'Sports',
        subtitle: 'Championship Legacy',
        items: ['Signed bats & balls', 'Match-worn jerseys', 'Championship boots', 'Gold gloves'],
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80&fit=crop',
        color: '#6B9FD4',
    },
    {
        icon: Music,
        title: 'Music',
        subtitle: 'Sonic Artifacts',
        items: ['Signed lyric art', 'Stage-worn items', 'Concert memorabilia', 'Instrument pieces'],
        image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80&fit=crop',
        color: '#D4845A',
    },
    {
        icon: Gamepad2,
        title: 'Gaming',
        subtitle: 'Digital Culture',
        items: ['Pro mousepads', 'Esports jerseys', 'Signed controllers', 'Championship sets'],
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80&fit=crop',
        color: '#6E8FD4',
    },
    {
        icon: Users,
        title: 'Creators',
        subtitle: 'Gen-Z Icons',
        items: ['Exclusive hoodies', 'Collector cards', 'Branded boxes', 'Signed merch'],
        image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80&fit=crop',
        color: '#C59FD4',
    },
    {
        icon: Gem,
        title: 'Fashion',
        subtitle: 'Wearable Legacy',
        items: ['Signed accessories', 'Runway artifacts', 'Bespoke pieces', 'Luxury drops'],
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&fit=crop',
        color: '#D4C5A0',
    },
];

function CategoryCard({ cat, index }) {
    const [hovered, setHovered] = useState(false);
    const Icon = cat.icon;

    return (
        <motion.div
            className="relative overflow-hidden cursor-pointer group"
            style={{
                background: 'rgba(15,15,15,0.8)',
                border: '1px solid rgba(197,160,89,0.1)',
                borderRadius: '2px',
                minHeight: '220px',
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ borderColor: 'rgba(197,160,89,0.35)' }}
        >
            {/* Background image on hover */}
            <AnimatePresence>
                {hovered && (
                    <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <img src={cat.image} alt={cat.title} className="w-full h-full object-cover opacity-20" />
                        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(5,5,5,0.95) 30%, rgba(5,5,5,0.5) 100%)' }} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-10 p-6 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center transition-all duration-300"
                        style={{ border: `1px solid ${cat.color}30`, background: `${cat.color}10` }}>
                        <Icon size={18} style={{ color: cat.color }} />
                    </div>
                    <div>
                        <div className="text-alabaster font-serif text-xl">{cat.title}</div>
                        <div className="laser-label text-platinum/40">{cat.subtitle}</div>
                    </div>
                </div>

                <AnimatePresence>
                    {hovered && (
                        <motion.ul
                            className="space-y-2 mt-2"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            transition={{ duration: 0.3 }}
                        >
                            {cat.items.map((item) => (
                                <li key={item} className="flex items-center gap-2">
                                    <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                                    <span className="text-platinum/70 text-sm font-light">{item}</span>
                                </li>
                            ))}
                        </motion.ul>
                    )}
                </AnimatePresence>

                {/* Bottom gold accent line */}
                <motion.div
                    className="absolute bottom-0 left-0 h-px"
                    style={{ background: `linear-gradient(90deg, ${cat.color}, transparent)` }}
                    animate={{ width: hovered ? '100%' : '0%' }}
                    transition={{ duration: 0.4 }}
                />
            </div>
        </motion.div>
    );
}

export default function CategoriesSection() {
    return (
        <section className="relative py-32 lg:py-44" style={{ background: '#050505' }}>
            <div className="max-w-[120rem] mx-auto px-6 lg:px-12">
                <motion.div
                    className="mb-16 text-center"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="laser-label text-gold/60 mb-4">All Verticals</div>
                    <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light text-alabaster leading-none">
                        Collect Across<br />
                        <span className="text-gold-gradient italic">Culture.</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                    {categories.map((cat, i) => (
                        <CategoryCard key={cat.title} cat={cat} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}