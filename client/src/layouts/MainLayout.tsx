import React, { useEffect, useState } from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Search from "../components/Modal/Search";
import Dialog from "../components/Modal/Dialog";

// Define the props for MainLayout
interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="main-layout">
      <Dialog />
      <Search />
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default MainLayout;