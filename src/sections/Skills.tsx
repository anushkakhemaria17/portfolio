import { motion } from "framer-motion"
import { Database, Server, BarChart, Terminal } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card"

const skillCategories = [
    {
        title: "Backend Development",
        icon: <Server className="w-5 h-5" />,
        skills: ["Python", "Django", "Django REST Framework", "REST APIs", "JWT Authentication"]
    },
    {
        title: "Databases",
        icon: <Database className="w-5 h-5" />,
        skills: ["PostgreSQL", "SQLite", "Database Optimization", "Schema Design"]
    },
    {
        title: "Data & ML",
        icon: <BarChart className="w-5 h-5" />,
        skills: ["Pandas", "NumPy", "NLP", "Machine Learning (Basic)", "Data Analysis"]
    },
    {
        title: "Tools & DevOps",
        icon: <Terminal className="w-5 h-5" />,
        skills: ["Git", "GitHub", "Tableau", "Excel", "VS Code"]
    }
]

export function Skills() {
    return (
        <section id="skills" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <h2 className="text-3xl font-bold font-heading mb-4 text-foreground">Technical Skills</h2>
                    <div className="w-16 h-1 bg-primary rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow">
                                <CardHeader className="flex flex-row items-center gap-3 pb-2 space-y-0">
                                    <div className="p-2 bg-secondary rounded-md text-primary">
                                        {category.icon}
                                    </div>
                                    <CardTitle className="text-lg font-semibold">{category.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2">
                                        {category.skills.map(skill => (
                                            <li key={skill} className="text-sm text-muted-foreground flex items-center">
                                                <div className="w-1.5 h-1.5 bg-primary/60 rounded-full mr-2" />
                                                {skill}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
