import Image from "next/image";

/** Sukhive logo: the neon yin-yang "S" (transparent PNG) with a soft glow, beside the Syne wordmark. */
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className={size === "lg" ? "size-12 md:size-14" : "size-9"} />
      <span className={`wordmark leading-none ${size === "lg" ? "text-[24px] md:text-[30px]" : "text-[18px]"}`}>Sukhive</span>
    </span>
  );
}

export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <span className={`relative block shrink-0 drop-shadow-[0_0_10px_rgba(70,120,255,0.45)] ${className}`}>
      <Image src="/brand/sukhive-logo.png" alt="" fill sizes="56px" className="object-contain" preload />
    </span>
  );
}
