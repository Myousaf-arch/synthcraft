import './globals.css';
import AppShell from '@/components/AppShell';

export const metadata = {
  title: 'SynthCraft',
  description: 'SynthCraft Studio & Engineering',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#07070a] text-[#f5f5f7] antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}