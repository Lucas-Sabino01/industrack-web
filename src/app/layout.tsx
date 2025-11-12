import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

import { AppSidebar } from '@/components/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'IndusTrack',
  description: 'Gestão de Manutenção Industrial',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider>
            <div className="flex min-h-screen w-full bg-background text-foreground">
              <AppSidebar />
              <div className="flex-1">
                {children}
              </div>
              <Toaster richColors position="top-right" />
            </div>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}