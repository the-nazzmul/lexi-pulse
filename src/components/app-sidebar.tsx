'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { PlusCircle, MessageSquare, LogOut, Settings } from 'lucide-react';
import { signOut } from 'next-auth/react';
import Image from 'next/image';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from './ui/button';

export function AppSidebar({
  user,
  conversations,
}: {
  user: any;
  conversations: any[];
}) {
  const router = useRouter();

  const handleNewChat = () => {
    // Generate new UUID or hit API to create conversation
    // For now, let's assume we route to /dashboard and let it handle a new chat state
    router.push('/dashboard/c/new');
  };

  return (
    <Sidebar variant="inset" className="bg-[#0f172a] border-r border-[#1e293b]">
      <SidebarHeader className="border-b border-[#1e293b] p-4">
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 overflow-hidden rounded-lg">
            <Image src="/logo.png" alt="LexiPulse" fill className="object-cover" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-emerald-400 pt-1">LexiPulse</span>
        </div>
        <div className="mt-4">
          <Button onClick={handleNewChat} className="w-full justify-start gap-2 bg-indigo-600 hover:bg-indigo-700">
            <PlusCircle className="h-4 w-4" />
            New Practice
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-slate-500 uppercase">Recent Chats</SidebarGroupLabel>
          <SidebarGroupContent>
            {conversations.length === 0 ? (
              <div className="px-4 py-3 text-sm text-slate-500">No past conversations.</div>
            ) : (
              <SidebarMenu>
                {conversations.map((conv) => (
                  <SidebarMenuItem key={conv.id}>
                    <SidebarMenuButton
                      onClick={() => router.push(`/dashboard/c/${conv.id}`)}
                      className="text-slate-300 hover:text-white hover:bg-[#1e293b] truncate"
                    >
                      <MessageSquare className="mr-2 h-4 w-4" />
                      {conv.title}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            )}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-[#1e293b] p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="h-12 hover:bg-[#1e293b]">
                  <Avatar className="h-8 w-8 rounded-full border border-indigo-500/30">
                    <AvatarImage src={user.image!} />
                    <AvatarFallback className="bg-indigo-600 border border-indigo-400">{user.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col flex-1 text-left px-1">
                    <span className="text-sm font-medium">{user.name}</span>
                    <span className="text-xs text-slate-500 truncate max-w-[140px]">{user.email}</span>
                  </div>
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                className="w-56 bg-[#0f172a] border-[#1e293b] text-slate-200"
              >
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-[#1e293b]" />
                <DropdownMenuItem className="hover:bg-[#1e293b] cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-red-500/20 text-red-400 cursor-pointer" onClick={() => signOut({ callbackUrl: '/' })}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
