"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import DecryptedText from "@/components/DecryptedText";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { research } from "@/context/research";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

// Lazy load heavy components
const MagnetLines = dynamic(() => import("@/components/MagnetLines"), {
  ssr: false,
});
const ColorBends = dynamic(() => import("@/components/ColorBends"), {
  ssr: false,
});
const Ribbons = dynamic(() => import("@/components/Ribbons"), { ssr: false });
const GooeyNav = dynamic(() => import("@/components/GooeyNav"), { ssr: false });
const Timeline = dynamic(
  () =>
    import("@/components/ui/Timeline").then((mod) => ({
      default: mod.Timeline,
    })),
  { ssr: false }
);
const HoverEffect = dynamic(
  () =>
    import("@/components/ui/card-hover-effect").then((mod) => ({
      default: mod.HoverEffect,
    })),
  { ssr: false }
);

export default function Home() {
  const { personalInfo } = usePortfolio();
  const [isMounted, setIsMounted] = useState(false);
  const [activePatentTab, setActivePatentTab] = useState(0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleDownload = () => {
    console.log("Download button clicked!");
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const aboutData = [
    {
      title: "2022 - 2026",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-base md:text-lg font-normal mb-8">
            <strong className="text-xl md:text-2xl font-bold block mb-2">
              Ph.D. in Chemistry
            </strong>
            Sardar Patel University, Vallabh Vidyanagar, Gujarat
          </p>
          <div className="mb-8">
            <p className="text-neutral-700 dark:text-neutral-300 text-base md:text-lg mb-2">
              <strong>Research Focus:</strong> Development of fluorescent
              sensors and molecular logic gates
            </p>
            <ul className="list-disc list-inside text-neutral-700 dark:text-neutral-300 text-base md:text-lg space-y-1">
              <li>Designed novel chemosensors for metal ion detection</li>
              <li>Developed portable sensing devices for field applications</li>
              <li>Published research in high-impact international journals</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: "2021 - 2022",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-amber-300 text-base md:text-lg font-normal mb-8">
            <strong className="text-xl md:text-2xl font-bold block mb-2">
              Assistant Professor
            </strong>
            Department of Chemistry, Government Science College, Gandhinagar
          </p>
          <div className="mb-8">
            <p className="text-neutral-700 dark:text-neutral-300 text-base md:text-lg mb-2">
              Teaching undergraduate and postgraduate courses in:
            </p>
            <ul className="list-disc list-inside text-neutral-700 dark:text-neutral-300 text-base md:text-lg space-y-1">
              <li>Organic Chemistry</li>
              <li>Supramolecular Chemistry</li>
              <li>Advanced Synthesis Techniques</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: "2018 - 2020",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-base md:text-lg font-normal mb-4">
            <strong className="text-xl md:text-2xl font-bold block mb-2">
              M.Sc. in Chemistry
            </strong>
            Sardar Patel University, Vallabh Vidyanagar, Gujarat
          </p>
          <p className="text-neutral-700 dark:text-neutral-300 text-base md:text-lg">
            Specialized in Organic Chemistry with focus on synthesis and
            characterization techniques
          </p>
        </div>
      ),
    },
    {
      title: "2015 - 2018",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-base md:text-lg font-normal mb-4">
            <strong className="text-xl md:text-2xl font-bold block mb-2">
              B.Sc. in Chemistry
            </strong>
            Gujarat University
          </p>
          <p className="text-neutral-700 dark:text-neutral-300 text-base md:text-lg">
            Foundation in Chemistry, Physics, and Mathematics
          </p>
        </div>
      ),
    },
  ];

  return (
    <div suppressHydrationWarning>
      {/* Home Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden bg-neutral-950"
      >
        {/* ColorBends Background */}
        {isMounted && (
          <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
            <ColorBends
              rotation={40}
              speed={0.6}
              colors={["#1a1a2e", "#16213e", "#0f3460", "#533483", "#e94560"]}
              transparent={true}
              autoRotate={1}
              scale={0.5}
              frequency={1.5}
              warpStrength={1.2}
              mouseInfluence={0.8}
              parallax={0.3}
              noise={0.05}
              className="w-full h-full"
            />
          </div>
        )}

        {/* Content */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="flex flex-col items-start justify-center text-left w-full relative z-20">
              {/* Name with DecryptedText */}
              <div className="mb-6 sm:mb-8 w-full">
                <DecryptedText
                  text="Dr. Ronak Patel"
                  speed={70}
                  maxIterations={10}
                  sequential={true}
                  revealDirection="start"
                  animateOn="view"
                  className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white drop-shadow-2xl leading-tight"
                />
              </div>

              {/* Summary */}
              <p className="text-xl sm:text-base md:text-lg lg:text-xl text-gray-100 mb-8 sm:mb-10 leading-relaxed drop-shadow-md max-w-full lg:max-w-2xl">
                Ph.D. Scholar & Inventor Bridging the gap between molecular
                science and digital logic. Specializing in the development of
                fluorescent logic-gate sensors , Arduino-integrated portable
                devices , and smart liquid crystal materials.
              </p>

              {/* Download Button */}
              {isMounted && (
                <div
                  className="relative z-50"
                  style={{ pointerEvents: "auto" }}
                >
                  <HoverBorderGradient
                    as="button"
                    onClick={handleDownload}
                    containerClassName="rounded-full"
                    className="bg-black dark:bg-black text-white dark:text-white flex items-center space-x-2 px-6 py-3"
                    style={{ pointerEvents: "auto" }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                      />
                    </svg>
                    <span className="font-semibold">Download Resume</span>
                  </HoverBorderGradient>
                </div>
              )}
            </div>

            {/* Right Side - MagnetLines */}
            {isMounted && (
              <div className="hidden lg:flex items-center justify-center">
                <MagnetLines
                  rows={9}
                  columns={9}
                  containerSize="min(70vmin, 500px)"
                  lineColor="rgba(255, 255, 255, 0.4)"
                  lineWidth="2px"
                  lineHeight="40px"
                  baseAngle={-10}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="overflow-clip min-h-screen bg-white mb-0 dark:bg-neutral-950"
      >
        <Timeline data={aboutData} />
      </section>

      {/* Articles Section */}
      <section
        id="articles"
        className="min-h-screen flex items-center justify-center relative overflow-hidden bg-neutral-950 px-4 py-20"
      >
        {/* Ribbons Background */}
        {isMounted && (
          <div className="absolute inset-0 w-full h-full z-0">
            <Ribbons
              colors={["#BA5719"]}
              baseSpring={0.03}
              baseFriction={0.9}
              baseThickness={30}
              maxAge={500}
              pointCount={50}
              speedMultiplier={0.6}
              enableFade={true}
              backgroundColor={[0.05, 0.05, 0.05, 1]}
            />
          </div>
        )}

        {/* Content */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 relative z-10 pointer-events-none">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Articles
          </h1>
          <p className="text-base sm:text-lg text-gray-300 mb-12 text-center max-w-3xl mx-auto">
            Exploring innovative solutions in supramolecular chemistry,
            fluorescent sensors, and smart materials
          </p>
          <HoverEffect items={research} className="pointer-events-auto" />
        </div>
      </section>

      {/* Patent Section */}
      <section
        id="patents"
        className="min-h-screen relative overflow-hidden bg-black px-4 py-12 sm:py-16 lg:py-20"
      >
        {/* Content */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10">
          {/* GooeyNav Tabs */}
          {isMounted && (
            <div className="flex justify-center mb-7 sm:mb-12 pointer-events-auto">
              <GooeyNav
                items={[
                  { label: "Patent 1", href: "#patent1" },
                  { label: "Patent 2", href: "#patent2" },
                ]}
                initialActiveIndex={activePatentTab}
                onTabChange={(index) => setActivePatentTab(index)}
                animationTime={600}
                particleCount={15}
                particleDistances={[90, 10]}
                particleR={100}
                timeVariance={300}
                colors={[1, 2, 3, 1, 2, 3, 1, 4]}
              />
            </div>
          )}

          {/* Patent Content */}
          {isMounted && (
            <div className="pointer-events-auto">
              {activePatentTab === 0 && (
                <div className="w-full px-4 animate-fadeIn">
                  <div className="max-w-4xl mx-auto">
                    {/* Patent Details */}
                    <div className="bg-neutral-900/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-neutral-800">
                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                        Patent 1 Title
                      </h3>

                      <div className="space-y-6 text-gray-300">
                        <div>
                          <h4 className="text-lg sm:text-xl font-semibold text-white mb-3">
                            Application Number
                          </h4>
                          <p className="text-base sm:text-lg">
                            Patent application number and date will be added
                            here.
                          </p>
                        </div>

                        <div>
                          <h4 className="text-lg sm:text-xl font-semibold text-white mb-3">
                            Abstract
                          </h4>
                          <p className="text-base sm:text-lg leading-relaxed">
                            Detailed abstract of Patent 1 will be added here.
                            This section should describe the invention, its
                            purpose, and key innovations.
                          </p>
                        </div>

                        <div>
                          <h4 className="text-lg sm:text-xl font-semibold text-white mb-3">
                            Key Features
                          </h4>
                          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg">
                            <li>Feature 1 description</li>
                            <li>Feature 2 description</li>
                            <li>Feature 3 description</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePatentTab === 1 && (
                <div className="w-full px-4 animate-fadeIn">
                  <div className="max-w-4xl mx-auto">
                    {/* Patent Details */}
                    <div className="bg-neutral-900/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-neutral-800">
                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                        Patent 2 Title
                      </h3>

                      <div className="space-y-6 text-gray-300">
                        <div>
                          <h4 className="text-lg sm:text-xl font-semibold text-white mb-3">
                            Application Number
                          </h4>
                          <p className="text-base sm:text-lg">
                            Patent application number and date will be added
                            here.
                          </p>
                        </div>

                        <div>
                          <h4 className="text-lg sm:text-xl font-semibold text-white mb-3">
                            Abstract
                          </h4>
                          <p className="text-base sm:text-lg leading-relaxed">
                            Detailed abstract of Patent 2 will be added here.
                            This section should describe the invention, its
                            purpose, and key innovations.
                          </p>
                        </div>

                        <div>
                          <h4 className="text-lg sm:text-xl font-semibold text-white mb-3">
                            Key Features
                          </h4>
                          <ul className="list-disc list-inside space-y-2 text-base sm:text-lg">
                            <li>Feature 1 description</li>
                            <li>Feature 2 description</li>
                            <li>Feature 3 description</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Conferences Section */}
      <section
        id="conferences"
        className="min-h-screen flex items-center justify-center bg-blue-50 px-4"
      >
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            Conferences
          </h2>
          <p className="text-base sm:text-lg text-gray-600 text-center">
            Conferences section content will be added here.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center bg-gray-900 px-4"
      >
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 text-center">
            Contact
          </h2>
          <p className="text-base sm:text-lg text-gray-300 text-center">
            Contact section content will be added here.
          </p>
        </div>
      </section>
    </div>
  );
}
