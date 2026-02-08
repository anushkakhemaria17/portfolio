import { motion } from "framer-motion"
import { Briefcase, Calendar, MapPin } from "lucide-react"

export function Experience() {
    return (
        <section id="experience" className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-bold font-heading mb-4 text-foreground">Work Experience</h2>
                    <div className="w-16 h-1 bg-primary rounded-full" />
                </motion.div>

                <div className="relative border-l border-muted/30 ml-3 md:ml-6 space-y-12">
                    {/* Experience Item */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="ml-8 md:ml-12 relative"
                    >
                        {/* Dot */}
                        <div className="absolute -left-[45px] md:-left-[61px] top-1.5 w-5 h-5 rounded-full border-4 border-white bg-primary shadow-sm" />

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-foreground">Software Developer</h3>
                                <div className="flex items-center text-muted-foreground mt-1">
                                    <Briefcase className="w-4 h-4 mr-2" />
                                    <span className="font-medium text-primary">MDP Infra Pvt. Ltd.</span>
                                </div>
                            </div>
                            <div className="mt-2 sm:mt-0 flex flex-col sm:items-end text-sm text-muted-foreground">
                                <div className="flex items-center">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    <span>2023 - Present</span>
                                </div>
                                <div className="flex items-center mt-1">
                                    <MapPin className="w-4 h-4 mr-2" />
                                    <span>India</span>
                                </div>
                            </div>
                        </div>

                        <ul className="space-y-3 text-muted-foreground max-w-2xl">
                            <li className="flex items-start">
                                <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-primary/60 rounded-full flex-shrink-0" />
                                <span>Built and optimized <strong className="text-foreground font-medium">10+ Django backend modules</strong>, enhancing system modularity and maintainability.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-primary/60 rounded-full flex-shrink-0" />
                                <span>Reduced API response times by <strong className="text-foreground font-medium">~30%</strong> through efficient query optimization and caching strategies.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-primary/60 rounded-full flex-shrink-0" />
                                <span>Implemented secure <strong className="text-foreground font-medium">JWT-based authentication</strong> ensuring robust data protection and user session management.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-primary/60 rounded-full flex-shrink-0" />
                                <span>Collaborated within a cross-functional team to translate complex business requirements into deliverable, production-ready features.</span>
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
