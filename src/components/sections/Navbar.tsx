import { motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { contact } = config;

    const links = [
        { href: "#features", label: "Servicios" },
        { href: "#testimonials", label: "Opiniones" },
        { href: "#contact", label: "Ubicación" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-40 bg-[#003366]/90 backdrop-blur-md border-b border-[#2ECC71]/20">
            <div className="container mx-auto px-6 h-24 flex items-center justify-between">
                <a href="#" className="text-2xl font-display font-bold tracking-wider text-white">
                    H-COnta
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-12">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-xs font-sans tracking-[0.2em] text-zinc-300 hover:text-[#2ECC71] transition-colors uppercase"
                        >
                            {link.label}
                        </a>
                    ))}
                    <Button 
                        variant="outline" 
                        className="border-[#2ECC71] text-[#2ECC71] hover:bg-[#2ECC71] hover:text-[#003366] rounded-none px-6 tracking-widest text-xs font-bold"
                        onClick={() => window.location.href = `tel:${contact.phone.replace(/\s+/g, '')}`}
                    >
                        <Phone className="w-3 h-3 mr-2" />
                        LLAMAR AHORA
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-[#002b55] border-b border-[#2ECC71]/20"
                >
                    <div className="flex flex-col p-6 gap-6">
                        {links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm font-sans tracking-widest text-zinc-300 hover:text-[#2ECC71] uppercase"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </motion.div>
            )}
        </nav>
    );
}