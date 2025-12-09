"use client";
import { useState } from "react";
import {
  Eye,
  MessageSquare,
  Database,
  Cpu,
  ChevronRight,
  View,
} from "lucide-react";

export default function AIExpertiseSimple() {
  const [activeTab, setActiveTab] = useState("cv");

  const expertiseAreas = [
    {
      id: "cv",
      name: "Computer Vision",
      icon: <Eye className="w-5 h-5" />,
      color: "#3B82F6",
    },
    {
      id: "nlp",
      name: "NLP",
      icon: <MessageSquare className="w-5 h-5" />,
      color: "#10B981",
    },
    {
      id: "ds",
      name: "Data Science",
      icon: <Database className="w-5 h-5" />,
      color: "#8B5CF6",
    },
    {
      id: "genai",
      name: "Gen AI",
      icon: <Cpu className="w-5 h-5" />,
      color: "#F59E0B",
    },
    {
      id: "studio",
      name: "AI Studio",
      icon: <View className="w-5 h-5" />,
      color: "#F0059E",
    },
  ];

  const activeDescription =
    "VisionX, being a leader among AI technology companies, builds computer vision models that use fixed or on-device camera images and video feeds to understand the context of the scenery, detect objects and text, and capture detailed attributes. This creates a Google Analytics look-alike of the physical world for intelligent and actionable insights.";

  return (
    <section className="pt-6 pb-10 bg-[#0F1623] border-y border-white/5 md:pt-15 md:pb-8 relative overflow-hidden h-min-screen md:h-screen">
      {/* Background Effects */}
      {/* <div className="absolute inset-0 bg-grid pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#2DD4BF] opacity-[0.05] rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3"></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#3B82F6] opacity-[0.08] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div> */}

      {/* <!-- Effect 1: Orbital Circles --> */}
      {/* <div className="absolute inset-0 overflow-hidden pointer-events-none">
  <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#3B82F6] opacity-[0.03] rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2"></div>
  <div className="absolute bottom-1/3 right-1/3 w-[350px] h-[350px] bg-[#2DD4BF] opacity-[0.04] rounded-full blur-[90px] translate-x-1/3 translate-y-1/4"></div>
  <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] border border-[#3B82F6] opacity-[0.08] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
</div> */}
      {/* 
<!-- Effect 2: Corner Glows -->
<div className="absolute inset-0 overflow-hidden pointer-events-none">
  <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-[#3B82F6] opacity-[0.06] rounded-full blur-[120px] -translate-x-1/4 -translate-y-1/4"></div>
  <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[#2DD4BF] opacity-[0.06] rounded-full blur-[120px] translate-x-1/4 translate-y-1/4"></div>
  <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#3B82F6] opacity-[0.04] rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3"></div>
  <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#2DD4BF] opacity-[0.04] rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3"></div>
</div> */}
      {/* <!-- Effect 3: Floating Rings -->
<div className="absolute inset-0 overflow-hidden pointer-events-none">
  <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] border-[3px] border-[#3B82F6] opacity-[0.1] rounded-full blur-[1px] -translate-x-1/3 -translate-y-1/3 animate-spin-slow"></div>
  <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] border-[2px] border-[#2DD4BF] opacity-[0.15] rounded-full blur-[1px] translate-x-1/4 translate-y-1/4 animate-spin-slow-reverse"></div>
  <div className="absolute top-1/2 left-1/2 w-[350px] h-[350px] border border-[#3B82F6] opacity-[0.08] rounded-full -translate-x-1/2 -translate-y-1/2 animate-spin-slow"></div>
</div> */}

      {/* <!-- Effect 5: Pulsing Spheres -->
      <div className="absolute inset-0 overflow-hidden pointer-events-none h-min-screen">
        <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-[#3B82F6] opacity-[0.05] rounded-full blur-[100px] -translate-x-1/3 -translate-y-1/2 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-[#2DD4BF] opacity-[0.06] rounded-full blur-[90px] translate-x-1/4 -translate-y-1/3 animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-[450px] h-[450px] bg-[#3B82F6] opacity-[0.04] rounded-full blur-[110px] -translate-x-1/2 translate-y-1/4 animate-pulse delay-500"></div>
      </div> */}

      {/* <!-- Effect 10: Wave Layers -->
<div className="absolute inset-0 overflow-hidden pointer-events-none">
  <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-[#3B82F6]/[0.03] to-transparent blur-[1px]"></div>
  <div className="absolute top-1/3 left-0 w-full h-1/3 bg-gradient-to-b from-[#2DD4BF]/[0.02] to-transparent blur-[1px]"></div>
  <div className="absolute top-2/3 left-0 w-full h-1/3 bg-gradient-to-b from-[#3B82F6]/[0.01] to-transparent blur-[1px]"></div>
  <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#2DD4BF] opacity-[0.04] rounded-full blur-[100px] -translate-x-1/4 translate-y-1/2"></div>
  <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#3B82F6] opacity-[0.04] rounded-full blur-[100px] translate-x-1/4 -translate-y-1/2"></div>
</div> */}


{/* <!-- Effect 6: Diagonal Flow --> */}
{/* <div className="absolute inset-0 overflow-hidden pointer-events-none">
  <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-gradient-to-br from-[#3B82F6]/[0.05] via-transparent to-[#2DD4BF]/[0.03] blur-[80px] -translate-x-1/3 -translate-y-1/3"></div>
  <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gradient-to-tl from-[#2DD4BF]/[0.05] via-transparent to-[#3B82F6]/[0.03] blur-[80px] translate-x-1/3 translate-y-1/3"></div>
  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent"></div>
</div> */}


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col">
          {/* grid lg:grid-rows-2 gap-4 md:gap-5 border-2 */}
          {/* Left Column */}
          <div className="mb-3 md:mb-10">
            <h1 className="text-2xl md:text-5xl font-bold text-gray-200 leading-tight mb-2 md:mb-8">
              AI Expertise
            </h1>

            <p className="text-xs md:text-lg text-gray-400 leading-relaxed mb-2 md:mb-8">
              A single AI type can help solve a business problem, but in many
              situations, the collection of AI solutions achieves the maximum
              outcome. As a trusted AI development company, we leverage the
              following AI capabilities to help businesses achieve specific
              outcomes.
            </p>

            {/* Expertise List */}
            <div className="flex flex-col md:flex-row md:gap-2">
              {expertiseAreas.map((area) => (
                <div
                  key={area.id}
                  className={`border bg flex h-8 items-center gap-4 p-4 rounded-xl
                     md:skew-x-[-30deg] md:rounded-[5px] cursor-pointer transition-all ${
                    activeTab === area.id
                      ? "active-bg border-l-4"
                      : "hover:border-blue-500"
                  }`}
                  style={
                    activeTab === area.id ? { borderLeftColor: area.color } : {}
                  }
                  onClick={() => setActiveTab(area.id)}
                >
                  <div
                    className="w-4 h-4 md:w-5 md:h-5 rounded-lg md:skew-x-[30deg] flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: `${area.color}15`,
                      color: area.color,
                    }}
                  >
                    {area.icon}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-xs text-gray-100 md:text-sm md:skew-x-[30deg]">
                        {area.name}
                      </h3>
                      <ChevronRight
                        className={`w-5 h-5 text-gray-400 transition-transform  ${
                          activeTab === area.id ? "rotate-90" : ""
                        }`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          

          {/* Right Column */}
          <div className="ai-experties-card rounded-2xl p-2 lg:p-5">
            <div className="grid grid-rows-2 md:flex md:flex-row">
              <div className="md:p-10 md:w-2/5">
                <div className="mb-2 md:mb-6">
                  <div className="flex items-center gap-3 mb:4 md:mb-4">
                    <div
                      className="w-5 h-5 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${
                          expertiseAreas.find((a) => a.id === activeTab)?.color
                        }15`,
                        color: expertiseAreas.find((a) => a.id === activeTab)
                          ?.color,
                      }}
                    >
                      {expertiseAreas.find((a) => a.id === activeTab)?.icon}
                    </div>
                    <div>
                      <h2 className="text-sm md:text-3xl font-bold text-gray-200">
                        {expertiseAreas.find((a) => a.id === activeTab)?.name}
                        {activeTab === "cv" && " (CV)"}
                      </h2>
                    </div>
                  </div>

                  <div
                    className="h-0.5 w-5 md:w-20 rounded-full mb-2 md:mb-8"
                    style={{
                      backgroundColor: expertiseAreas.find(
                        (a) => a.id === activeTab
                      )?.color,
                    }}
                  />
                </div>

                <p className="text-gray-400 text-xs md:text-lg leading-relaxed">
                  {activeDescription}
                </p>
              </div>
              {/* right side content */}
              <div className="bg-gray-400 rounded-2xl  md:w-3/5">
                hi this asux ai home page.
              </div>
            </div>

            {/* Decorative line */}
            <div className="mt-2 md:mt-5 pt-2 md:pt-5  border-gray-200">
              <div
                    className="h-0.5 w-full  rounded-full md:mb-3"
                    style={{
                      backgroundColor: expertiseAreas.find(
                        (a) => a.id === activeTab
                      )?.color,
                    }}
                  />
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <span className="font-medium">Expertise includes:</span>
                <span>
                  Object Detection • Image Analysis • Video Analytics • OCR
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-10"></div>
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-[#3B82F6] opacity-[0.03] rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-[#2DD4BF] opacity-[0.03] rounded-full blur-[100px]"></div>
    </section>
  );
}
