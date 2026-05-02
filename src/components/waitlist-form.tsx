"use client";

export function WaitlistForm() {
  return (
    <div className="border-t border-surface-light mt-6 pt-6">
      <p className="text-sm font-medium text-foreground">
        skip the screenshot.
      </p>
      <p className="text-accent text-lg font-bold mt-1">
        get the claude starter code.
      </p>

      <div className="mt-4 space-y-2.5 text-xs text-muted">
        <div className="flex items-start gap-2">
          <span className="text-accent mt-0.5">+</span>
          <span>full folder directory of starter code, built via claude code</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-accent mt-0.5">+</span>
          <span>prompts for code structure, visual language, and layout</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-accent mt-0.5">+</span>
          <span>tone of voice, color palette, and typography direction</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-accent mt-0.5">+</span>
          <span>section-by-section breakdown you can build on</span>
        </div>
      </div>

      <p className="text-[10px] text-muted/60 mt-3">
        not an exact replica — a near-similar starting point to build your own version faster.
      </p>

      <a
        href="https://razorpay.com/payment-link/plink_SkcmYWjzmYdHi6"
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full bg-accent text-background py-2.5 text-sm font-medium text-center hover:bg-accent/90 transition-colors mt-4"
      >
        get claude starter code — ₹2,499
      </a>
    </div>
  );
}
