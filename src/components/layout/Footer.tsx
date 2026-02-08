import { Github, Linkedin, Twitter } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-muted/30 border-t py-12 mt-auto">
            <div className="container mx-auto px-4 text-center">
                <div className="flex justify-center space-x-6 mb-8">
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110 duration-200">
                        <Github size={24} />
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110 duration-200">
                        <Linkedin size={24} />
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110 duration-200">
                        <Twitter size={24} />
                    </a>
                </div>
                <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Portfolio. All rights reserved.
                </p>
            </div>
        </footer>
    )
}
