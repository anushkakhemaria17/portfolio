import { motion } from "framer-motion"

export function About() {
    return (
        <section id="about" className="py-20 md:py-32 bg-white">
            <div className="container mx-auto px-4 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center md:text-left"
                >
                    <h2 className="text-3xl font-bold font-heading mb-8 text-foreground">About Me</h2>

                    <div className="prose prose-lg text-muted-foreground max-w-none">
                        <p className="mb-6 leading-relaxed">
                            I am a Software Engineer with <span className="text-foreground font-medium">1+ year of experience</span> building production-ready backend systems using <span className="text-foreground font-medium">Python and Django</span>. Currently working at <span className="text-foreground font-medium">MDP Infra Pvt. Ltd.</span>, I specialize in designing scalable REST APIs, implementing secure JWT authentication, and optimizing database performance.
                        </p>
                        <p className="leading-relaxed">
                            My core strength lies in solving complex backend challenges—whether it's reducing API response times or architecting reliable data workflows. I am passionate about writing clean, maintainable code and working cross-functionally to deliver impactful software solutions.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
