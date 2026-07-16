import { useId } from "react";
import { defaultAppearance, type CharacterAppearance } from "@/lib/domain/progression";
import { cn } from "@/lib/utils";

const skinColors: Record<CharacterAppearance["skinTone"], { base: string; shade: string; light: string }> = {
  fair: { base: "#e8c6a8", shade: "#b77f65", light: "#f4d9bd" },
  light: { base: "#d8aa82", shade: "#9e684f", light: "#e9c29d" },
  medium: { base: "#b87952", shade: "#75452f", light: "#ce956c" },
  tan: { base: "#98613e", shade: "#603923", light: "#b87952" },
  brown: { base: "#75462f", shade: "#43271d", light: "#956044" },
  deep: { base: "#4d2d24", shade: "#291814", light: "#704638" },
};

const hairColors: Record<CharacterAppearance["hairColor"], { base: string; light: string }> = {
  black: { base: "#171514", light: "#37312d" },
  brown: { base: "#3c251a", light: "#68442d" },
  blonde: { base: "#a77b3f", light: "#d0aa65" },
  red: { base: "#71351f", light: "#a85c32" },
  gray: { base: "#77726a", light: "#aaa398" },
};

export function CharacterAvatar({ appearance = defaultAppearance, name = "Wayfarer", className }: { appearance?: CharacterAppearance; name?: string; className?: string }) {
  const id = useId().replaceAll(":", "");
  const skin = skinColors[appearance.skinTone];
  const hair = hairColors[appearance.hairColor];
  const shoulder = { slender: 76, average: 88, broad: 101, strong: 110 }[appearance.build];
  const jaw = appearance.gender === "female" ? 45 : appearance.gender === "male" ? 52 : 48;
  const brow = appearance.gender === "female" ? 2.2 : 3.2;

  return <svg role="img" aria-label={`${name}, a ${appearance.gender === "unspecified" ? "custom" : appearance.gender} fantasy traveler`} viewBox="0 0 400 480" className={cn("h-full w-full", className)} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id={`${id}-back`} cx="50%" cy="36%" r="70%"><stop offset="0" stopColor="#453c2e" /><stop offset="1" stopColor="#171713" /></radialGradient>
      <linearGradient id={`${id}-cloth`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#485844" /><stop offset="1" stopColor="#202b25" /></linearGradient>
      <filter id={`${id}-rough`}><feTurbulence baseFrequency=".55" numOctaves="3" seed="8" result="noise" /><feBlend in="SourceGraphic" in2="noise" mode="soft-light" /></filter>
    </defs>
    <rect width="400" height="480" fill="#11120f" />
    <circle cx="200" cy="210" r="174" fill={`url(#${id}-back)`} stroke="#94763d" strokeWidth="3" />
    <circle cx="200" cy="210" r="160" fill="none" stroke="#51452d" strokeWidth="1" />
    <path d="M70 480 Q86 354 200 340 Q314 354 330 480Z" fill="#201915" />
    <path d={`M${200 - shoulder} 480 L${200 - shoulder + 10} 385 Q135 347 166 342 L234 342 Q265 347 ${200 + shoulder - 10} 385 L${200 + shoulder} 480Z`} fill={`url(#${id}-cloth)`} stroke="#0f1512" strokeWidth="4" />
    <path d="M164 338 L200 383 L236 338 L250 361 L218 480 H182 L150 361Z" fill="#b8a179" stroke="#3a2d20" strokeWidth="3" />
    <path d="M151 359 Q104 373 91 427 L135 446 L173 384Z" fill="#68452d" stroke="#2b2119" strokeWidth="4" />
    <path d="M249 359 Q296 373 309 427 L265 446 L227 384Z" fill="#68452d" stroke="#2b2119" strokeWidth="4" />
    <path d="M136 414 L264 414" stroke="#a88649" strokeWidth="5" strokeDasharray="5 7" />
    <path d="M176 296 L174 352 Q200 372 226 352 L224 296Z" fill={skin.base} stroke={skin.shade} strokeWidth="3" />
    <ellipse cx="145" cy="222" rx="12" ry="21" fill={skin.base} stroke={skin.shade} strokeWidth="3" />
    <ellipse cx="255" cy="222" rx="12" ry="21" fill={skin.base} stroke={skin.shade} strokeWidth="3" />
    <path d={`M200 112 C${200 - jaw - 10} 112 ${200 - jaw - 13} 159 ${200 - jaw} 236 C${200 - jaw + 5} 282 177 313 200 320 C223 313 ${200 + jaw - 5} 282 ${200 + jaw} 236 C${200 + jaw + 13} 159 ${200 + jaw + 10} 112 200 112Z`} fill={skin.base} stroke="#2b201a" strokeWidth="4" />
    <path d={`M${200 - jaw + 2} 223 Q160 270 181 303 Q169 285 164 248Z`} fill={skin.shade} opacity=".34" />
    <path d="M164 203 Q177 196 190 202" fill="none" stroke="#33251d" strokeWidth={brow} strokeLinecap="round" />
    <path d="M210 202 Q223 196 236 203" fill="none" stroke="#33251d" strokeWidth={brow} strokeLinecap="round" />
    <path d="M164 217 Q177 210 190 217 Q177 224 164 217Z" fill="#e8dfcb" stroke="#382a22" strokeWidth="1.6" />
    <path d="M210 217 Q223 210 236 217 Q223 224 210 217Z" fill="#e8dfcb" stroke="#382a22" strokeWidth="1.6" />
    <ellipse cx="177" cy="217" rx="3.5" ry="4.5" fill="#3d4b35" /><ellipse cx="223" cy="217" rx="3.5" ry="4.5" fill="#3d4b35" />
    <path d="M199 216 Q194 241 197 250 Q203 254 209 249" fill="none" stroke={skin.shade} strokeWidth="3" strokeLinecap="round" />
    <path d="M181 275 Q200 283 219 275 Q201 293 181 275Z" fill={skin.shade} stroke="#4b2823" strokeWidth="1.6" />
    <path d="M158 239 Q164 270 181 297" fill="none" stroke={skin.light} strokeWidth="2" opacity=".48" />
    <path d="M164 253 L176 250 M166 261 L178 257 M224 249 L236 245" stroke="#38291f" strokeWidth="1" opacity=".35" />
    {appearance.hairStyle === "shaved" ? <path d="M153 174 Q163 110 200 105 Q237 110 247 174 Q228 143 200 141 Q172 143 153 174Z" fill={hair.base} stroke="#211913" strokeWidth="4" /> : null}
    {appearance.hairStyle === "short" ? <path d="M149 183 Q140 129 175 103 Q203 79 232 104 Q260 122 251 182 L238 157 L226 174 L211 148 L192 166 L177 145 L158 177Z" fill={hair.base} stroke="#211913" strokeWidth="4" /> : null}
    {appearance.hairStyle === "long" ? <><path d="M145 201 Q130 126 174 96 Q216 70 252 115 Q271 155 254 299 L232 320 L238 169 Q200 128 158 174 L166 321 L143 299Z" fill={hair.base} stroke="#211913" strokeWidth="6" /><path d="M151 191 Q168 120 219 111" fill="none" stroke={hair.light} strokeWidth="8" opacity=".65" /></> : null}
    {appearance.hairStyle === "braided" ? <><path d="M145 188 Q139 124 176 96 Q216 76 252 121 L243 180 Q208 130 157 181Z" fill={hair.base} stroke="#211913" strokeWidth="6" /><path d="M245 168 Q275 211 249 248 Q274 286 248 330 Q266 353 246 377" fill="none" stroke={hair.base} strokeWidth="18" strokeLinecap="round" strokeDasharray="20 8" /><path d="M245 169 Q271 213 247 248 Q270 286 246 329" fill="none" stroke={hair.light} strokeWidth="4" opacity=".7" /></> : null}
    {appearance.hairStyle === "curly" ? <g fill={hair.base} stroke="#211913" strokeWidth="4">{[[151,168],[160,136],[180,112],[207,108],[232,121],[248,148],[244,178],[221,148],[195,143],[171,158]].map(([x,y], index) => <circle key={index} cx={x} cy={y} r="24" />)}</g> : null}
    <path d="M154 181 Q163 125 200 109 Q237 126 246 181" fill="none" stroke={hair.light} strokeWidth="3" opacity={appearance.hairStyle === "shaved" ? .25 : .55} />
    <path d="M115 449 Q200 420 285 449" fill="none" stroke="#a88649" strokeWidth="3" />
    <g filter={`url(#${id}-rough)`} opacity=".15"><rect x="40" y="40" width="320" height="400" fill="#d9c49b" /></g>
  </svg>;
}
