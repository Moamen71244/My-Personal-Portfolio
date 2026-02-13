import React, { useState } from "react";
import { Button, Input, Textarea, Card, CardBody } from "@heroui/react";
import { Mail, Send, Linkedin, Facebook, Github, Copy, CheckCircle2 } from "lucide-react";
import { PROFILE } from "../data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate a brief delay for "processing" feel
    setTimeout(() => {
        const subject = `Portfolio Contact from ${formData.name}`;
        const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
        window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setIsLoading(false);
        setFormData({ name: "", email: "", message: "" }); // Optional: clear form
    }, 800);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };



  return (
    <section id="contact" className="py-16 min-h-screen flex items-center justify-center lg:py-32 bg-white dark:bg-zinc-950 relative overflow-hidden" aria-label="Contact Me">
       {/* Background Glow - Lower z-index to prevent overlap */}
       <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-5 gap-10 md:gap-12 lg:gap-20 items-start">
            
            {/* Left Side: Context & Info */}
            <div className="lg:col-span-2 space-y-6 md:space-y-10">
                <div>
                    <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3 md:mb-6 leading-tight">
                        Let's start a <br/> <span className="text-violet-600 dark:text-violet-500">Conversation</span>
                    </h2>
                    <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
                        Interested in working together? I'm currently available for freelance projects and open to full-time opportunities.
                    </p>
                </div>

                <div className="space-y-6">
                    <Card 
                        as="a" 
                        href={`mailto:${PROFILE.email}`}
                        className="bg-zinc-50 dark:bg-zinc-900/40 rounded-xl border border-zinc-200 dark:border-zinc-800 p-1 hover:border-violet-500 dark:hover:border-violet-500 transition-colors shadow-sm cursor-pointer"
                    >
                        <CardBody className="flex flex-row items-center justify-between gap-4 p-4">
                            <div className="flex rounded-xl items-center gap-4">
                                <div className="p-3 rounded-xl bg-violet-100 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold uppercase tracking-wider mb-0.5">Inbox Me</h3>
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    <div className="flex gap-4">
                        {[
                            { icon: Linkedin, href: PROFILE.linkedin, label: "LinkedIn" },
                            { icon: Github, href: PROFILE.github, label: "GitHub" },
                            { icon: Facebook, href: PROFILE.facebook, label: "Facebook" }
                        ].map((social) => (
                            <Button 
                                key={social.label}
                                isIconOnly 
                                as="a" 
                                href={social.href} 
                                target="_blank" 
                                size="lg"
                                variant="bordered" 
                                className="rounded-2xl border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-white hover:border-violet-600 hover:bg-violet-600 dark:hover:border-violet-500 dark:hover:bg-violet-500/10 transition-all duration-300 w-12 h-12 md:w-14 md:h-14"
                                aria-label={social.label}
                            >
                                <social.icon size={22} />
                            </Button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Side: Enhanced Form */}
            <div className="lg:col-span-3 w-full">
                <Card className="bg-white dark:bg-zinc-900/30 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800/60 p-4 md:p-8 rounded-2xl md:rounded-[2rem] shadow-2xl shadow-zinc-200 dark:shadow-black/50">
                    <CardBody className="gap-6 md:gap-8 overflow-hidden">
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="grid md:grid-cols-2 gap-6">
                                <Input 
                                    type="text" 
                                    name="name"
                                    placeholder="Name" 
                                    variant="faded"
                                    radius="lg"
                                    size="lg"
                                    classNames={{
                                        input: "text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600",
                                        inputWrapper: "bg-zinc-50 dark:bg-zinc-950 rounded-xl border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 focus-within:!border-violet-600 dark:focus-within:!border-violet-500 transition-colors",
                                        label: "text-zinc-500 dark:text-zinc-400 font-medium pb-2 group-data-[filled-within=true]:text-zinc-700 dark:group-data-[filled-within=true]:text-zinc-300"
                                    }}
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                                <Input 
                                    type="email" 
                                    name="email"
                                    placeholder="Email" 
                                    variant="faded" 
                                    radius="lg"
                                    size="lg"
                                    classNames={{
                                        input: "text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600",
                                        inputWrapper: "bg-zinc-50 dark:bg-zinc-950 rounded-xl border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 focus-within:!border-violet-600 dark:focus-within:!border-violet-500 transition-colors",
                                        
                                    }}
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <Textarea 
                                name="message"
                                placeholder="I have an idea about..." 
                                minRows={4}
                                maxRows={12}
                                variant="faded" 
                                radius="lg"
                                size="lg"
                                classNames={{
                                    input: "text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600",
                                    inputWrapper: "bg-zinc-50 dark:bg-zinc-950 rounded-xl border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 focus-within:!border-violet-600 dark:focus-within:!border-violet-500 transition-colors",
                                    label: "text-zinc-500 dark:text-zinc-400 font-medium pb-2 group-data-[filled-within=true]:text-zinc-700 dark:group-data-[filled-within=true]:text-zinc-300"
                                }}
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                            
                            <Button 
                                type="submit"
                                color="primary" 
                                size="lg" 
                                radius="lg"
                                isLoading={isLoading}
                                className="w-full rounded-xl font-bold text-lg h-12 md:h-14 bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-600 dark:to-violet-500 hover:from-violet-500 hover:to-indigo-500 dark:hover:from-violet-500 dark:hover:to-violet-400 shadow-xl shadow-violet-500/20"
                                startContent={!isLoading && <Send size={20}/>}
                            >
                                {isLoading ? "Opening Mail Client..." : "Send Message"}
                            </Button>
                            
                            <p className="text-center text-zinc-500 dark:text-zinc-500 text-xs md:text-sm">
                                This will open your default email client.
                            </p>
                        </form>
                    </CardBody>
                </Card>
            </div>
        </div>
      </div>
    </section>
  );
}
