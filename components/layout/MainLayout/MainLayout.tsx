"use client";

import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { MainLayoutContainer, MainLayoutContent } from "./MainLayout.styles";

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <MainLayoutContainer>
      <Header />
      <MainLayoutContent>{children}</MainLayoutContent>
      <Footer />
    </MainLayoutContainer>
  );
}
