import { team } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TeamCard = ({ name, title, department, image }: any) => (
    <Card
        className={`bg-transparent backdrop-blur-md border-2 border-orange-400 rounded-2xl p-6 text-center flex flex-col items-center gap-4 transition-all duration-300 hover:border-orange-500 hover:bg-orange-100 ${image ? "min-h-[18rem]" : ""
            }`}
    >
        {image && (
            <img
                src={image}
                alt={name}
                className="w-32 h-32 rounded-full object-cover border-2 border-orange-400 block"
            />
        )}
        <div>
            <h3 className="text-xl font-semibold text-orange-500 mt-2">{name}</h3>
            <p className="text-orange-600">{title}</p>
            {department && <p className="text-gray-700 text-sm mt-1">{department}</p>}
        </div>
    </Card>
);



export const Team = () => {
    return (
        <section id="team" className="py-20 bg-secondary">
            <div className="container mx-auto px-4">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-orange-500">Our Team</h2>
                    <p className="text-muted-foreground mt-2">
                        The guiding force and the dedicated researchers behind this initiative.
                    </p>
                </motion.div>

                {/* Patron & Leadership Cards */}
                <h3 className="text-2xl font-semibold text-center text-orange-500 mb-6">Patron & Leadership</h3>
                <div className="grid md:grid-cols-3 gap-6 mb-12 justify-items-center">
                    {/* Chancellor */}
                    <motion.div
                        key="chancellor"
                        className="order-1 md:order-2"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        <TeamCard
                            name={team.patron.name}
                            title={team.patron.title}
                            image="/YogiAdityanath.webp"
                        />
                    </motion.div>

                    {/* Vice Chancellor */}
                    <motion.div
                        key="vc"
                        className="order-2 md:order-1"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        <TeamCard
                            name={team.advisoryBoard[0].name}
                            title={team.advisoryBoard[0].title}
                            image="/vcmgug.webp"
                        />
                    </motion.div>

                    {/* Registrar */}
                    <motion.div
                        key="registrar"
                        className="order-3 md:order-3"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        <TeamCard
                            name={team.advisoryBoard[1].name}
                            title={team.advisoryBoard[1].title}
                            image="/DRPradeepRao.jpg"
                        />
                    </motion.div>
                </div>


                {/* Advisory Board (text only) */}
                <div className="text-center mb-12">
                    <h3 className="text-2xl font-semibold mb-4 text-orange-500">Advisory Board</h3>
                    <div className="flex justify-center gap-8 flex-wrap">
                        {team.advisoryBoard.map((member, idx) => (
                            <div key={member.name + idx} className="text-center">
                                <p className="text-lg font-medium text-orange-500">{member.name}</p>
                                <p className="text-orange-600">{member.title}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Investigators */}
                <h3 className="text-2xl font-semibold text-center text-orange-500 mb-6">Investigating Team</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {team.investigators.map((member, index) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true, amount: 0.5 }}
                        >
                            <TeamCard
                                name={member.name}
                                title={member.role}
                                department={member.department}
                                isLead={member.role === "Principal Investigator"}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};