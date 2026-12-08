import { useId, type ReactNode } from "react";

/**
 * Original editorial still-lifes drawn in SVG, in the Sukhive palette.
 * They stand in for photography until the shoot is ready: swap any <Art /> for a
 * next/image <Image fill /> inside the same container and layouts stay identical.
 */
export type ArtName =
  | "tea"
  | "yoga"
  | "botanicals"
  | "crystals"
  | "jewellery"
  | "mountains"
  | "cairn"
  | "herbs"
  | "quartz"
  | "teaTin"
  | "incense"
  | "crystalPoint"
  | "pendant"
  | "pouch"
  | "ring"
  | "ripple"
  | "stone"
  | "leaves"
  | "ceramic"
  | "gems";

const LABELS: Record<ArtName, string> = {
  tea: "A hand-thrown celadon cup of amber tea on a saucer, loose leaves scattered beside it",
  yoga: "A quiet linen-toned studio with an arched window, a rolled clay-coloured mat and a bolster",
  botanicals: "An amber apothecary bottle beside dried botanical stems and a stone mortar",
  crystals: "A cluster of pale crystal points resting on a stone plinth in indigo light",
  jewellery: "A gold ring set with a garnet-toned stone beside a fine gold chain",
  mountains: "Layered Himalayan ridgelines at dawn with low mist",
  cairn: "A balanced cairn of smooth river stones",
  herbs: "Sprigs of dried herbs laid on warm paper",
  quartz: "A single clear quartz point on sand",
  teaTin: "An indigo tea tin with a gold band",
  incense: "Incense sticks in a ceramic holder with a thread of smoke",
  crystalPoint: "A rose quartz point",
  pendant: "A gold pendant on a fine chain",
  pouch: "A kraft paper tea pouch with a botanical label",
  ring: "A gold ring set with a lapis stone",
  ripple: "Concentric ripples on still water",
  stone: "Soft, smooth stone texture",
  leaves: "Loose tea leaves",
  ceramic: "Hand-thrown ceramic glaze",
  gems: "Rough crystal texture",
};

function Frame({ name, children, vb = "0 0 800 1000" }: { name: ArtName; children: ReactNode; vb?: string }) {
  return (
    <svg
      viewBox={vb}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={LABELS[name]}
      className="absolute inset-0 size-full"
    >
      {children}
    </svg>
  );
}

function Leaf({ x, y, r, s = 1, fill }: { x: number; y: number; r: number; s?: number; fill: string }) {
  return (
    <path
      d="M0 0C9-11 29-12 42 0 29 11 9 11 0 0Z"
      fill={fill}
      transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
    />
  );
}

function Crystal({ x, y, h, w, r, base, light, dark }: { x: number; y: number; h: number; w: number; r: number; base: string; light: string; dark: string }) {
  const tip = -h;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <polygon points={`${-w},0 ${-w},${tip * 0.72} 0,${tip} ${w},${tip * 0.72} ${w},0`} fill={base} />
      <polygon points={`${-w},0 ${-w},${tip * 0.72} 0,${tip} ${-w * 0.15},${tip * 0.7} ${-w * 0.15},0`} fill={dark} />
      <polygon points={`${w * 0.35},0 ${w * 0.35},${tip * 0.7} 0,${tip} ${w},${tip * 0.72} ${w},0`} fill={light} />
    </g>
  );
}

