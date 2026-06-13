import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import WhatsAppChat from '@/components/WhatsAppChat';
export const metadata = {
  title: 'Waseque Arafat  ',
  description: 'Waseque Arafat',
  icons: {
    icon: '/favicon.ico'
  }
};
export default function RootLayout({
  children
}) {
  return <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <Analytics />
        <WhatsAppChat />
      </body>
    </html>;
}
