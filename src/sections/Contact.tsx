import { motion } from "framer-motion"
import {
    Mail,
    Github,
    Linkedin,
    MapPin,
    Phone,
    Send,
    MessageCircle,
} from "lucide-react"
import { Button } from "../components/ui/Button"
import { Card, CardContent } from "../components/ui/Card"
import emailjs from "emailjs-com"
import { useState } from "react"

export function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        title: "",
        message: "",
    })

    const [loading, setLoading] = useState(false)
    const [status, setStatus] = useState(null)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        setStatus(null)

        const templateParams = {
            name: formData.name,
            email: formData.email,
            title: formData.title,
            message: formData.message,
            time: new Date().toLocaleString(),
        }

        emailjs
            .send(
                "service_3plheeg",
                "template_m5y4qsz",
                templateParams,
                "g5URf2AfshKF-2QGc"
            )
            .then(
                () => {
                    setStatus("success")
                    setFormData({ name: "", email: "", title: "", message: "" })
                },
                () => {
                    setStatus("error")
                }
            )
            .finally(() => setLoading(false))
    }

    return (
        <section
            id="contact"
            className="py-20 md:py-32 bg-background relative overflow-hidden"
        >
            {/* Background accents */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-slate-300/20 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                        Get in Touch
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        I’m actively looking for opportunities. Feel free to reach out via
                        email or WhatsApp.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-bold mb-8 text-foreground">
                            Contact Information
                        </h3>

                        <div className="space-y-6">
                            <Card>
                                <CardContent className="flex items-center p-6 gap-4">
                                    <Mail className="w-6 h-6 text-primary" />
                                    <a
                                        href="mailto:anushkakhemaria@gmail.com"
                                        className="text-muted-foreground hover:text-primary"
                                    >
                                        anushkakhemaria@gmail.com
                                    </a>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardContent className="flex items-center p-6 gap-4">
                                    <Phone className="w-6 h-6 text-primary" />
                                    <span className="text-muted-foreground">
                                        +91 94798 10400
                                    </span>
                                </CardContent>
                            </Card>

                            <div className="grid grid-cols-3 gap-4">
                                <Card
                                    className="cursor-pointer"
                                    onClick={() =>
                                        window.open(
                                            "https://www.linkedin.com/in/anushka-khemaria",
                                            "_blank"
                                        )
                                    }
                                >
                                    <CardContent className="flex flex-col items-center p-4 gap-2">
                                        <Linkedin className="text-primary" />
                                        <span>LinkedIn</span>
                                    </CardContent>
                                </Card>

                                <Card
                                    className="cursor-pointer"
                                    onClick={() =>
                                        window.open(
                                            "https://github.com/anushkakhemaria17",
                                            "_blank"
                                        )
                                    }
                                >
                                    <CardContent className="flex flex-col items-center p-4 gap-2">
                                        <Github className="text-primary" />
                                        <span>GitHub</span>
                                    </CardContent>
                                </Card>

                                <Card
                                    className="cursor-pointer"
                                    onClick={() =>
                                        window.open(
                                            "https://wa.me/919479810400?text=Hi%20Anushka,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.",
                                            "_blank"
                                        )
                                    }
                                >
                                    <CardContent className="flex flex-col items-center p-4 gap-2">
                                        <MessageCircle className="text-primary" />
                                        <span>WhatsApp</span>
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="flex items-center gap-2 text-muted-foreground">
                                <MapPin className="text-primary" />
                                <span>India</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Card>
                            <CardContent className="p-8">
                                <h3 className="text-2xl font-bold mb-6 text-foreground">
                                    Send a Message
                                </h3>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <input
                                        id="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your Name"
                                        className="w-full border rounded-md px-3 py-2"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Your Email"
                                        className="w-full border rounded-md px-3 py-2"
                                    />

                                    <input
                                        id="title"
                                        required
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="Subject"
                                        className="w-full border rounded-md px-3 py-2"
                                    />

                                    <textarea
                                        id="message"
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Your message"
                                        className="w-full border rounded-md px-3 py-2 min-h-[120px]"
                                    />

                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full"
                                        disabled={loading}
                                    >
                                        {loading ? "Sending..." : "Send Message"}
                                        <Send className="ml-2 w-4 h-4" />
                                    </Button>

                                    {status === "success" && (
                                        <p className="text-green-600 text-sm">
                                            Message sent successfully!
                                        </p>
                                    )}
                                    {status === "error" && (
                                        <p className="text-red-600 text-sm">
                                            Failed to send message. Please try again.
                                        </p>
                                    )}
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}