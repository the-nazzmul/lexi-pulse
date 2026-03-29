'use client';

import { motion, Variants } from 'framer-motion';
import { Sparkles, Mic, FileText, ArrowRight, Brain, Globe, MessageSquare, ShieldCheck, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from 'next/image';
import { signIn } from 'next-auth/react';

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white relative overflow-x-hidden selection:bg-indigo-500/30 font-sans">
      {/* Background Animated Orbs */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="fixed top-0 -left-1/4 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[128px] pointer-events-none z-0" 
      />
      <motion.div 
        animate={{ scale: [1, 1.5, 1], x: [0, -50, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="fixed bottom-0 -right-1/4 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[128px] pointer-events-none z-0" 
      />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#020817]/80 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="relative w-10 h-10 overflow-hidden rounded-xl">
              <Image src="/logo.png" alt="LexiPulse Logo" fill className="object-cover" />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-emerald-400">LexiPulse</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            className="flex gap-4 items-center"
          >
            <div className="hidden md:flex gap-6 mr-6 text-sm font-medium text-slate-100">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
              <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            </div>
            <Button variant="ghost" className="hidden sm:flex hover:bg-slate-800/50" onClick={() => signIn('google', { callbackUrl: '/dashboard' })}>
              Log in
            </Button>
            <Button className="bg-white text-black hover:bg-slate-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]" onClick={() => signIn('google', { callbackUrl: '/dashboard' })}>
              Start for free
            </Button>
          </motion.div>
        </div>
      </nav>

      <div className="relative z-10">
        {/* === Hero Section === */}
        <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-indigo-500/30 mb-8"
          >
            <Sparkles className="h-4 w-4 text-indigo-400 animate-pulse" />
            <span className="text-sm font-medium text-indigo-200">Powered by Gemini 3.1 Pro Engine</span>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-[1.1] max-w-5xl"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          >
             Master English with a <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400">Native AI Tutor.</span>
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-slate-200 max-w-2xl mb-10 leading-relaxed font-medium drop-shadow-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }}
          >
            Speak naturally and receive real-time grammatical corrections. Lexi is your personal, judgment-free AI companion designed for infinite conversation practice.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md relative group"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-xl blur opacity-30 group-hover:opacity-100 transition duration-500"></div>
            <Button size="lg" className="relative h-14 px-8 text-lg bg-indigo-600 hover:bg-indigo-700 w-full sm:w-auto rounded-xl border border-indigo-500/50" onClick={() => signIn('google', { callbackUrl: '/dashboard' })}>
              Start Practicing Free
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </section>

        {/* === Social Proof / Logo Cloud === */}
        <section className="py-10 border-y border-white/5 bg-slate-900/30 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm font-semibold text-slate-300 mb-6 uppercase tracking-widest">Built with bleeding-edge internet technology</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2 font-bold text-xl"><Brain /> Gemini AI</div>
              <div className="flex items-center gap-2 font-bold text-xl"><Globe /> Next.js 16</div>
              <div className="flex items-center gap-2 font-bold text-xl"><ShieldCheck /> Auth.js</div>
            </div>
          </div>
        </section>

        {/* === How It Works === */}
        <section id="how-it-works" className="py-24 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">How LexiPulse Works</h2>
            <p className="text-xl text-slate-200 max-w-2xl mx-auto">Three simple steps to fluency without the classroom anxiety.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: '01', title: 'Sign In & Select Topic', desc: 'Securely authenticate in seconds using your Google account. Choose a topic or just say "Hello" to kick things off.' },
              { num: '02', title: 'Start Speaking', desc: 'Hit the microphone icon. Lexi utilizes advanced web speech recognition to transcribe your voice perfectly in real-time.' },
              { num: '03', title: 'Get Corrected Privately', desc: 'If you make a grammar mistake, the AI seamlessly replies to your conversation while discreetly noting how you could have said it better.' }
            ].map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} className="relative bg-slate-900/50 p-8 rounded-3xl border border-white/10 shadow-lg">
                <div className="text-6xl font-black text-white/10 mb-6">{step.num}</div>
                <h3 className="text-2xl font-bold mb-3 text-white">{step.title}</h3>
                <p className="text-slate-300 leading-relaxed font-medium">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* === Features Section === */}
        <section id="features" className="py-24 bg-slate-900/20 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Everything you need to improve</h2>
              <p className="text-xl text-slate-200 max-w-2xl mx-auto">Designed meticulously for language learners.</p>
            </div>

            <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid md:grid-cols-3 gap-6">
              <motion.div variants={itemVariants} className="md:col-span-2">
                <Card className="bg-slate-900/40 border-slate-800/60 backdrop-blur-xl hover:border-indigo-500/50 transition-colors h-full overflow-hidden relative group p-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardContent className="p-6 relative z-10 flex flex-col justify-end h-full min-h-[300px]">
                    <Mic className="h-10 w-10 text-indigo-400 mb-4" />
                    <h3 className="text-2xl font-bold mb-2 text-white">Live Voice Chat</h3>
                    <p className="text-slate-200 font-medium text-lg">Ditch the keyboard. Speak naturally using our robust speech interface built natively into your browser. Practice pronunciation instantly.</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="bg-slate-900/40 border-slate-800/60 backdrop-blur-xl hover:border-emerald-500/50 transition-colors h-full overflow-hidden relative group p-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardContent className="p-6 relative z-10 flex flex-col justify-end h-full">
                    <Brain className="h-10 w-10 text-emerald-400 mb-4" />
                    <h3 className="text-2xl font-bold mb-2 text-white">Grammar Auto-Fix</h3>
                    <p className="text-slate-200 font-medium text-lg">Mistakes are highlighted cleanly below your messages.</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="bg-slate-900/40 border-slate-800/60 backdrop-blur-xl hover:border-violet-500/50 transition-colors h-full overflow-hidden relative group p-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardContent className="p-6 relative z-10 flex flex-col justify-end h-full">
                    <MessageSquare className="h-10 w-10 text-violet-400 mb-4 border border-violet-500/20 p-2 rounded-lg" />
                    <h3 className="text-2xl font-bold mb-2 text-white">Infinite History</h3>
                    <p className="text-slate-200 font-medium text-lg">All conversations are saved to a resilient cloud database.</p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants} className="md:col-span-2">
                <Card className="bg-slate-900/40 border-slate-800/60 backdrop-blur-xl hover:border-blue-500/50 transition-colors h-full overflow-hidden relative group p-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardContent className="p-6 relative z-10 flex flex-col justify-end h-full min-h-[300px]">
                    <FileText className="h-10 w-10 text-blue-400 mb-4" />
                    <h3 className="text-2xl font-bold mb-2 text-white">Smart Knowledge Vault (Notes)</h3>
                    <p className="text-slate-200 font-medium text-lg">While chatting, generate permanent notes directly alongside the conversation. Review your personal cheat sheet at any time.</p>
                  </CardContent>
                </Card>
              </motion.div>

            </motion.div>
          </div>
        </section>

        {/* === FAQ === */}
        <section id="faq" className="py-24 bg-slate-900/20 border-y border-white/5">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white">Frequently Asked Questions</h2>
            </div>
            <div className="w-full bg-slate-900/50 backdrop-blur border border-white/10 rounded-2xl p-6 shadow-xl">
              <Accordion className="w-full">
                <AccordionItem value="item-1" className="border-b-white/10">
                  <AccordionTrigger className="text-lg text-left text-slate-100 font-semibold hover:text-white">Is LexiPulse really free?</AccordionTrigger>
                  <AccordionContent className="text-slate-300 text-base leading-relaxed font-medium">
                    Yes! LexiPulse is built using free-tier native APIs and Google's Gemini AI, allowing us to keep operational costs completely down and give you free conversational practice.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-b-white/10">
                  <AccordionTrigger className="text-lg text-left text-slate-100 font-semibold hover:text-white">Does the voice AI sound robotic?</AccordionTrigger>
                  <AccordionContent className="text-slate-300 text-base leading-relaxed font-medium">
                    We use your browser's native bleeding-edge Speech Synthesis APIs. Depending on your browser (Chrome/Edge/Safari), the voice is heavily sophisticated and sounds incredibly human-like.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-white/10">
                  <AccordionTrigger className="text-lg text-left text-slate-100 font-semibold hover:text-white">How long can conversations be?</AccordionTrigger>
                  <AccordionContent className="text-slate-300 text-base leading-relaxed font-medium">
                    LexiPulse uses a sliding window technique. We dynamically parse the context so you can talk to the AI indefinitely without exhausting token limits. We store the entire history in the database so you never lose it.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* === Footer CTA === */}
        <section className="py-32 px-6 text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-8">Ready to speak flawlessly?</h2>
            <Button size="lg" className="h-16 px-10 text-xl rounded-full bg-white text-black hover:bg-slate-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)]" onClick={() => signIn('google', { callbackUrl: '/dashboard' })}>
              Start Practicing Now
            </Button>
        </section>

        <footer className="border-t border-white/10 py-12 text-center text-slate-400 font-medium flex flex-col items-center bg-[#020617]">
          <div className="relative w-8 h-8 mb-4 opacity-50 grayscale">
            <Image src="/logo.png" alt="LexiPulse Logo" fill className="object-cover" />
          </div>
          <p>© {new Date().getFullYear()} LexiPulse. Master English through conversational AI.</p>
        </footer>
      </div>
    </div>
  );
}
