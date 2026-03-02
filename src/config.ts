export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "2cd2d4c5-343c-46a9-850b-7061a843b04b",
    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },
    // External Links
    bookingUrl: "#contact",
    paymentLink: "#",
    googleMapsReviewUrl: "#",

    // Analytics Webhook Configuration
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    // Dynamic Content (Architecture of Persuasion)
    dynamicContent: {
        city: "Toluca",
        localAnchor: "Doctores",
        stats: {
            casesWon: 500,
            experienceYears: 15,
            recoveredAmount: "100%"
        },
        specialization: {
            title: "H-COnta",
            pain: "Complejidad Fiscal",
            ego: "Tranquilidad",
            hook: "Tu tranquilidad fiscal empieza aquí",
            subheadline: "Expertos Contables en Toluca. Transformamos la complejidad fiscal en claridad y ahorro económico real para tu negocio."
        },
        features: [
            {
                title: "Ahorro Fiscal Legal",
                desc: "Estrategias contables para optimizar tu carga tributaria sin riesgos."
            },
            {
                title: "Regularización Inmediata",
                desc: "Te salvamos de apuros fiscales y multas del SAT con rapidez."
            },
            {
                title: "Gestión 360°",
                desc: "Desde nóminas hasta auditorías, cuidamos cada número de tu empresa."
            }
        ]
    },

    // Real Testimonials Data
    testimonials: [
        {
            name: "Mariana Sanchez",
            role: "Dueña de Negocio",
            text: "El servicio es excelente y rápido, me salvó de un apuro y me ahorró económicamente.",
            tags: ["Rapidez", "Ahorro"]
        },
        {
            name: "Yesika Pineda",
            role: "Cliente Remoto",
            text: "Excelente servicio !! Incluso a distancia son muy amables. Recomendado al 100%.",
            tags: ["Atención Remota"]
        },
        {
            name: "Alma Sanchez Tapia",
            role: "Emprendedora",
            text: "El mejor acompañamiento en contabilidad. Te explican todo si tienes dudas.",
            tags: ["Acompañamiento"]
        }
    ],

    contact: {
        address: "Jose Maria, C. J. Ma. Glez Arratia 18 Sur 604, Doctores, 50060 Toluca de Lerdo, Méx.",
        phone: "+52 722 204 9044",
        email: "contacto@h-conta.com",
        mapLink: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3765.757847427668!2d-99.6466597846817!3d19.29574218696213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cd89742039157b%3A0xd466d593ef237eae!2sH-COnta%20Consultori%20604%20(DESPACHO%20CONTABLE)!5e0!3m2!1ses!2smx!4v1708000000000!5m2!1ses!2smx"
    }
};