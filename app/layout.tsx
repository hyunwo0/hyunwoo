import type { Metadata } from 'next'
import { Noto_Sans_KR } from 'next/font/google'
import './globals.css'

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-noto-sans-kr',
})

export const metadata: Metadata = {
  title: '현우 - 개인 포트폴리오',
  description: '열정적인 개발자 현우의 개인 포트폴리오입니다.',
  keywords: ['포트폴리오', '개발자', '현우', 'Next.js', 'React'],
  authors: [{ name: '현우' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className={notoSansKr.variable}>
      <body className={notoSansKr.className}>
        {children}
      </body>
    </html>
  )
}
