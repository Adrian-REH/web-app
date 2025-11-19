import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Import dinámico para evitar problemas SSR
const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

export default function StatisticsModule() {
  const [radarData, setRadarData] = useState(null);
  const [scatterData, setScatterData] = useState(null);

  useEffect(() => {
    // Radar
    setRadarData({
      data: [
        {
          type: "scatterpolar",
          r: [81, 74, 63, 70, 78, 58, 72, 84, 83, 81],
          theta: [
            "Lógico","Criterio","Optimización","Decisiones","Estrés","Detalle","Memoria","Aprendizaje","Resiliencia","Lógico"
          ],
          fill: "toself",
          line: { color: "#9b59b6" }
        }
      ],
      layout: {
        polar: { radialaxis: { visible: true, range: [0, 100] } },
        title: "Radar de Habilidades"
      }
    });

    // Scatter
    function genParticipants(n, centerX, centerY, spreadX, spreadY, trendStrength = 0.4) {
      const x = [];
      const y = [];
      for (let i = 0; i < n; i++) {
        const t = centerX + (Math.random() - 0.5) * spreadX;
        const trend = centerY - (t - centerX) * trendStrength;
        const h = trend + (Math.random() - 0.5) * spreadY;
        x.push(t);
        y.push(Math.min(100, Math.max(40, h)));
      }
      return { x, y };
    }

    const noProData = genParticipants(100, 52, 60, 26, 22, 0.45);
    const itProData = genParticipants(80, 34, 78, 20, 18, 0.5);
    const idealData = genParticipants(25, 24, 92, 10, 10, 0.55);

    setScatterData({
      data: [
        { x: noProData.x, y: noProData.y, mode: "markers", name: "No Profesionales / Generales", marker: { color: "rgba(255,80,80,0.55)", size: 9 } },
        { x: itProData.x, y: itProData.y, mode: "markers", name: "Profesionales IT", marker: { color: "rgba(70,130,255,0.6)", size: 10 } },
        { x: idealData.x, y: idealData.y, mode: "markers", name: "Ideal (Requerido)", marker: { color: "rgba(0,200,0,0.9)", size: 13, symbol: "star" } }
      ],
      layout: {
        title: "Tiempo vs Hitos – Distribución Realista",
        xaxis: { title: "Tiempo por Hito (seg)", range: [10, 80] },
        yaxis: { title: "Hitos logrados (%)", range: [40, 100] },
        legend: { orientation: "h" }
      }
    });
  }, []);

  return (
    <div className="flex flex-col lg:flex-row gap-12">
      <div className="flex-1 bg-neutral-900 p-8 rounded-2xl shadow-xl">
        <h2 className="text-xl font-semibold mb-4">Radar de Habilidades</h2>
        {radarData && <Plot data={radarData.data} layout={radarData.layout} />}
      </div>
      <div className="flex-1 bg-neutral-900 p-8 rounded-2xl shadow-xl">
        <h2 className="text-xl font-semibold mb-4">Distribución de Participantes</h2>
        {scatterData && <Plot data={scatterData.data} layout={scatterData.layout} />}
      </div>
    </div>
  );
}
