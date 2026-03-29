'use client';

import * as React from "react"
import { useRouter } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PlusCircle, MessageSquare, LogOut, ChevronsUpDown } from 'lucide-react';
import Image from 'next/image';
import { signOut } from 'next-auth/react';

export function AppSidebar({
  user,
  conversations,
  ...props
}: {
  user: any;
  conversations: any[];
} & React.ComponentProps<typeof Sidebar>) {
  const router = useRouter();

  const handleNewChat = () => {
    router.push('/dashboard/c/new');
  };

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <div className="relative w-8 h-8 rounded-md overflow-hidden shrink-0">
            <Image src="/logo.png" alt="LexiPulse" fill className="object-cover" />
          </div>
          <span className="text-lg font-bold truncate">
            LexiPulse
          </span>
        </div>
        <div className="px-2 pb-2">
          <Button 
            onClick={handleNewChat} 
            className="w-full justify-start gap-2"
            variant="default"
          >
            <PlusCircle className="h-4 w-4" />
            New Practice
          </Button>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Recent Practices</SidebarGroupLabel>
          <SidebarGroupContent>
            {conversations.length > 0 ? (
              <SidebarMenu>
                {conversations.map((conv) => (
                  <SidebarMenuItem key={conv.id}>
                    <SidebarMenuButton 
                      onClick={() => router.push(`/dashboard/c/${conv.id}`)}
                    >
                      <MessageSquare className="mr-2 h-4 w-4" />
                      <span>{conv.title || "Conversation"}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            ) : (
              <div className="text-sm text-muted-foreground px-2 py-4">
                No past practices found.
              </div>
            )}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger className="w-full outline-none border-none">
                <SidebarMenuButton render={<div />} size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground w-full cursor-pointer">
                  {user?.image && (
                    <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-md">
                      <Image src={user.image} alt={user.name || "User"} fill className="object-cover" />
                    </div>
                  )}
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">{user?.name}</span>
                    <span className="truncate text-xs text-muted-foreground">{user?.email}</span>
                  </div>
                  <ChevronsUpDown className="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                side="right"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuItem onClick={() => signOut({ callbackUrl: '/' })}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
