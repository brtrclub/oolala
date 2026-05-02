"use client";

export function ScreenshotOverlay({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      {/* Focus ring */}
      <div className="absolute inset-0 flex items-center justify-center animate-[focusIn_500ms_ease-out_forwards]">
        <div className="border-2 border-accent/60 border-dashed w-[60%] h-[50%] -mt-16">
          <div className="absolute -top-1 -left-1 w-3 h-3 bg-accent" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent" />
          <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-accent" />
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-accent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-accent text-lg">+</div>
        </div>
      </div>

      {/* Crop lines */}
      <div className="absolute top-[20%] left-0 right-0 h-px bg-accent/30 animate-[slideInH_300ms_200ms_ease-out_both]" />
      <div className="absolute bottom-[30%] left-0 right-0 h-px bg-accent/30 animate-[slideInH_300ms_300ms_ease-out_both]" />
      <div className="absolute left-[20%] top-0 bottom-0 w-px bg-accent/30 animate-[slideInV_300ms_200ms_ease-out_both]" />
      <div className="absolute right-[20%] top-0 bottom-0 w-px bg-accent/30 animate-[slideInV_300ms_300ms_ease-out_both]" />

      {/* Labels */}
      <div className="absolute top-[20%] right-[20%] translate-x-2 -translate-y-4 animate-[fadeIn_200ms_600ms_ease-out_both]">
        <span className="bg-accent px-2 py-0.5 text-[10px] font-mono text-background">focus</span>
      </div>
      <div className="absolute top-1/2 left-[20%] -translate-x-12 -translate-y-1/2 animate-[fadeIn_200ms_800ms_ease-out_both]">
        <span className="bg-accent px-2 py-0.5 text-[10px] font-mono text-background">crop</span>
      </div>
      <div className="absolute bottom-[30%] left-1/2 -translate-x-1/2 translate-y-4 animate-[fadeIn_200ms_1000ms_ease-out_both]">
        <span className="bg-accent px-2 py-0.5 text-[10px] font-mono text-background">edit</span>
      </div>

      {/* Flash */}
      <div className="absolute inset-0 bg-white animate-[flashEnd_200ms_1300ms_ease-out_both]" />
    </div>
  );
}
