import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

/**
 * Canvas Three.js untuk hero. Library three di-load lazy
 * supaya bundle awal tetap ringan dan konten cepat tampil.
 */
export function CoffeeScene({ className = "" }) {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let disposed = false;
    let scene;

    import("./coffeeSceneFactory")
      .then(({ createCoffeeScene }) => {
        if (disposed) return;
        scene = createCoffeeScene(canvas, { reducedMotion });
      })
      .catch((error) => {
        // WebGL tidak tersedia — hero tetap tampil tanpa 3D.
        console.warn("CoffeeScene: gagal memuat scene.", error);
      });

    return () => {
      disposed = true;
      scene?.dispose();
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={`coffee-canvas ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
