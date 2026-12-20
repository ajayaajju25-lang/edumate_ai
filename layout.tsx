
'use client';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import AppWrapper from './AppWrapper';
import { usePathname } from 'next/navigation';
import { UserProvider } from '@/hooks/use-user.tsx';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/firebase';
import FirebaseClientProvider from '@/firebase/client-provider';

const nonAppRoutes = ['/', '/login', '/signup', '/onboarding'];

function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAppPage = !nonAppRoutes.includes(pathname);
  const { toast } = useToast();
  const auth = useAuth();
  
  // This is a separate component to be able to use the useAuth hook
  const logout = async () => {
    if (auth) {
      await signOut(auth);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
      toast({
        title: 'Enable Reminders?',
        description: 'Allow notifications to get reminders for your tasks.',
        action: <Button onClick={() => Notification.requestPermission()}>Allow</Button>,
      });
    }
  }, [toast]);
  
  return (
    <UserProvider>
      {isAppPage ? <AppWrapper logout={logout}>{children}</AppWrapper> : children}
      <Toaster />
    </UserProvider>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <title>EduMateAI - Your AI-Powered Student Companion</title>
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20' stroke='%234F46E5'/%3E%3Cpath d='M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' stroke='%234F46E5'/%3E%3Cpolyline points='8,14 12,10 14,12 18,8' stroke='%2310B981'/%3E%3Cpolyline points='15,8 18,8 18,11' stroke='%2310B981'/%3E%3C/svg%3E" />
      </head>
      <body className={cn('font-body antialiased min-h-screen bg-background')}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <FirebaseClientProvider>
            <AppLayout>{children}</AppLayout>
          </FirebaseClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
