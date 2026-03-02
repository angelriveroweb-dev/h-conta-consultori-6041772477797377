import { motion } from "framer-motion";
import { config } from "@/config";
import { ShieldCheck, TrendingUp, Briefcase } from "lucide-react";

export function Features() {
    const { features } = config.dynamicContent;
    const icons = [TrendingUp, ShieldCheck, Briefcase];

    return (
        <section id="features" className="py-32 bg-[#003366]">
            <div className="container mx-auto px-6">
                <div className="mb-20">
                    <p className="text-[#2ECC71] font-sans text-xs tracking-[0.3em] uppercase mb-4 font-bold">
                        Nuestros Servicios
                    </p>
                    <h2 className="text-4xl md:text-6xl font-display text-white">
                        Aliados <span className="text-[#2ECC71] italic">Estratégicos</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature: any, index: number) => {
                        const Icon = icons[index] || ShieldCheck;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="group p-10 bg-[#002b55] border border-[#2ECC71]/10 hover:border-[#2ECC71]/50 transition-all duration-500 rounded-xl"
                            >
                                <div className="w-14 h-14 bg-[#2ECC71]/10 rounded-lg flex items-center justify-center mb-8 group-hover:bg-[#2ECC71] transition-colors duration-500">
                                    <Icon className="w-7 h-7 text-[#2ECC71] group-hover:text-[#003366] transition-colors duration-500" />
                                </div>

                                <h3 className="text-2xl font-display text-white mb-4">
                                    {feature.title}
                                </h3>

                                <p className="text-zinc-400 font-sans leading-relaxed">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}