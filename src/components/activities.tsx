import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ActivityItem = ({ children }: any) => (
    <li className="flex items-start gap-3">
        <span className="text-orange-500 mt-1">✓</span>
        <span>{children}</span>
    </li>
);

export const Activities = () => {
    return (
        <section id="activities" className="py-20 relative z-10">
            <div className="container mx-auto px-4">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-orange-500 drop-shadow-sm">
                        Methodology & Activities
                    </h2>
                    <p className="text-muted-foreground mt-2">
                        A holistic plan covering research, student engagement, and community outreach.
                    </p>
                </motion.div>

                {/* Tabs */}
                <Tabs defaultValue="research" className="w-full">
                    {/* Tabs List */}
                    <TabsList className="grid w-full grid-cols-3 gap-2">
                        {[
                            { value: "research", label: "Research" },
                            { value: "student", label: "Student Engagement" },
                            { value: "outreach", label: "Outreach" },
                        ].map((tab) => (
                            <TabsTrigger
                                key={tab.value}
                                value={tab.value}
                                className="
                  bg-transparent backdrop-blur-md border-2 border-orange-400 rounded-2xl py-2 text-sm font-medium
                  transition-all duration-300
                  hover:border-orange-500 hover:bg-orange-200
                  data-[state=active]:border-orange-500
                  data-[state=active]:bg-orange-200
                  data-[state=active]:text-orange-700
                "
                            >
                                {/* Short label on mobile only */}
                                <span className="sm:hidden">
                                    {tab.value === "student" ? "Students" : tab.label}
                                </span>
                                <span className="hidden sm:inline">{tab.label}</span>
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    {/* Content Areas */}
                    <TabsContent
                        value="research"
                        className="
              mt-6 bg-transparent backdrop-blur-md border-2 border-orange-400 rounded-2xl p-6
              transition-all duration-300 hover:border-orange-500 hover:bg-orange-100
            "
                    >
                        <h3 className="font-semibold text-lg mb-4 text-orange-500">Research Plan</h3>
                        <ul className="space-y-2 text-muted-foreground">
                            <ActivityItem>Conceptual study via textual review of Ayurvedic classics.</ActivityItem>
                            <ActivityItem>In Silico studies including Network Pharmacology & Molecular Simulation.</ActivityItem>
                            <ActivityItem>In Vitro experimental studies and pilot open-label clinical trials.</ActivityItem>
                            <ActivityItem>Publication of findings in peer-reviewed journals.</ActivityItem>
                        </ul>
                    </TabsContent>

                    <TabsContent
                        value="student"
                        className="
              mt-6 bg-transparent backdrop-blur-md border-2 border-orange-400 rounded-2xl p-6
              transition-all duration-300 hover:border-orange-500 hover:bg-orange-100
            "
                    >
                        <h3 className="font-semibold text-lg mb-4 text-orange-500">Education & Mentoring</h3>
                        <ul className="space-y-2 text-muted-foreground">
                            <ActivityItem>Annual IKS exhibitions and student hackathons.</ActivityItem>
                            <ActivityItem>Mentoring of 3–5 innovative student projects annually.</ActivityItem>
                            <ActivityItem>Workshops on Ayurveda and modern validation methods.</ActivityItem>
                            <ActivityItem>Development of training modules and internship opportunities.</ActivityItem>
                        </ul>
                    </TabsContent>

                    <TabsContent
                        value="outreach"
                        className="
              mt-6 bg-transparent backdrop-blur-md border-2 border-orange-400 rounded-2xl p-6
              transition-all duration-300 hover:border-orange-500 hover:bg-orange-100
            "
                    >
                        <h3 className="font-semibold text-lg mb-4 text-orange-500">Community & Outreach</h3>
                        <ul className="space-y-2 text-muted-foreground">
                            <ActivityItem>Community workshops and awareness drives in rural/tribal areas.</ActivityItem>
                            <ActivityItem>Using folk media, storytelling, and social media for wider reach.</ActivityItem>
                            <ActivityItem>Campaigns in local schools and colleges to engage youth.</ActivityItem>
                            <ActivityItem>Documentation of traditional home remedies through community surveys.</ActivityItem>
                        </ul>
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    );
};
