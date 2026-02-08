import { motion } from "framer-motion"
import { Mail, Github, Linkedin, MapPin, Phone, Send } from "lucide-react"
import { Button } from "../components/ui/Button"
import { Card, CardContent } from "../components/ui/Card"

export function Contact() {
    return (
        <section id="contact" className="py-20 md:py-32 bg-background relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-foreground">Get in Touch</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        I'm actively looking for opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-bold mb-8 text-foreground">Contact Information</h3>
                        <div className="space-y-6">
                            <Card className="hover:border-primary/50 transition-colors bg-card/50 backdrop-blur-sm">
                                <CardContent className="flex items-center p-6 gap-4">
                                    <div className="p-3 bg-primary/10 rounded-full text-primary">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-foreground">Email</h4>
                                        <a href="mailto:anushka.khemaria@example.com" className="text-muted-foreground hover:text-primary transition-colors">
                                            anushka.khemaria@example.com
                                        </a>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="hover:border-primary/50 transition-colors bg-card/50 backdrop-blur-sm">
                                <CardContent className="flex items-center p-6 gap-4">
                                    <div className="p-3 bg-primary/10 rounded-full text-primary">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-foreground">Phone</h4>
                                        <span className="text-muted-foreground">+91 98765 43210</span>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="grid grid-cols-2 gap-6">
                                <Card className="hover:border-primary/50 transition-colors bg-card/50 backdrop-blur-sm cursor-pointer group" onClick={() => window.open('#', '_blank')}>
                                    <CardContent className="flex flex-col items-center justify-center p-6 gap-3 text-center">
                                        <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:scale-110 transition-transform">
                                            <Linkedin className="w-6 h-6" />
                                        </div>
                                        <span className="font-medium text-foreground">LinkedIn</span>
                                    </CardContent>
                                </Card>

                                <Card className="hover:border-primary/50 transition-colors bg-card/50 backdrop-blur-sm cursor-pointer group" onClick={() => window.open('#', '_blank')}>
                                    <CardContent className="flex flex-col items-center justify-center p-6 gap-3 text-center">
                                        <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:scale-110 transition-transform">
                                            <Github className="w-6 h-6" />
                                        </div>
                                        <span className="font-medium text-foreground">GitHub</span>
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="flex items-center gap-3 mt-4 text-muted-foreground">
                                <MapPin className="w-5 h-5 text-primary" />
                                <span>Based in India</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        <Card className="h-full border-muted bg-card/50 backdrop-blur-sm shadow-xl">
                            <CardContent className="p-8">
                                <h3 className="text-2xl font-bold mb-6 text-foreground">Send a Message</h3>
                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                                            <input type="text" id="name" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="John Doe" />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                                            <input type="email" id="email" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="john@example.com" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="subject" className="text-sm font-medium text-foreground">Subject</label>
                                        <input type="text" id="subject" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Project Inquiry" />
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                                        <textarea id="message" className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Your message here..." />
                                    </div>

                                    <Button className="w-full text-lg" size="lg">
                                        Send Message <Send className="ml-2 w-4 h-4" />
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
