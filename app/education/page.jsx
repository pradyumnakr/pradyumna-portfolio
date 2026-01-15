"use client";

import { motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FaGraduationCap, FaUniversity } from "react-icons/fa";

const education = [
    {
        institution: "Virginia Tech",
        degree: "Master's in Computer Science",
        icon: <FaGraduationCap />,
    },
    {
        institution: "Visvesvaraya Technological University",
        degree: "Bachelor's in Computer Science and Engineering",
        icon: <FaUniversity />,
    },
];

const Education = () => {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.4, duration: 0.4, ease: "easeIn" } }}
            className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0"
        >
            <div className="container mx-auto">
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                    <h3 className="text-4xl font-bold text-accent mb-6">My Education</h3>
                    <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 mb-10 text-lg leading-relaxed">
                        My academic journey has been driven by a passion for technology and a deep curiosity for how things work.
                    </p>

                    <ScrollArea className="h-[400px]">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                            {education.map((item, index) => {
                                return (
                                    <div
                                        key={index}
                                        className="bg-[#232329] h-[220px] py-8 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-4 hover:bg-[#2e2e36] transition-all duration-300 border border-transparent hover:border-accent/50 group"
                                    >
                                        <div className="text-accent text-3xl group-hover:scale-110 transition-transform duration-300">
                                            {item.icon}
                                        </div>
                                        <div className="flex flex-col items-center lg:items-start gap-1">
                                            <h3 className="text-2xl font-bold max-w-[300px] text-center lg:text-left text-white group-hover:text-accent transition-colors duration-300">
                                                {item.degree}
                                            </h3>
                                            <div className="flex items-center gap-3 mt-2">
                                                <span className="w-[8px] h-[8px] rounded-full bg-accent/60"></span>
                                                <p className="text-white/70 text-lg">{item.institution}</p>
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

export default Education;
