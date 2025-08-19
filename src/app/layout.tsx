import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { InvoiceProvider } from '../contexts/InvoiceContext';
import { ContractProvider } from '../contexts/ContractContext';
import { LanguageProvider } from '../contexts/LanguageContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Oursky 財務管理系統',
  description: '合約與付款期限管理、發票開立與狀態監控、財務洞察分析',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body className={inter.className}>
        <LanguageProvider>
          <ContractProvider>
            <InvoiceProvider>
              {children}
            </InvoiceProvider>
          </ContractProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
