import './globals.css'

export const metadata = {
  title: 'TV Brasil',
  description: 'Assista canais, filmes e séries grátis.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  )
}