"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/context/PortfolioContext";
import StaggeredMenu from "@/components/StaggeredMenu";
import { useEffect, useRef } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  const menuRef = useRef(null);

  useEffect(() => {
    document.title = "Dr. Ronak Patel";
  }, []);

  const menuItems = [
    { label: "Home", link: "#home", ariaLabel: "Go to Home section" },
    { label: "About", link: "#about", ariaLabel: "Go to About section" },
    {
      label: "Articels",
      link: "#articles",
      ariaLabel: "Go to Articles section",
    },
    {
      label: "Patents",
      link: "#patents",
      ariaLabel: "Go to Patents section",
    },
    {
      label: "Conferences",
      link: "#conferences",
      ariaLabel: "Go to Conferences section",
    },
    { label: "Contact", link: "#contact", ariaLabel: "Go to Contact section" },
  ];

  const socialItems = [
    { label: "LinkedIn", link: "https://linkedin.com" },
    { label: "Google Scholar", link: "https://scholar.google.com" },
    { label: "ResearchGate", link: "https://researchgate.net" },
    { label: "GitHub", link: "https://github.com" },
  ];

  const handleMenuClick = (e) => {
    const target = e.target.closest("a");
    if (!target) return;

    const href = target.getAttribute("href");
    if (href?.startsWith("#")) {
      e.preventDefault();
      const sectionId = href.substring(1);
      const element = document.getElementById(sectionId);
      if (element) {
        // Close the menu by simulating a click outside the menu panel
        const menuPanel = document.querySelector(".staggered-menu-panel");
        const toggleBtn = document.querySelector(".sm-toggle");

        if (menuPanel && toggleBtn) {
          // Create a synthetic mousedown event on the main element (outside menu)
          const clickEvent = new MouseEvent("mousedown", {
            view: window,
            bubbles: true,
            cancelable: true,
          });

          // Dispatch on the main element to trigger the closeOnClickAway handler
          const mainElement = document.querySelector("main");
          if (mainElement) {
            mainElement.dispatchEvent(clickEvent);
          }
        }

        // Scroll to section with a delay to allow menu to close
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 350);
      }
    }
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta
          name="description"
          content="Professional academic portfolio showcasing research, publications, and teaching"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <PortfolioProvider>
          <div onClick={handleMenuClick}>
            <StaggeredMenu
              ref={menuRef}
              position="right"
              colors={["#0040FF", "#F8FBFF"]}
              items={menuItems}
              socialItems={socialItems}
              displaySocials={true}
              displayItemNumbering={true}
              logoUrl=""
              menuButtonColor="#ffffff"
              openMenuButtonColor="#ffffff"
              changeMenuColorOnOpen={false}
              isFixed={true}
              accentColor="#3b82f6"
              closeOnClickAway={true}
            />
          </div>
          <main>{children}</main>
        </PortfolioProvider>
      </body>
    </html>
  );
}
