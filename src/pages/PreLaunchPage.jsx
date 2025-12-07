import React from "react";
import logo from "../assets/logo.png";
import Footer from "../components/Footer";

export default function PreLaunchPage() {
  return (
    <div
      className="relative flex min-h-dvh w-full flex-col items-center justify-between overflow-x-hidden p-4 font-[Work Sans]"
      style={{
        backgroundColor: "#F9F6F2",
        color: "#3A3A3A",
      }}
    >
      {/* Soft Color Overlay Background */}
      <div
        className="absolute top-0 left-0 w-full h-full opacity-[0.08] z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, #d7c8b4 0%, transparent 60%), radial-gradient(circle at 80% 80%, #cbbba5 0%, transparent 60%)",
        }}
      ></div>

      {/* Header */}
      <header className="relative z-10 w-full max-w-5xl mx-auto py-8 px-4 text-center h-20"></header>

      {/* Main Content */}
      <div className="relative z-10 flex h-full grow flex-col items-center justify-center">
        <div className="flex flex-col max-w-[720px] w-full items-center">

          {/* Logo */}
          <div className="w-full max-w-xs px-4 pb-8">
            <img src={logo} alt="ODIAAHARA Logo" className="w-full h-auto" />
          </div>

          {/* Heading */}
          <h1 className="text-[32px] font-bold px-4 text-center pb-3 pt-6 sm:text-4xl md:text-5xl">
            Something Fresh is on its Way
          </h1>

          <p className="text-base pb-3 pt-1 px-4 text-center text-gray-600">
            Our website is under construction. Freshness is loading…
          </p>

          {/* Loader */}
          <div className="w-full max-w-xs flex flex-col gap-2 p-4">
            <div className="flex justify-between items-center mb-1">
              <p className="text-sm text-gray-500">Loading Freshness...</p>
              <p className="text-sm text-gray-600">75%</p>
            </div>

            <div
              className="w-full h-1.5 rounded-full"
              style={{ backgroundColor: "#E4D5C2" }}
            >
              <div
                className="h-1.5 rounded-full animate-[loader-anim_2s_cubic-bezier(0.65,0,0.35,1)_forwards]"
                style={{
                  backgroundColor: "#8C6E4D",
                  width: "75%",
                }}
              ></div>
            </div>
          </div>

          {/* Description */}
          <p className="text-base pt-4 px-4 text-center max-w-xl text-gray-600">
            ODIAAHARA brings you premium grocery, pulses, grains, sattu, millets,
            and authentic spices—freshly sourced and processed.
          </p>

        </div>
      </div>

<Footer />

      {/* Loader Animation */}
      <style>{`
        @keyframes loader-anim {
          from { width: 0%; }
          to { width: 75%; }
        }
      `}</style>
    </div>
  );
}
