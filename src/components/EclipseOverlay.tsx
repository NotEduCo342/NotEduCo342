import type { RefObject } from "react";

interface EclipseOverlayProps {
  sceneRef: RefObject<HTMLDivElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  veilRef: RefObject<HTMLDivElement | null>;
  onStop: () => void;
}

export function EclipseOverlay({
  sceneRef,
  canvasRef,
  veilRef,
  onStop,
}: EclipseOverlayProps) {
  return (
    <>
      <div id="eclipse" ref={sceneRef} hidden aria-hidden="true" onClick={onStop}>
        <canvas ref={canvasRef} />
      </div>
      <div className="negative" ref={veilRef} aria-hidden="true" hidden />
    </>
  );
}