export default function Art({ name }: { name: ArtName }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (k: string) => `${k}${uid}`;
  const glow = (id: string, color: string, cx = 0.6, cy = 0.35, o = 0.55) => (
    <radialGradient id={g(id)} cx={cx} cy={cy} r="0.75">
      <stop offset="0" stopColor={color} stopOpacity={o} />
      <stop offset="1" stopColor={color} stopOpacity="0" />
    </radialGradient>
  );

  switch (name) {
    case "tea":
      return (
        <Frame name={name}>
          <defs>{glow("l", "#B8875C", 0.62, 0.34, 0.6)}</defs>
          <rect width="800" height="1000" fill="#2B2620" />
          <rect width="800" height="1000" fill={`url(#${g("l")})`} />
          <rect y="650" width="800" height="350" fill="#3F342B" />
          <rect y="650" width="800" height="2" fill="#5A4A3C" />
          <ellipse cx="430" cy="760" rx="250" ry="40" fill="#15110D" opacity=".55" />
          <ellipse cx="410" cy="728" rx="222" ry="46" fill="#CFC4B1" />
          <ellipse cx="410" cy="719" rx="200" ry="37" fill="#E3DACA" />
          <path d="M268 520c0 125 52 190 142 190s142-65 142-190Z" fill="#D3C7B2" />
          <path d="M268 520c2 42 10 66 22 82 40-12 78 8 120-2 42 12 84-10 120 2 12-16 20-40 22-82Z" fill="#7F8D77" />
          <path d="M296 600c10 4 18 2 24-4M372 606c8 5 16 4 22-2M454 606c8 5 16 4 22-1" stroke="#6B7863" strokeWidth="5" strokeLinecap="round" fill="none" />
          <ellipse cx="410" cy="520" rx="142" ry="27" fill="#E8DFCE" />
          <ellipse cx="410" cy="523" rx="127" ry="20" fill="#7E4B22" />
          <ellipse cx="385" cy="518" rx="44" ry="5" fill="#C48D56" opacity=".55" />
          <g stroke="#F7F4EE" strokeOpacity=".22" strokeWidth="6" strokeLinecap="round" fill="none">
            <path d="M380 470c-22-36 18-58-2-96-14-28 10-50 0-82" />
            <path d="M440 476c-16-30 14-48-2-80-10-22 8-38 0-62" />
          </g>
          <Leaf x={140} y={830} r={-18} s={1.4} fill="#56634A" />
          <Leaf x={190} y={870} r={24} s={1.1} fill="#3E4936" />
          <Leaf x={610} y={820} r={160} s={1.3} fill="#56634A" />
          <Leaf x={650} y={880} r={-30} s={1} fill="#6C7A5C" />
          <Leaf x={560} y={900} r={12} s={0.9} fill="#3E4936" />
        </Frame>
      );

    case "yoga":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#E2D9C9" />
          <rect y="700" width="800" height="300" fill="#CDBFA8" />
          <path d="M250 640V300a150 150 0 0 1 300 0v340Z" fill="#F6F0E4" />
          <path d="M400 150v490M250 390h300" stroke="#D9CEBB" strokeWidth="6" />
          <path d="M250 640h300l170 360H40Z" fill="#FFFFFF" opacity=".28" />
          <rect x="110" y="790" width="380" height="64" rx="32" fill="#A85E43" />
          <ellipse cx="490" cy="822" rx="26" ry="32" fill="#8E4C35" />
          <path d="M490 822m-14 0a14 16 0 1 0 28 0a9 10 0 1 0-18 0" stroke="#C47A5E" strokeWidth="4" fill="none" />
          <rect x="520" y="830" width="210" height="62" rx="31" fill="#AAB5A0" />
          <ellipse cx="730" cy="861" rx="18" ry="31" fill="#97A38D" />
          <path d="M640 700h60l-8 80h-44Z" fill="#B8A88F" />
          <path d="M670 700c-30-70-70-90-90-150M670 700c10-80 40-110 70-160M670 700c-6-60 0-120 10-170" stroke="#586354" strokeWidth="5" strokeLinecap="round" fill="none" />
          <Leaf x={590} y={560} r={-60} s={0.9} fill="#6C7A5C" />
          <Leaf x={735} y={545} r={-120} s={0.9} fill="#586354" />
          <Leaf x={682} y={535} r={-95} s={0.8} fill="#6C7A5C" />
        </Frame>
      );

    case "botanicals":
      return (
        <Frame name={name}>
          <defs>{glow("l", "#8C9A7F", 0.45, 0.3, 0.45)}</defs>
          <rect width="800" height="1000" fill="#1F2A24" />
          <rect width="800" height="1000" fill={`url(#${g("l")})`} />
          <rect y="720" width="800" height="280" fill="#2A352E" />
          <ellipse cx="330" cy="740" rx="150" ry="22" fill="#111814" opacity=".6" />
          <rect x="230" y="420" width="190" height="310" rx="34" fill="#7A4220" />
          <rect x="248" y="440" width="26" height="250" rx="13" fill="#A2622F" opacity=".55" />
          <rect x="285" y="360" width="80" height="70" rx="10" fill="#6A391C" />
          <rect x="278" y="290" width="94" height="80" rx="14" fill="#1E2924" />
          <ellipse cx="325" cy="282" rx="34" ry="30" fill="#2C3A33" />
          <rect x="255" y="520" width="140" height="120" rx="8" fill="#ECE6DB" />
          <path d="M280 560h90M280 585h70M280 608h80" stroke="#A85E43" strokeWidth="4" strokeLinecap="round" />
          <g stroke="#B89458" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M560 730c-10-160 10-300 60-420" />
            <path d="M590 730c10-140 50-240 120-330" />
            <path d="M530 730c-40-120-40-230-10-320" />
          </g>
          {[[600, 380], [628, 330], [650, 450], [690, 420], [520, 470], [540, 420], [575, 560]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="9" ry="16" fill={i % 2 ? "#8E87A6" : "#AAB5A0"} transform={`rotate(${i * 25 - 40} ${x} ${y})`} />
          ))}
          <path d="M500 730c0-60 40-90 100-90s100 30 100 90Z" fill="#8A877C" />
          <ellipse cx="600" cy="645" rx="100" ry="14" fill="#A3A094" />
        </Frame>
      );

    case "crystals":
      return (
        <Frame name={name}>
          <defs>{glow("l", "#6B74A8", 0.5, 0.38, 0.6)}</defs>
          <rect width="800" height="1000" fill="#171C36" />
          <rect width="800" height="1000" fill={`url(#${g("l")})`} />
          <ellipse cx="400" cy="790" rx="300" ry="64" fill="#2E3352" />
          <rect x="100" y="790" width="600" height="210" fill="#2E3352" />
          <ellipse cx="400" cy="790" rx="300" ry="64" fill="#3B4163" />
          <Crystal x={330} y={790} h={430} w={62} r={-14} base="#C8C2DA" light="#E9E5F2" dark="#9C95B7" />
          <Crystal x={450} y={795} h={360} w={56} r={12} base="#BDB5D3" light="#E2DCEF" dark="#8F88AD" />
          <Crystal x={390} y={800} h={250} w={48} r={-2} base="#D6D0E4" light="#F2EFF7" dark="#A79FC0" />
          <Crystal x={250} y={800} h={190} w={40} r={-30} base="#ADA5C7" light="#D3CDE6" dark="#847CA3" />
          <Crystal x={545} y={805} h={180} w={38} r={28} base="#B4ACCD" light="#DBD5EB" dark="#8A82A8" />
        </Frame>
      );

    case "jewellery": {
      const chain = Array.from({ length: 26 }, (_, i) => {
        const t = i / 25;
        return { x: 80 + t * 640, y: 820 - Math.sin(t * Math.PI) * 130, r: t * 160 };
      });
      return (
        <Frame name={name}>
          <defs>{glow("l", "#B89458", 0.5, 0.42, 0.35)}</defs>
          <rect width="800" height="1000" fill="#1B231F" />
          <rect width="800" height="1000" fill={`url(#${g("l")})`} />
          <ellipse cx="410" cy="640" rx="210" ry="40" fill="#0E1310" opacity=".6" />
          <ellipse cx="400" cy="520" rx="170" ry="150" fill="none" stroke="#8E6F3E" strokeWidth="34" />
          <ellipse cx="400" cy="512" rx="170" ry="150" fill="none" stroke="#B89458" strokeWidth="26" />
          <path d="M260 450a170 150 0 0 1 120-88" stroke="#E6CD98" strokeWidth="6" strokeLinecap="round" fill="none" />
          <polygon points="400,300 452,346 430,392 370,392 348,346" fill="#8E3B2A" />
          <polygon points="400,300 452,346 400,356 348,346" fill="#B8573E" />
          <polygon points="400,356 430,392 370,392" fill="#6E2A1E" />
          <path d="M352 352l-14 26M448 352l14 26" stroke="#B89458" strokeWidth="7" strokeLinecap="round" />
          {chain.map((c, i) => (
            <ellipse key={i} cx={c.x} cy={c.y} rx="13" ry="7.5" fill="none" stroke={i % 2 ? "#B89458" : "#D2B27A"} strokeWidth="4" transform={`rotate(${c.r - 80} ${c.x} ${c.y})`} />
          ))}
        </Frame>
      );
    }

    case "mountains":
      return (
        <Frame name={name} vb="0 0 1600 900">
          <rect width="1600" height="900" fill="#E7DDCB" />
          <circle cx="1080" cy="330" r="110" fill="#E9C9A1" />
          <path d="M0 520 220 330 380 430 600 230 820 420 980 300 1200 470 1380 340 1600 460V900H0Z" fill="#9BA0B8" />
          <path d="M520 290 600 230 680 300 640 290 600 320Z" fill="#F4EEE4" />
          <rect y="470" width="1600" height="70" fill="#F7F4EE" opacity=".5" />
          <path d="M0 640 260 470 460 580 700 420 940 590 1160 470 1400 600 1600 520V900H0Z" fill="#5B6283" />
          <rect y="610" width="1600" height="60" fill="#F7F4EE" opacity=".35" />
          <path d="M0 760 300 620 520 720 800 600 1060 740 1320 640 1600 720V900H0Z" fill="#27305C" />
          <path d="M0 860 400 760 760 840 1100 770 1600 850V900H0Z" fill="#1E2924" />
        </Frame>
      );

    case "cairn":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#E4DCCD" />
          <rect y="740" width="800" height="260" fill="#D6CBB7" />
          <ellipse cx="400" cy="760" rx="230" ry="26" fill="#BCAE96" />
          <ellipse cx="400" cy="705" rx="200" ry="60" fill="#7B7F72" />
          <ellipse cx="410" cy="605" rx="150" ry="48" fill="#9A9A8C" />
          <ellipse cx="395" cy="522" rx="112" ry="40" fill="#5E6559" />
          <ellipse cx="405" cy="452" rx="78" ry="32" fill="#B3AE9F" />
          <ellipse cx="400" cy="396" rx="48" ry="24" fill="#857F72" />
          <ellipse cx="370" cy="690" rx="80" ry="14" fill="#FFFFFF" opacity=".12" />
        </Frame>
      );

    case "herbs":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#EDE6D9" />
          {[0, 1, 2].map((k) => (
            <g key={k} transform={`translate(${200 + k * 180} ${180 + k * 40}) rotate(${-14 + k * 14})`}>
              <path d="M0 0v620" stroke="#586354" strokeWidth="5" strokeLinecap="round" />
              {Array.from({ length: 9 }, (_, i) => (
                <g key={i}>
                  <Leaf x={0} y={60 + i * 62} r={-40} s={1.1 - i * 0.05} fill={k === 1 ? "#8C9A7F" : "#6C7A5C"} />
                  <Leaf x={0} y={90 + i * 62} r={-140} s={1.1 - i * 0.05} fill={k === 1 ? "#AAB5A0" : "#586354"} />
                </g>
              ))}
            </g>
          ))}
          <path d="M120 900h560" stroke="#A85E43" strokeWidth="3" strokeLinecap="round" opacity=".5" />
        </Frame>
      );

    case "quartz":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#E9E2D5" />
          <ellipse cx="420" cy="780" rx="220" ry="30" fill="#C9BCA6" />
          <Crystal x={400} y={780} h={520} w={95} r={-8} base="#E4E1DE" light="#FBFAF8" dark="#C2BEB9" />
        </Frame>
      );

    case "teaTin":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#ECE5D8" />
          <ellipse cx="420" cy="800" rx="230" ry="34" fill="#D5C8B2" />
          <rect x="250" y="360" width="300" height="440" rx="24" fill="#27305C" />
          <rect x="250" y="360" width="56" height="440" fill="#323C70" />
          <rect x="238" y="300" width="324" height="90" rx="20" fill="#1E2548" />
          <rect x="250" y="520" width="300" height="10" fill="#B89458" />
          <rect x="250" y="610" width="300" height="4" fill="#B89458" />
          <path d="M400 555c-18 0-28 12-28 26 18 0 28-12 28-26Zm0 0c18 0 28 12 28 26-18 0-28-12-28-26Z" fill="#B89458" />
          <Leaf x={160} y={830} r={-10} s={1.2} fill="#586354" />
          <Leaf x={600} y={850} r={190} s={1.1} fill="#6C7A5C" />
        </Frame>
      );

    case "incense":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#ECE5D8" />
          <ellipse cx="400" cy="790" rx="250" ry="44" fill="#D5C8B2" />
          <ellipse cx="400" cy="770" rx="200" ry="40" fill="#A85E43" />
          <ellipse cx="400" cy="760" rx="180" ry="30" fill="#BF7356" />
          <g stroke="#3F342B" strokeWidth="7" strokeLinecap="round">
            <path d="M380 760 330 380" />
            <path d="M410 760 430 350" />
            <path d="M440 760 520 420" />
          </g>
          <g fill="#C9833F">
            <circle cx="330" cy="378" r="6" />
            <circle cx="430" cy="348" r="6" />
            <circle cx="520" cy="418" r="6" />
          </g>
          <path d="M430 340c-30-50 30-80 0-140-20-40 20-70 4-120" stroke="#8B8478" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".45" />
        </Frame>
      );

    case "crystalPoint":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#EFE7DD" />
          <ellipse cx="420" cy="790" rx="210" ry="30" fill="#D9C8BA" />
          <Crystal x={400} y={790} h={500} w={100} r={6} base="#E2C3BB" light="#F4E2DC" dark="#C79F95" />
        </Frame>
      );

    case "pendant":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#EDE6D9" />
          <path d="M170 0c40 380 140 560 230 600M630 0c-40 380-140 560-230 600" stroke="#B89458" strokeWidth="5" fill="none" strokeDasharray="10 6" />
          <circle cx="400" cy="610" r="16" fill="none" stroke="#B89458" strokeWidth="6" />
          <path d="M400 626c-70 0-96 70-96 120 0 60 44 100 96 100s96-40 96-100c0-50-26-120-96-120Z" fill="#B89458" />
          <path d="M400 652c-50 0-70 52-70 92 0 44 32 74 70 74s70-30 70-74c0-40-20-92-70-92Z" fill="#27305C" />
          <path d="M370 690c10-14 24-20 36-20" stroke="#6B74A8" strokeWidth="8" strokeLinecap="round" />
        </Frame>
      );

    case "pouch":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#ECE5D8" />
          <ellipse cx="400" cy="820" rx="240" ry="30" fill="#D5C8B2" />
          <path d="M240 330h320l20 490H220Z" fill="#C2A27A" />
          <path d="M240 330h320v40H240Z" fill="#AE8D66" />
          <path d="M240 330l-20 490h40Z" fill="#B3926B" />
          <rect x="290" y="480" width="220" height="200" rx="6" fill="#F7F4EE" />
          <Leaf x={355} y={560} r={-30} s={1.2} fill="#586354" />
          <Leaf x={395} y={560} r={-150} s={1.2} fill="#8C9A7F" />
          <path d="M320 640h160" stroke="#1E2924" strokeWidth="4" strokeLinecap="round" />
        </Frame>
      );

    case "ring":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#EAE3D6" />
          <ellipse cx="410" cy="770" rx="200" ry="30" fill="#D3C6B0" />
          <ellipse cx="400" cy="600" rx="150" ry="140" fill="none" stroke="#9C7A45" strokeWidth="30" />
          <ellipse cx="400" cy="592" rx="150" ry="140" fill="none" stroke="#C3A169" strokeWidth="22" />
          <ellipse cx="400" cy="440" rx="64" ry="52" fill="#B89458" />
          <ellipse cx="400" cy="436" rx="50" ry="40" fill="#27305C" />
          <ellipse cx="386" cy="424" rx="16" ry="8" fill="#5B6283" />
        </Frame>
      );

    case "ripple":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#27305C" />
          {[60, 130, 210, 300, 400, 510].map((r, i) => (
            <ellipse key={r} cx="400" cy="520" rx={r} ry={r * 0.42} fill="none" stroke="#C9CFE6" strokeOpacity={0.5 - i * 0.07} strokeWidth="2" />
          ))}
          <circle cx="400" cy="520" r="8" fill="#B89458" />
        </Frame>
      );

    case "stone":
      return (
        <Frame name={name}>
          <rect width="800" height="1000" fill="#8E9184" />
          <path d="M-40 300c180-80 420-60 560 40s300 60 320 40V-40H-40Z" fill="#A3A597" />
          <path d="M-40 720c220-60 380 20 520 0s260-120 360-80v400H-40Z" fill="#767A6C" />
          <ellipse cx="300" cy="520" rx="210" ry="120" fill="#B5B6A8" opacity=".5" />
        </Frame>
      );

    case "leaves":
      return (
        <Frame name={name} vb="0 0 400 400">
          <rect width="400" height="400" fill="#3F4A36" />
          {Array.from({ length: 22 }, (_, i) => (
            <Leaf key={i} x={(i * 97) % 400} y={(i * 61) % 400} r={i * 47} s={1.1} fill={["#6C7A5C", "#8C9A7F", "#56634A"][i % 3]} />
          ))}
        </Frame>
      );

    case "ceramic":
      return (
        <Frame name={name} vb="0 0 400 400">
          <rect width="400" height="400" fill="#D6CAB5" />
          <path d="M0 0h400v170c-40 20-70-10-110 10s-60 30-100 10-80 10-110 0S30 170 0 190Z" fill="#7F8D77" />
          <path d="M0 330c80-30 160 20 240-10s120 0 160 10" stroke="#C3B49B" strokeWidth="10" fill="none" />
        </Frame>
      );

    case "gems":
      return (
        <Frame name={name} vb="0 0 400 400">
          <rect width="400" height="400" fill="#2E3352" />
          <Crystal x={150} y={420} h={300} w={60} r={-16} base="#BDB5D3" light="#E2DCEF" dark="#8F88AD" />
          <Crystal x={270} y={420} h={240} w={55} r={18} base="#C8C2DA" light="#E9E5F2" dark="#9C95B7" />
        </Frame>
      );
  }
}
