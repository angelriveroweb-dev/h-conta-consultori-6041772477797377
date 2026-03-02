import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
    return (
        <section className="py-32 bg-[#2ECC71] text-[#003366] relative overflow-hidden">
            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
                        ¿Problemas con el SAT? <br/>
                        <span className="text-white">Resolvemos tu situación hoy.</span>
                    </h2>

                    <p className="text-xl font-medium mb-12 max-w-2xl mx-auto opacity-90">
                        No dejes que los problemas fiscales detengan tu crecimiento. Agenda una consulta gratuita de diagnóstico.
                    </p>

                    <Button
                        size="lg"
                        className="bg-[#003366] text-white hover:bg-white hover:text-[#003366] rounded-none px-12 py-6 text-sm tracking-widest uppercase font-bold shadow-2xl transition-all duration-300"
                        onClick={() => window.location.href = '#contact'}
                    >
                        Contactar Ahora <ArrowRight className="ml-4 w-5 h-5" />
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}