import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { config } from "@/config";

export function Contact() {
    const { contact } = config;

    return (
        <section id="contact" className="relative py-32 bg-[#003366]">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Info */}
                    <div>
                        <h2 className="text-5xl font-display text-white mb-12">
                            Contacto <span className="text-[#2ECC71]">Directo</span>
                        </h2>

                        <div className="space-y-10">
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-[#2ECC71]/10 flex items-center justify-center rounded-full shrink-0">
                                    <MapPin className="w-6 h-6 text-[#2ECC71]" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Visítanos</h4>
                                    <p className="text-zinc-300 max-w-xs leading-relaxed">{contact.address}</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-[#2ECC71]/10 flex items-center justify-center rounded-full shrink-0">
                                    <Phone className="w-6 h-6 text-[#2ECC71]" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Llámanos</h4>
                                    <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="text-2xl text-white hover:text-[#2ECC71] transition-colors font-display">
                                        {contact.phone}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-[#2ECC71]/10 flex items-center justify-center rounded-full shrink-0">
                                    <Mail className="w-6 h-6 text-[#2ECC71]" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">Escríbenos</h4>
                                    <a href={`mailto:${contact.email}`} className="text-zinc-300 hover:text-white transition-colors">
                                        {contact.email}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="h-[500px] w-full bg-[#002b55] rounded-2xl overflow-hidden border border-[#2ECC71]/20 shadow-2xl relative">
                         <iframe 
                            src={contact.mapLink}
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            className="opacity-80 hover:opacity-100 transition-opacity duration-500"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}