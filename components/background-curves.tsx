"use client";

export function BackgroundCurves() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

      {/* ===== Clay Orb Top Right ===== */}
      <div
        className="absolute -top-40 -right-40 h-[650px] w-[650px] rounded-full bg-[#dbeafe] animate-float-slow"
        style={{
          boxShadow:
            "40px 40px 80px rgba(0,0,0,0.06), -20px -20px 40px rgba(255,255,255,0.9)",
        }}
      />

      {/* ===== Clay Orb Bottom Left ===== */}
      <div
        className="absolute -bottom-60 -left-40 h-[520px] w-[520px] rounded-full bg-[#bfdbfe] animate-float"
        style={{
          boxShadow:
            "30px 30px 60px rgba(0,0,0,0.08), -15px -15px 30px rgba(255,255,255,0.8)",
        }}
      />

      {/* ===== Floating Block ===== */}
      <div
        className="absolute top-1/2 left-1/3 h-[320px] w-[240px] rounded-3xl bg-[#c7d2fe] rotate-12 animate-float"
        style={{
          boxShadow:
            "25px 25px 60px rgba(0,0,0,0.08), -15px -15px 30px rgba(255,255,255,0.7)",
        }}
      />
    </div>
  );
}

export function WaveDivider({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none relative w-full overflow-hidden leading-[0] ${
        flip ? "rotate-180" : ""
      } ${className}`}
      style={{ height: "0px" }}   // IMPORTANT: prevents gap
    >
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-16 md:h-20"
      >
        <path
          d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
          className="fill-background opacity-80"
        />
      </svg>
    </div>
  );
}