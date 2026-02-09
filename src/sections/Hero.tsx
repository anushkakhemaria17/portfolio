import { motion } from "framer-motion"
import { ArrowRight, Download, Terminal, Code, Briefcase, FileText, Award, GraduationCap } from "lucide-react"
import { Button } from "../components/ui/Button"

export function Hero() {
    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }

    return (
        <section
            id="home"
            className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center bg-background overflow-hidden py-20"
        >
            {/* Elegant background */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Soft gradient wash */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

                {/* Subtle grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)",
                        backgroundSize: "40px 40px",
                    }}
                />

                {/* Soft blur accents with slow movement */}
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.1, 0.15, 0.1],
                        rotate: [0, 5, 0]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl opacity-10"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.15, 0.1, 0.15],
                        x: [0, 20, 0]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-slate-200/40 rounded-full blur-3xl opacity-20"
                />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex flex-col items-center"
                    >
                        {/* Role badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1, duration: 0.4 }}
                            className="inline-flex items-center justify-center px-4 py-1.5 mb-8 rounded-full border border-border bg-background/50 backdrop-blur-sm shadow-sm"
                        >
                            <Terminal className="w-4 h-4 mr-2 text-primary" />
                            <span className="text-sm font-medium text-foreground/80 tracking-wide">
                                Backend Software Engineer
                            </span>
                        </motion.div>

                        {/* Name */}
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-tight">
                            Hi, I’m{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-700">
                                Anushka Khemaria
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
                            I build scalable, production-ready backend systems using{" "}
                            <span className="text-foreground font-semibold inline-block decoration-primary/20 underline decoration-2 underline-offset-4">Python</span>,{" "}
                            <span className="text-foreground font-semibold inline-block decoration-primary/20 underline decoration-2 underline-offset-4">Django</span>, and{" "}
                            <span className="text-foreground font-semibold inline-block decoration-primary/20 underline decoration-2 underline-offset-4">REST APIs</span>.
                            <br className="hidden md:block" /> Focused on performance, security, and clean architecture.
                        </p>
                    </motion.div>

                    {/* CTA Layout */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="w-full max-w-3xl"
                    >
                        {/* Primary CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                            <Button
                                size="lg"
                                className="group min-w-[160px] shadow-lg shadow-primary/10"
                                onClick={() => scrollToSection("projects")}
                            >
                                View Projects
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Button>

                            <Button
                                variant="outline"
                                size="lg"
                                className="bg-background/80 min-w-[160px] hover:bg-slate-50"
                                onClick={() => window.open("/resume.pdf", "_blank")}
                            >
                                Download Resume
                                <Download className="ml-2 h-4 w-4" />
                            </Button>
                        </div>

                        {/* Secondary Quick Links */}
                        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                            <Button
                                variant="secondary"
                                size="sm"
                                className="bg-slate-50 hover:bg-slate-100 text-muted-foreground hover:text-foreground border border-transparent hover:border-slate-200 transition-all font-medium"
                                onClick={() => scrollToSection("skills")}
                            >
                                <Code className="w-4 h-4 mr-2 opacity-70" />
                                Skills
                            </Button>

                            <Button
                                variant="secondary"
                                size="sm"
                                className="bg-slate-50 hover:bg-slate-100 text-muted-foreground hover:text-foreground border border-transparent hover:border-slate-200 transition-all font-medium"
                                onClick={() => scrollToSection("experience")}
                            >
                                <Briefcase className="w-4 h-4 mr-2 opacity-70" />
                                Experience
                            </Button>

                            <Button
                                variant="secondary"
                                size="sm"
                                className="bg-slate-50 hover:bg-slate-100 text-muted-foreground hover:text-foreground border border-transparent hover:border-slate-200 transition-all font-medium"
                                onClick={() => scrollToSection("education")}
                            >
                                <GraduationCap className="w-4 h-4 mr-2 opacity-70" />
                                Education
                            </Button>

                            <Button
                                variant="secondary"
                                size="sm"
                                className="bg-slate-50 hover:bg-slate-100 text-muted-foreground hover:text-foreground border border-transparent hover:border-slate-200 transition-all font-medium"
                                onClick={() => scrollToSection("certifications")}
                            >
                                <Award className="w-4 h-4 mr-2 opacity-70" />
                                Certifications
                            </Button>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}