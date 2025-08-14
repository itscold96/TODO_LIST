import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Providers from './components/@shared/providers/Providers';

export const metadata: Metadata = {
  title: '김민찬_ToDoPage',
  description: '[글로벌널리지] 프론트엔드 개발자 실무 과제',
};

const pretendardFont = localFont({ src: '../fonts/PretendardVariable.woff2' });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={pretendardFont.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
