import './globals.css'

export const metadata = {
  title: 'Humz | Bandeja unificada con IA para conversaciones de negocio',
  description: 'Humz centraliza conversaciones de negocio en WhatsApp, Instagram, Messenger, Gmail y SMS con IA, reglas claras y enfoque en atención profesional.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=switzer@200,300,400,500,600,700,800,900&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  )
}
