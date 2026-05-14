import { motion } from 'framer-motion';

const floatingWords = [
    'Authenticity', 'Rarity', 'Legacy', 'Ownership',
    'Culture', 'Collectors', 'Icons', 'History',
    'Heritage', 'Provenance', 'Scarcity', 'Prestige',
];

function FloatingWord({ word, index }) {
    const positions = [
        { x: '8%', y: '15%' }, { x: '75%', y: '8%' }, { x: '45%', y: '20%' }, { x: '20%', y: '75%' },
        { x: '65%', y: '65%' }, { x: '85%', y: '45%' }, { x: '30%', y: '50%' }, { x: '55%', y: '85%' },
        { x: '12%', y: '45%' }, { x: '90%', y: '80%' }, { x: '40%', y: '40%' }, { x: '70%', y: '30%' },
    ];
    const pos = positions[index % positions.length];

    return (
        <motion.div
            className="absolute cursor-default select-none"
            style={{
                left: pos.x,
                top: pos.y,
                animationDuration: `${4 + index * 0.5}s`,
                animationDelay: `${index * 0.3}s`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            animate={{
                y: [0, -10, 0],
                opacity: [0.25, 0.5, 0.25],
            }}
            whileHover={{ opacity: 0.9, scale: 1.1 }}
        >
            <span className={`font-serif italic text-${index % 3 === 0 ? 'gold' : 'platinum/30'} 
        text-${index % 4 === 0 ? '2xl' : index % 4 === 1 ? 'lg' : index % 4 === 2 ? 'xl' : 'base'}`}
                style={{
                    color: index % 5 === 0 ? '#C5A059' : index % 3 === 0 ? 'rgba(197,160,89,0.4)' : 'rgba(142,145,150,0.2)',
                    fontSize: ['1.5rem', '1rem', '1.25rem', '0.875rem', '1.75rem', '0.75rem'][index % 6],
                }}>
                {word}
            </span>
        </motion.div>
    );
}

export default function VisionSection() {
    return (
        <section className="relative py-44 lg:py-60 overflow-hidden" style={{ background: '#050505' }}>
            {/* Ambient */}
            <div className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(197,160,89,0.04) 0%, transparent 60%)' }} />

            {/* Floating words */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {floatingWords.map((word, i) => (
                    <FloatingWord key={word} word={word} index={i} />
                ))}
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="laser-label text-gold/60 mb-6">The Bigger Picture</div>
                    <h2 className="font-serif text-[clamp(2.5rem,5vw,5rem)] font-light text-alabaster leading-none mb-8">
                        More Than<br />
                        <span className="text-gold-gradient italic">Merchandise.</span>
                    </h2>

                    <div className="w-16 h-px bg-gold/30 mx-auto mb-8" />

                    <p className="text-platinum/60 text-xl font-light leading-relaxed max-w-2xl mx-auto mb-12">
                        Valorae is building a global collectible ecosystem at the intersection of
                        celebrity culture, fan emotion, authentication, and limited-edition commerce.
                        Rare ownership experiences for the world's most dedicated fans.
                    </p>

                    <p className="text-platinum/30 font-serif italic text-2xl">
                        "From signature to legacy."
                    </p>
                </motion.div>
            </div>
        </section>
    );
}