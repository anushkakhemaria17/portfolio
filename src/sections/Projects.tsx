import { motion } from "framer-motion"
import { ExternalLink, Github, Code, Database, BarChart } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card"
import { Button } from "../components/ui/Button"

const projects = [
    {
        title: "E-Commerce Platform",
        description: "Full-stack Django application featuring a robust cart system, RESTful API architecture, and scalable search functionality.",
        tags: ["Django", "Python", "REST APIs", "SQLite", "JavaScript"],
        link: "#",
        github: "#",
        icon: <Code className="w-6 h-6 text-primary" />
    },
    {
        title: "Behaviour & Sentiment Analysis",
        description: "NLP-based text processing system analyzing 100k+ records using TF-IDF and sentiment scoring algorithms.",
        tags: ["Python", "Pandas", "NLP", "Machine Learning", "Matplotlib"],
        link: "#",
        github: "#",
        icon: <BarChart className="w-6 h-6 text-primary" />
    }
]

export function Projects() {
    return (
        <section id="projects" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-bold font-heading mb-4 text-foreground">Featured Projects</h2>
                    <div className="w-16 h-1 bg-primary rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full flex flex-col border-none shadow-sm hover:shadow-md transition-shadow">
                                <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
                                    <div className="p-3 bg-secondary rounded-lg">
                                        {project.icon}
                                    </div>
                                    <div>
                                        <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow flex flex-col">
                                    <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-md">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex gap-4 mt-auto">
                                        <Button variant="outline" size="sm" className="w-full">
                                            <Github className="mr-2 h-4 w-4" /> Code
                                        </Button>
                                        {/* Demo button optional based on deployment */}
                                        {/* <Button size="sm" className="w-full">
                      <ExternalLink className="mr-2 h-4 w-4" /> Demo
                    </Button> */}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
