import { motion } from 'framer-motion';
import { config } from '@/config';

export function Stats() {
    const { stats } = config.dynamicContent;

    const data = [
        { label: "Años de Experiencia", value: stats.experienceYears, suffix: "+" },
        { label: "Clientes Satisfechos", value: stats.casesWon, suffix: "+" },
        { label: "Ahorro Generado", value: stats.recoveredAmount, suffix: "" }
    ];

    return (
        <section className="py-20 bg-[#002b55] border-y border-[#2ECC71]/10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {data.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="text-center md:text-left border-l-2 border-[#2ECC71] pl-8"
                        >
                            <p className="text-zinc-400 font-sans text-xs tracking-[0.2em] uppercase mb-2 font-bold">
                                {item.label}
                            </p>
                            <div className="flex items-baseline md:justify-start justify-center text-white">
                                <span className="text-5xl md:text-6xl font-display font-bold">
                                    {item.value}
                                </span>
                                <span className="text-3xl font-display font-medium text-[#2ECC71] ml-1">
                                    {item.suffix}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}