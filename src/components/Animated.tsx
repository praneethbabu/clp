import { useEffect, useRef } from "react";

export default function AnimatedCursorLine() {
  const svgRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;

    let points: string[] = [];
    let lastTime = 0;

    const handleMove = (e: { clientX: number; clientY: number; }) => {
      const now = performance.now();
      if (now - lastTime < 16) return;
      lastTime = now;

      const newPoint = `${e.clientX},${e.clientY}`;
      points.push(newPoint);
      if (points.length > 20) points.shift();

      path.setAttribute("d", `M ${points.join(" L ")}`);
    };

    const clearLine = () => {
      points = [];
      path.setAttribute("d", "");
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", clearLine);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", clearLine);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999]"
    >
      {/* Thin blue line */}
      <path
        ref={pathRef}
        stroke="#00C2FF"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        style={{
          filter: "drop-shadow(0 0 3px #00C2FF)",
          transition: "d 0.1s ease-out",
        }}
      />
      {/* Thinner black line on top for mixed effect */}
      <path
        ref={pathRef}
        stroke="#000"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
        style={{
          transition: "d 0.1s ease-out",
        }}
      />
    </svg>
  );
}