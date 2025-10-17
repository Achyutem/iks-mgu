import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Stethoscope, Beaker, BrainCircuit, Leaf } from "lucide-react";

const thematicAreas = [
    { icon: Beaker, title: "Chemical & Material Sciences", description: "Studying chemical properties relevant to medicine." },
    { icon: Stethoscope, title: "Medical & Health Sciences", description: "Focusing on the scientific aspects of health and healing." },
    { icon: BrainCircuit, title: "Philosophical & Cognitive Sciences", description: "Investigating the cognitive and philosophical aspects of health." },
    { icon: Leaf, title: "Nutritional & Pharmacological Sciences", description: "Exploring the role of food and herbs in well-being." },
];

export const About = () => {
    return (
        <section id="about" className="py-20 relative z-10">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-orange-500 drop-shadow-sm">
                        About The Project
                    </h2>
                    <p className="text-orange-600 font-semibold mt-2 text-lg">
                        Core Focus: Ayurveda-based remedies for inflammation & wound healing.
                    </p>
                </motion.div>

                {/* Thematic Area Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {thematicAreas.map((area, index) => (
                        <motion.div
                            key={area.title}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true, amount: 0.5 }}
                        >
                            <Card
                                className="
                  bg-transparent backdrop-blur-md border-2 border-orange-400 rounded-2xl p-6 text-center
                  transition-all duration-300 hover:border-orange-500 hover:bg-orange-100 hover:shadow-md
                "
                            >
                                <CardHeader className="flex flex-col items-center space-y-4">
                                    <div
                                        className="
                      p-3 rounded-full bg-orange-200 text-orange-500
                      group-hover:bg-orange-300 transition-colors duration-300
                    "
                                    >
                                        <area.icon className="h-8 w-8" />
                                    </div>
                                    <CardTitle className="text-lg font-semibold text-orange-500">
                                        {area.title}
                                    </CardTitle>
                                </CardHeader>

                                <CardContent>
                                    <p className="text-muted-foreground">{area.description}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
