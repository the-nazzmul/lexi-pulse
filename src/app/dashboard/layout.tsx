import { redirect } from 'next/navigation';
import { auth } from '../../../auth';
import { db } from '@/db';
import { conversations, users } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';
import { AppSidebar } from '@/components/app-sidebar';
import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/');
  }

  // Fetch user conversations
  const userConversations = await db
    .select()
    .from(conversations)
    .where(eq(conversations.userId, session.user.id))
    .orderBy(desc(conversations.createdAt));

  return (
    <SidebarProvider>
      <AppSidebar user={session.user} conversations={userConversations} />
      <SidebarInset className="bg-[#020617] h-[100dvh]">
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
