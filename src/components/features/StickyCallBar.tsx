import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function StickyCallBar() {
    const phoneNumber = config.contact.phone.replace(/\s+/g, '');
    const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}`;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#002b55] border-t border-[#2ECC71]/30 p-4 pb-safe flex gap-4 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
            <Button
                className="flex-1 bg-[#2ECC71] hover:bg-[#27ae60] text-[#003366] font-bold border-none shadow-lg shadow-green-500/20"
                onClick={() => window.open(whatsappUrl, '_blank')}
            >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
            </Button>
            <Button
                className="flex-1 bg-white hover:bg-zinc-200 text-[#003366] font-bold border-none shadow-lg"
                onClick={() => window.location.href = `tel:${phoneNumber}`}
            >
                <Phone className="w-4 h-4 mr-2" />
                Llamar
            </Button>
        </div>
    );
}