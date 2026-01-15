"use client";

import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const info = [
    {
        icon: <FaPhoneAlt />,
        title: "Phone",
        description: "(+1) 571 244 0710",
    },
    {
        icon: <FaEnvelope />,
        title: "Email",
        description: "pradyumnakr0@gmail.com",
    },

];

const Contact = () => {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 2.4, duration: 0.4, ease: "easeIn" } }}
            className="py-6"
        >
            <div className="container mx-auto">
                <div className="flex flex-col gap-[30px] xl:flex-row xl:gap-[60px] justify-center items-center h-full min-h-[60vh]">
                    {/* Text & Form (Using a simple message for now as no backend) */}
                    <div className="flex-1 flex flex-col gap-6 p-10 rounded-xl bg-[#27272c] w-full max-w-[600px] border border-accent/10">
                        <h3 className="text-4xl text-accent font-bold">Let's work together</h3>
                        <p className="text-white/60 text-lg">
                            I am currently available for full-time opportunities.
                            Feel free to reach out via phone or email.
                        </p>

                        <div className="grid grid-cols-1 gap-6 mt-6">
                            {info.map((item, index) => {
                                return (
                                    <div key={index} className="flex items-center gap-6">
                                        <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#27272c] text-accent rounded-md flex items-center justify-center shadow-lg border border-accent/20">
                                            <div className="text-[28px]">{item.icon}</div>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-white/60 mb-1">{item.title}</p>
                                            <h3 className="text-xl">{item.description}</h3>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </motion.section>
    );
};

export default Contact;
