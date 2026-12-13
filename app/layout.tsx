import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
export const metadata: Metadata = { title: 'Gestión Pública Perú | Conocimiento que transforma', description: 'Portal independiente de conocimiento especializado, normativa y herramientas para la gestión pública peruana.', metadataBase: new URL('https://gestion-publica-peru.vercel.app') };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="es"><body><Header/>{children}<Footer/></body></html>; }
