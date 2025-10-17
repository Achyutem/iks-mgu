import { projectObjectives } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

export const Objectives = () => {
    return (
        <section id="objectives" className="py-20">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-orange-500">
                        Project Objectives
                    </h2>
                    <p className="text-gray-700 mt-2 max-w-2xl mx-auto">
                        Our mission is to bridge traditional wisdom with modern science through a structured, multi-faceted approach.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectObjectives.map((obj, index) => (
                        <motion.div
                            key={obj.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true, amount: 0.5 }}
                        >
                            <Card className="h-full bg-transparent backdrop-blur-md border-2 border-orange-400 rounded-2xl p-6 transition-all duration-300 hover:border-orange-500 hover:bg-orange-100">
                                <CardHeader className="flex flex-row items-center gap-4">
                                    <div className="bg-orange-200/50 rounded-md p-3">
                                        <obj.icon className="h-6 w-6 text-orange-500" />
                                    </div>
                                    <CardTitle className="text-orange-500">{obj.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-700">{obj.description}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
