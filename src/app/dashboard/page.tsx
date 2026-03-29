'use client';

import { motion } from 'framer-motion';
import { Mic, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useRouter } from 'next/navigation';

export default function DashboardHome() {
  const router = useRouter();

  return (
    <div className="flex flex-col h-full w-full bg-[#020617] text-white">
      <div className="h-14 flex items-center px-4 shrink-0">
        <SidebarTrigger className="-ml-2 text-slate-400 hover:text-white" />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full flex flex-col items-center text-center gap-6"
      >
        <div className="w-24 h-24 rounded-full bg-indigo-600/10 flex items-center justify-center border border-indigo-500/20 shadow-[0_0_40px_rgba(79,70,229,0.15)] relative">
          <div className="absolute inset-0 rounded-full animate-ping bg-indigo-500/20" style={{ animationDuration: '3s' }} />
          <Mic className="w-10 h-10 text-indigo-400 relative z-10" />
        </div>
        
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-emerald-400 mb-2">Ready to Practice?</h1>
          <p className="text-slate-400">Start speaking or typing to launch a new conversational journey with Lexi.</p>
        </div>

        <Button 
          size="lg" 
          onClick={() => router.push('/dashboard/c/new')}
          className="bg-white text-black hover:bg-slate-200 shadow-lg shadow-white/10 group mt-4 h-14 px-8"
        >
          Start New Conversation
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </motion.div>
      </div>
    </div>
  );
}
