import Image from "next/image";

/** Sukhive logo: the neon yin-yang "S" (transparent PNG) with a soft glow, beside the Cinzel wordmark. */
export function Logo() {
  return (
    <span className="group flex items-center gap-2.5">
      <span className="logo-mark relative block size-9 drop-shadow-[0_0_10px_rgba(70,120,255,0.45)] transition-transform duration-700 ease-soft group-hover:rotate-180">
        <Image src="/brand/sukhive-logo.png" alt="" fill sizes="36px" className="object-contain" preload />
      </span>
      <span className="wordmark text-[17px] leading-none">Sukhive</span>
    </span>
  );
}
