import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Eye, 
  Camera, 
  UploadCloud, 
  Users, 
  History, 
  Percent, 
  FileText, 
  Focus, 
  WifiOff, 
  ShieldCheck, 
  ArrowRight,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background overflow-hidden selection:bg-primary/20">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/app-icon.png" alt="OoculAI™ Icon" className="w-8 h-8 rounded-lg shadow-sm" />
            <span className="font-semibold text-lg tracking-tight font-display">OoculAI™</span>
          </div>
          <Button variant="secondary" className="rounded-full shadow-sm text-sm font-medium h-9 px-6 transition-all hover:shadow-md">
            Request Early Access
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <motion.div style={{ y: y1, opacity: opacityHero }} className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90" />
          <img src="/hero-bg.png" alt="Abstract eye iris" className="w-full h-[120%] object-cover object-top opacity-30 mix-blend-luminosity" />
        </motion.div>
        
        <div className="container mx-auto max-w-5xl text-center">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer}
            className="flex flex-col items-center"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              AI-Powered Eye Disease Detection
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 max-w-4xl text-balance leading-tight">
              Early detection satisfies.<br className="hidden md:block"/> <span className="text-primary">Late detection devastates.</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-xl text-muted-foreground mb-10 max-w-2xl text-balance">
              Your eyes deserve more than guesswork. OoculAI™ brings the power of artificial intelligence to eye health screening — right from your smartphone.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 items-center w-full justify-center">
              <Button size="lg" className="rounded-full px-8 h-12 text-base font-medium shadow-lg hover:shadow-xl transition-all">
                Request Early Access
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base font-medium group">
                See How It Works
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* The Numbers Section */}
      <section className="py-20 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center"
          >
            {[
              { number: "2.2B+", label: "People globally with vision impairment" },
              { number: "50%", label: "Of blindness cases are preventable" },
              { number: "10s", label: "All OoculAI™ needs to screen an eye" },
              { number: "1", label: "Smartphone is all the equipment you need" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeIn} className="flex flex-col items-center">
                <span className="text-4xl md:text-5xl font-bold text-primary mb-2 font-display tracking-tight">{stat.number}</span>
                <span className="text-sm md:text-base text-muted-foreground font-medium text-balance">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Two Scan Modes */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Two Powerful Scan Modes.<br/>One Mission.</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Clinical-grade analysis adapted for everyday environments.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Camera className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Smart Camera Scan</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                No expensive equipment? No problem. Simply capture your eye using your phone's camera — front or back. OoculAI™'s AI engine analyzes the image in seconds to detect signs of <strong className="text-foreground">Normal</strong> or <strong className="text-foreground">Cataract</strong> conditions.
              </p>
              <div className="flex items-center gap-3 text-sm font-medium text-primary bg-primary/5 p-3 rounded-lg w-fit">
                <Focus className="w-4 h-4" />
                Built-in positioning guide ensures accurate capture.
              </div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center mb-6">
                <UploadCloud className="w-7 h-7 text-secondary-foreground" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Fundus Image Analysis</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                For clinical-grade screening, upload retinal fundus images directly into the app. OoculAI™'s deep learning model identifies <strong className="text-foreground">Normal</strong>, <strong className="text-foreground">Cataract</strong>, and <strong className="text-foreground">Glaucoma</strong> — three of the leading causes of preventable blindness worldwide.
              </p>
              <div className="flex items-center gap-3 text-sm font-medium text-secondary-foreground bg-secondary/10 p-3 rounded-lg w-fit">
                <ShieldCheck className="w-4 h-4" />
                Trained on extensive clinical datasets.
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Doctor Image Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden shadow-xl"
            >
              <img src="/doctor-scan.png" alt="Doctor using OoculAI™ for an eye scan" className="w-full h-auto object-cover aspect-4/3 md:aspect-square" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Built For Everyone Who Cares About Sight</h2>
              <ul className="space-y-6">
                {[
                  { title: "Ophthalmologists & Eye Clinics", desc: "Quick preliminary screening tool" },
                  { title: "General Practitioners", desc: "First-line eye health assessment" },
                  { title: "Rural Health Workers", desc: "Accessible screening where specialists aren't available" },
                  { title: "Medical Students & Researchers", desc: "Learning and study companion" },
                  { title: "Families & Individuals", desc: "Personal eye health monitoring at home" }
                ].map((audience, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="mt-1 bg-background shadow-sm rounded-full p-1 border border-border">
                      <ChevronRight className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{audience.title}</h4>
                      <p className="text-muted-foreground">{audience.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why OoculAI Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Why OoculAI™?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Designed for clinical precision, built for everyday usability.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Eye, title: "AI That Sees What You Can't", desc: "Trained deep learning models detect early-stage eye conditions invisible to the naked eye, before symptoms appear." },
              { icon: Users, title: "Complete Patient Management", desc: "Add patients, track scan history, monitor eye health over time. Every scan is linked to a patient profile." },
              { icon: Percent, title: "Instant Confidence Scores", desc: "Real-time results with AI confidence percentages, severity levels, and detailed notes within seconds." },
              { icon: FileText, title: "Professional PDF Reports", desc: "Generate clean, shareable medical-grade PDF reports for every scan. Share with ophthalmologists or patients." },
              { icon: Focus, title: "Smart Capture Guide", desc: "Intelligent positioning guide shows users exactly how to angle and position their eye for accurate results." },
              { icon: WifiOff, title: "Offline & Private", desc: "No cloud, no sign-in, no data leaves the device. Every scan, patient record, and report stays locally on the phone." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="flex flex-col p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <feature.icon className="w-8 h-8 text-primary mb-4" />
                <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Workflow */}
      <section className="py-24 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">How It Works in 5 Steps</h2>
          </motion.div>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 md:translate-x-0 hidden md:block" />

            <div className="space-y-12">
              {[
                "Select or add a patient",
                "Choose Camera Scan or Upload Fundus",
                "Capture or upload the eye image",
                "AI analyzes and delivers results instantly",
                "Save scan, generate PDF, share with doctor"
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex flex-col md:flex-row items-center gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className="flex-1 text-center md:text-right hidden md:block">
                    {i % 2 === 0 && <span className="text-lg font-medium">{step}</span>}
                  </div>
                  
                  <div className="relative z-10 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-md shrink-0">
                    {i + 1}
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <span className={`text-lg font-medium ${i % 2 === 0 ? "md:hidden" : ""}`}>{step}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-foreground text-background text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/hero-bg.png')] bg-cover bg-center mix-blend-screen" />
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeIn} className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              One App. Two Models.<br/>Three Diseases. Zero Excuses.
            </motion.h2>
            <motion.p variants={fadeIn} className="text-xl text-muted/80 mb-10 max-w-2xl mx-auto">
              OoculAI™ doesn't replace your doctor — it empowers you to reach one sooner. Early screening saves sight. And now, it fits in your pocket.
            </motion.p>
            <motion.h3 variants={fadeIn} className="text-2xl md:text-3xl font-semibold mb-12 text-primary dark:text-primary-foreground">
              See the future of eye care. Before it's too late.
            </motion.h3>
            
            <motion.div variants={fadeIn} className="flex flex-col items-center gap-4 max-w-md mx-auto">
              <div className="w-full flex">
                <input type="email" placeholder="Enter your email address" className="flex-1 h-14 rounded-l-full px-6 bg-background/10 border border-background/20 text-background placeholder:text-background/50 focus:outline-none focus:ring-2 focus:ring-primary" />
                <Button size="lg" className="rounded-r-full rounded-l-none h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Notify Me
                </Button>
              </div>
              <p className="text-sm text-muted/60">OoculAI™ is currently in development (Status: Unpublished). Request early access.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background pt-16 pb-8 px-6 border-t border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12">
            <div className="flex items-center gap-2">
              <img src="/app-icon.png" alt="OoculAI™ Icon" className="w-8 h-8 rounded-lg grayscale opacity-70" />
              <span className="font-semibold text-lg tracking-tight font-display text-muted-foreground">OoculAI™</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground font-medium">
              <span>Camera Eye Scan</span>
              <span>•</span>
              <span>Fundus Image Upload</span>
              <span>•</span>
              <span>Patient Profiles</span>
              <span>•</span>
              <span>Offline First</span>
              <span>•</span>
              <span>Privacy</span>
            </div>
          </div>
          
          <div className="text-center md:text-left text-xs text-muted-foreground space-y-4 max-w-4xl">
            <p className="leading-relaxed">
              <strong>Disclaimer:</strong> OoculAI™ is intended for preliminary screening purposes only and does not constitute medical diagnosis. It is not a substitute for professional medical advice, examination, or treatment. Always consult a qualified ophthalmologist or healthcare provider for accurate diagnosis and treatment decisions. The developers shall not be held liable for any medical decisions made based on the app's results.
            </p>
            <div className="flex flex-col md:flex-row justify-between items-center pt-4 border-t border-border/50 gap-4">
              <p>© 2025 OoculAI™ by Prem Mohan. All rights reserved. OoculAI™ is a trademark.</p>
              <p>Developed by Prem Mohan</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
