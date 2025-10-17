import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const Hero = () => {
    return (
        <section
            id="home"
            className="relative h-screen flex items-center justify-center text-center overflow-hidden"
            style={{
                background: "url('/iks.jpg') center/cover no-repeat",
            }}
        >
            {/* Overlay for readability */}
            <div className="absolute inset-0 bg-black/65"></div>

            <motion.div
                className="relative z-10 p-6 md:p-12 max-w-4xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h1
                    className="text-2xl md:text-4xl font-bold tracking-tight mb-6 text-red-500 bg-black/20 px-3 py-2 rounded-md"
                >
                    Mahayogi Gorakhnath University Gorakhpur
                </h1>
                <h1
                    className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-orange-400"
                >
                    IKS – Center for Traditional Medicine
                </h1>

                <p className="text-base md:text-lg mb-8 text-white/90 bg-black/50 px-3 py-2 rounded-md inline-block">
                    A collaborative initiative by Guru Gorakhnath Institute of Medical Sciences, Mahayogi Gorakhnath University Gorakhpur, AICTE, and IKS Division,
                    Ministry of Education, dedicated to the revival and scientific validation of Ayurveda.
                </p>

                <div className="flex justify-center items-center gap-4 mb-12">
                    {[
                        { src: "/logo.png", alt: "MGU Logo" },
                        { src: "/aicte.png", alt: "AICTE Logo" },
                        { src: "/ikslogo.png", alt: "IKS Logo" },
                        { src: "/ggims.png", alt: "GGIMS Logo" },
                    ].map((logo) => (
                        <motion.img
                            key={logo.alt}
                            src={logo.src}
                            alt={logo.alt}
                            className="h-16 md:h-20"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.3 }}
                        />
                    ))}
                </div>

                <Button
                    size="lg"
                    className="bg-orange-500 text-white hover:bg-orange-600 hover:scale-105 transition-transform duration-300"
                    onClick={() =>
                        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
                    }
                >
                    Discover More
                </Button>
            </motion.div>
        </section>
    );
};