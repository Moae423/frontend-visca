import Navbar from "@/components/Dashboard/Navbar";
import React from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html suppressHydrationWarning>
      <body className={` antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
};

export default DashboardLayout;
