import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function Hero() {
    const { dynamicContent } = config;
    const { specialization } = dynamicContent;

    return (
        <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#003366]">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
                    alt="Corporate Office"
                    className="w-full h-full object-cover opacity-30 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#003366] via-[#003366]/90 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#003366] via-transparent to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="mb-8"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="h-[1px] w-12 bg-[#2ECC71]"></div>
                            <p className="text-[#2ECC71] font-sans text-xs tracking-[0.2em] uppercase font-bold">
                                Despacho Contable en {dynamicContent.city}
                            </p>
                        </div>

                        <h1 className="font-display font-bold text-5xl md:text-7xl leading-tight text-white mb-6">
                            {specialization.hook}
                        </h1>
                        
                        <p className="text-xl text-zinc-300 font-sans font-light leading-relaxed max-w-2xl border-l-4 border-[#2ECC71] pl-6 mb-10">
                            {specialization.subheadline}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                size="lg"
                                className="bg-[#2ECC71] text-[#003366] hover:bg-white hover:text-[#003366] rounded-none px-10 py-6 text-sm tracking-widest uppercase font-bold shadow-xl transition-all duration-300"
                                onClick={() => window.location.href = '#contact'}
                            >
                                Solicitar Asesoría
                                <ArrowRight className="ml-3 w-5 h-5" />
                            </Button>
                            
                            <div className="flex items-center gap-2 px-6 py-4 bg-white/5 backdrop-blur-sm border border-white/10">
                                <CheckCircle2 className="text-[#2ECC71] w-5 h-5" />
                                <span className="text-sm text-white font-medium">Respuesta Inmediata</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}