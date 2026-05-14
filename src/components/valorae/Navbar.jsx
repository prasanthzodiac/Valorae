import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = ['Drops', 'Icons', 'Authentication', 'Vault', 'About', 'Apply'];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();

    useEffect(() => {
        const unsub = scrollY.on('change', v => setScrolled(v > 50));
        return unsub;
    }, [scrollY]);

    return (
        <motion.header
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
            style={{
                background: scrolled
                    ? 'rgba(5, 5, 5, 0.92)'
                    : 'transparent',
                backdropFilter: scrolled ? 'blur(20px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(197, 160, 89, 0.1)' : '1px solid transparent',
            }}
        >
            <nav className="max-w-[120rem] mx-auto px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">
                {/* Logo */}
                <motion.a
                    href="#"
                    className="font-serif text-2xl lg:text-3xl font-light tracking-[0.15em] text-alabaster"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    V<span className="text-gold">A</span>LOR<span className="text-gold">AE</span>
                </motion.a>

                {/* Desktop Nav */}
                <motion.ul
                    className="hidden lg:flex items-center gap-8"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {navLinks.map((link) => (
                        <li key={link}>
                            <a
                                href={`#${link.toLowerCase()}`}
                                className="text-platinum hover:text-alabaster transition-colors duration-300 text-xs font-medium tracking-[0.2em] uppercase relative group"
                            >
                                {link}
                                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                            </a>
                        </li>
                    ))}
                </motion.ul>

                {/* CTA */}
                <motion.div
                    className="hidden lg:flex items-center gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    <a href="#genesis" className="btn-gold px-6 py-2.5 text-xs tracking-widest font-semibold">
                        Join Collector List
                    </a>
                </motion.div>

                {/* Mobile Menu Toggle */}
                <button
                    className="lg:hidden text-alabaster p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            <motion.div
                className="lg:hidden overflow-hidden"
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                style={{ background: 'rgba(5,5,5,0.97)', backdropFilter: 'blur(20px)' }}
            >
                <div className="px-6 py-6 flex flex-col gap-5 border-t border-gold/10">
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-platinum hover:text-gold transition-colors text-sm font-medium tracking-[0.2em] uppercase"
                            onClick={() => setIsOpen(false)}
                        >
                            {link}
                        </a>
                    ))}
                    <a href="#genesis" className="btn-gold px-6 py-3 text-center text-xs tracking-widest mt-2">
                        Join Collector List
                    </a>
                </div>
            </motion.div>
        </motion.header>
    );
}