import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { config } from "@/config";

export function Testimonials() {
    const { testimonials } = config;

    return (
        <section id="testimonials" className="py-32 bg-[#002244] relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-24">
                    <h2 className="text-4xl md:text-6xl font-display text-white">
                        Voces de <span className="text-[#2ECC71] italic">Confianza</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item: any, i: number) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-[#003366] p-8 md:p-10 rounded-none border-l-4 border-[#2ECC71] shadow-2xl"
                        >
                            <Quote className="w-10 h-10 text-[#2ECC71]/20 mb-6" />
                            
                            <p className="text-lg font-display italic text-zinc-200 mb-8 leading-relaxed">
                                "{item.text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div>
                                    <p className="text-white font-bold uppercase tracking-wider text-sm">
                                        {item.name}
                                    </p>
                                    <p className="text-[#2ECC71] text-xs uppercase tracking-widest mt-1">
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-1 mt-6">
                                {[...Array(5)].map((_, idx) => (
                                    <Star key={idx} size={14} className="fill-[#2ECC71] text-[#2ECC71]" />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}