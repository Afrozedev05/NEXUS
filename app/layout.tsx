import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'NEXUS | Institutional Governance', description: 'Connected Departments. Controlled Communication. Verifiable Accountability.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
