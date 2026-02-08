import { motion } from "framer-motion"
import { ArrowRight, Download, Terminal } from "lucide-react"
import { Button } from "../components/ui/Button"

export function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center bg-background overflow-hidden"
        >
            {/* Elegant background */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Soft gradient wash */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

                {/* Subtle grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)",
                        backgroundSize: "40px 40px",
                    }}
                />

                {/* Soft blur accents */}
                <div className="absolute top-32 left-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-32 right-20 w-80 h-80 bg-slate-300/20 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                >
                    {/* Role badge */}
                    <div className="inline-flex items-center justify-center px-4 py-2 mb-6 rounded-full border border-border bg-background">
                        <Terminal className="w-4 h-4 mr-2 text-primary" />
                        <span className="text-sm font-medium text-foreground">
                            Backend Software Engineer
                        </span>
                    </div>

                    {/* Name */}
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
                        Hi, I’m{" "}
                        <span className="text-primary">Anushka Khemaria</span>
                    </h1>

                    {/* Description */}
                    <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
                        I build scalable, production-ready backend systems using{" "}
                        <span className="text-foreground font-medium">Python</span>,{" "}
                        <span className="text-foreground font-medium">Django</span>, and{" "}
                        <span className="text-foreground font-medium">REST APIs</span>, with a
                        strong focus on performance, security, and clean architecture.
                    </p>

                    {/* CTA buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Button
                            size="lg"
                            className="group"
                            onClick={() =>
                                document
                                    .getElementById("projects")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                        >
                            View Projects
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>

                        <Button
                            variant="outline"
                            size="lg"
                            className="bg-background"
                            onClick={() => window.open("/resume.pdf", "_blank")}
                        >
                            Download Resume
                            <Download className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}