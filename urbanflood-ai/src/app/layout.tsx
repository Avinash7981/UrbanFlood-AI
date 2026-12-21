import type { Metadata } from "next";
import "./globals.css";
import "maplibre-gl/dist/maplibre-gl.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CityProvider } from "@/context/city-context";
import { RiskProvider } from "@/context/risk-context";
import { AppShell } from "@/components/layout/app-shell";

export const metadata: Metadata = {
  title: "UrbanFlood AI — Urban Flood Nowcasting Platform",
  description:
    "India-ready, city-scalable urban flood intelligence platform. Real-time flood nowcasting through drainage and rainfall coupling. SIH26085 — Ministry of Earth Sciences.",
  keywords: [
    "urban flood",
    "nowcasting",
    "flood prediction",
    "drainage",
    "rainfall",
    "India",
    "disaster management",
    "GIS",
  ],
};

export default function RootLayout({ children }: {children: React.ReactNode}) {
  return (
    <html
      lang="en"
      className={`dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <div role="note" style={{position:"fixed",bottom:4,left:"50%",transform:"translateX(-50%)",zIndex:9999,background:"#392208",color:"#ffdf95",fontSize:12,padding:"5px 12px",borderRadius:8,pointerEvents:"none",width:"max-content",maxWidth:"95vw"}}>Simulation only · Never use for alerts, navigation or emergency decisions</div>
        <CityProvider>
          <RiskProvider>
            <TooltipProvider delay={200}>
              <AppShell>{children}</AppShell>
            </TooltipProvider>
          </RiskProvider>
        </CityProvider>
      </body>
    </html>
  );
}
