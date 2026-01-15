"use client";

import { motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";

const experience = [
    {
        company: "CCC Intelligent Systems",
        position: "Software Engineer",
    },
    {
        company: "Sanghani Center for Artificial Intelligence & Data Analytics",
        position: "Software Engineer",
    },
    {
        company: "Southern Piedmont Agricultural Research and Extension Center",
        position: "Software Engineer",
    },
    {
        company: "Temenos",
        position: "Software Engineer",
    },
    {
        company: "Statosphere Technology",
        position: "Software Engineer Intern",
    },
    {
        company: "Inkers.ai",
        position: "Software Engineer Intern",
    },
];

const Experience = () => {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.4, duration: 0.4, ease: "easeIn" } }}
            className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0"
        >
            <div className="container mx-auto">
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                    <h3 className="text-4xl font-bold text-accent mb-6">My Experience</h3>
                    <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 mb-10 text-lg leading-relaxed">
                        My professional journey has been diverse, spanning from AI/ML startups to large-scale enterprise solutions.
                    </p>

                    <ScrollArea className="h-[400px]">
                        <div className="space-y-8 pl-8 border-l-2 border-accent/20 ml-4 relative">
                            {experience.map((item, index) => {
                                return (
                                    <div key={index} className="relative group">
                                        {/* Dot on the timeline */}
                                        <span className="absolute -left-[41px] top-6 h-[16px] w-[16px] rounded-full bg-[#232329] border-2 border-accent transition-all duration-300 group-hover:scale-125 group-hover:bg-accent"></span>

                                        <div
                                            className="bg-[#232329] py-6 px-10 rounded-xl flex flex-col justify-center gap-1 border border-transparent hover:bg-[#2e2e36] hover:border-accent/50 transition-all duration-300"
                                        >
                                            <h3 className="text-xl max-w-[260px] min-h-[30px] font-bold group-hover:text-accent transition-colors duration-300">
                                                {item.position}
                                            </h3>
                                            <div className="flex items-center gap-3">
                                                <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                                                <p className="text-white/60 text-lg">{item.company}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </ScrollArea>
                </div>
            </div>
        </motion.section>
    );
};

export default Experience;
