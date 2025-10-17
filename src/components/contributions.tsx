import { motion } from "framer-motion";

export const Contribution = () => {
    return (
        <section id="contribution" className="py-20 relative z-10">
            <div className="container mx-auto px-4 text-center">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-orange-500 drop-shadow-sm">
                        Contribution to IKS Framework
                    </h2>
                    <p className="text-orange-600 mt-2 font-medium">
                        Aligning with the national vision for Indian Knowledge Systems.
                    </p>
                </motion.div>

                {/* Image Wrapper */}
                <motion.div
                    className="
            max-w-4xl mx-auto p-6 rounded-2xl border-2 border-orange-400 
            bg-transparent backdrop-blur-md transition-all duration-300 
            hover:border-orange-500 hover:bg-orange-100 hover:shadow-md
          "
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true, amount: 0.5 }}
                >
                    <img
                        src="/drishti.jpg"
                        alt="Drishti, Gyan, & Laukika Prayojana contributions"
                        className="rounded-xl w-full"
                    />
                </motion.div>
            </div>
        </section>
    );
};
