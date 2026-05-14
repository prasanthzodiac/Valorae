import { useState, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, QrCode, RotateCcw, CheckCircle } from 'lucide-react';

function CardFront() {
    return (
        <div
            className="absolute inset-0 rounded-sm p-6 flex flex-col justify-between"
            style={{
                background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 50%, #1a1505 100%)',
                border: '1px solid rgba(197, 160, 89, 0.4)',
                boxShadow: '0 0 40px rgba(197, 160, 89, 0.1), inset 0 0 60px rgba(197, 160, 89, 0.03)',
                backfaceVisibility: 'hidden',
            }}
            aria-description="Valorae authentication card front face showing collectible verification details"
        >
            {/* Top row */}
            <div className="flex items-start justify-between">
                <div>
                    <div className="font-serif text-2xl text-gold tracking-[0.2em] mb-1">VALORAE</div>
                    <div className="laser-label text-platinum/40">Authentication Certificate</div>
                </div>
                <div className="w-10 h-8 rounded-sm" style={{
                    background: 'linear-gradient(135deg, #C5A059, #9A7A3A)',
                    boxShadow: '0 0 10px rgba(197,160,89,0.4)'
                }} />
            </div>

            {/* Middle content */}
            <div className="space-y-4">
                {/* Hologram chip */}
                <div className="flex items-center gap-3">
                    <div className="w-12 h-9 rounded-sm overflow-hidden" style={{
                        background: 'linear-gradient(135deg, #C5A059 0%, #D4B470 25%, #9A7A3A 50%, #C5A059 75%, #D4B470 100%)',
                        backgroundSize: '200% 200%',
                        animation: 'shimmer 3s linear infinite'
                    }} />
                    <div>
                        <div className="laser-label text-platinum/40">VALORAE ID</div>
                        <div className="text-alabaster text-sm font-mono">VLR-2024-001-X</div>
                    </div>
                </div>

                {/* Separator */}
                <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(197,160,89,0.4), transparent)' }} />

                {/* Details grid */}
                <div className="grid grid-cols-2 gap-4">
                    {[
                        ['Edition', '01 / 10'],
                        ['Signed By', 'Global Icon'],
                        ['Release', 'Genesis Drop'],
                        ['Status', '✓ Authentic'],
                    ].map(([label, val]) => (
                        <div key={label}>
                            <div className="laser-label text-platinum/40 mb-1">{label}</div>
                            <div className={`text-sm ${val.includes('✓') ? 'text-emerald-400' : 'text-alabaster'} font-light`}>
                                {val}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom row */}
            <div className="flex items-end justify-between">
                <div>
                    <div className="laser-label text-platinum/30 mb-2">QR Verification</div>
                    <div className="w-14 h-14 flex items-center justify-center"
                        style={{ border: '1px solid rgba(197,160,89,0.3)' }}>
                        <QrCode size={28} className="text-gold/70" />
                    </div>
                </div>
                <div className="text-right">
                    <div className="laser-label text-platinum/30 mb-1">Issued</div>
                    <div className="text-xs text-platinum/50 font-mono">2024-12-01</div>
                    <div className="flex items-center gap-1 justify-end mt-2">
                        <CheckCircle size={10} className="text-emerald-400" />
                        <span className="text-xs text-emerald-400">Verified</span>
                    </div>
                </div>
            </div>

            {/* Decorative corner engravings */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold/30" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold/30" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold/30" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold/30" />
        </div>
    );
}

function CardBack() {
    return (
        <div
            className="absolute inset-0 rounded-sm p-6 flex flex-col justify-between"
            style={{
                background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
                border: '1px solid rgba(197, 160, 89, 0.3)',
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
            }}
        >
            <div className="w-full h-10 mt-4" style={{ background: 'rgba(197,160,89,0.15)' }} />

            <div className="space-y-4">
                <div className="laser-label text-platinum/40">Digital Certificate of Authenticity</div>
                <p className="text-platinum/50 text-sm leading-relaxed font-light">
                    This certificate confirms the authenticity of the signed collectible bearing the Valorae ID above.
                    The signature has been witnessed, recorded, and verified by Valorae's authentication team.
                </p>
                <div className="h-px bg-gold/20" />
                <div className="font-serif text-gold italic text-lg">Valorae</div>
                <div className="laser-label text-platinum/30">Premium Authenticated Collectibles</div>
            </div>

            <div className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2" style={{ border: '1px dashed rgba(197,160,89,0.3)' }}>
                    <Shield size={12} className="text-gold" />
                    <span className="laser-label text-gold/60">Tamper-Proof Sealed</span>
                </div>
            </div>
        </div>
    );
}

export default function AuthCard() {
    const [flipped, setFlipped] = useState(false);

    return (
        <div className="flex flex-col items-center">
            <div
                className="relative cursor-pointer"
                style={{ width: '320px', height: '200px', perspective: '1000px' }}
                onClick={() => setFlipped(!flipped)}
            >
                <motion.div
                    animate={{ rotateY: flipped ? 180 : 0 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                    style={{ width: '100%', height: '100%', transformStyle: 'preserve-3d', position: 'relative' }}
                >
                    <CardFront />
                    <CardBack />
                </motion.div>
            </div>
            <button
                className="mt-4 flex items-center gap-2 text-platinum/40 text-xs font-light hover:text-gold/60 transition-colors"
                onClick={() => setFlipped(!flipped)}
            >
                <RotateCcw size={10} />
                {flipped ? 'View front' : 'Flip to view certificate'}
            </button>
        </div>
    );
}