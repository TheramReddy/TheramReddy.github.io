/* Generated from the Figma file's Illustrations page (tiles 01–14, dark and light), without each tile's own ground. Text is live; colours are the --tl-* tokens in telemetric.css. */
import type { ReactNode } from 'react'

/** One drawing, cropped to what is drawn (`box` is its view box inside the 960 x 600 Figma tile). `label` is what a screen reader hears in its place. */
function Tile({ label, box, children }: { label: string; box: string; children: ReactNode }) {
  return <svg className="tl-art" viewBox={box} fill="none" role="img" aria-label={label}>{children}</svg>
}

/** 01 The empty corner */
export function ArtEmptyCorner({ label }: { label: string }) {
  return (
    <Tile label={label} box="96 21 769 571">
      <g clipPath="url(#t01-clip0)">
        <path d="M840 71H480V301H840V71Z" style={{ fill: 'var(--tl-c26)' }} />
        <path d="M120 301H840" strokeLinecap="round" style={{ stroke: 'var(--tl-c19)' }} />
        <path d="M480 71V531" strokeLinecap="round" style={{ stroke: 'var(--tl-c19)' }} />
        <path d="M160 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M200 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M240 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M280 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M320 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M360 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M400 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M440 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M520 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M560 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M600 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M640 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M680 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M720 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M760 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M800 298V304" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M477 111H483" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M477 151H483" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M477 191H483" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M477 231H483" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M477 271H483" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M477 311H483" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M477 351H483" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M477 391H483" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M477 431H483" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M477 471H483" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M480 71H481M840 301V299.99M485 71H487M491 71H493M497 71H499M503 71H505M509 71H511M515 71H517M521 71H523M527 71H529M533 71H535M539 71H541M545 71H547M551 71H553M557 71H559M563 71H565M569 71H571M575 71H577M581 71H583M587 71H589M593 71H595M599 71H601M605 71H607M611 71H613M617 71H619M623 71H625M629 71H631M635 71H637M641 71H643M647 71H649M653 71H655M659 71H661M665 71H667M671 71H673M677 71H679M683 71H685M689 71H691M695 71H697M701 71H703M707 71H709M713 71H715M719 71H721M725 71H727M731 71H733M737 71H739M743 71H745M749 71H751M755 71H757M761 71H763M767 71H769M773 71H775M779 71H781M785 71H787M791 71H793M797 71H799M803 71H805M809 71H811M815 71H817M821 71H823M827 71H829M833 71H835M839 71H840V72.01M840 76.04V78.06M840 82.1V84.11M840 88.15V90.17M840 94.2V96.22M840 100.25V102.27M840 106.31V108.33M840 112.36V114.38M840 118.41V120.43M840 124.47V126.48M840 130.52V132.53M840 136.57V138.59M840 142.62V144.64M840 148.68V150.69M840 154.73V156.75M840 160.78V162.8M840 166.83V168.85M840 172.89V174.9M840 178.94V180.96M840 184.99V187.01M840 191.04V193.06M840 197.1V199.11M840 203.15V205.17M840 209.2V211.22M840 215.25V217.27M840 221.31V223.32M840 227.36V229.38M840 233.41V235.43M840 239.47V241.48M840 245.52V247.53M840 251.57V253.59M840 257.62V259.64M840 263.68V265.69M840 269.73V271.75M840 275.78V277.8M840 281.83V283.85M840 287.89V289.9M840 293.94V295.96" strokeLinecap="round" style={{ stroke: 'var(--tl-c5)' }} />
        <text x="120" y="324.2" fontSize="12" style={{ fill: 'var(--tl-ink-4)' }}>Needs specialists</text>
        <text x="735" y="324" fontSize="12" style={{ fill: 'var(--tl-ink-4)' }}>Anyone can use it</text>
        <text x="430" y="54" fontSize="12" style={{ fill: 'var(--tl-ink-4)' }}>Data stays inside</text>
        <text x="446" y="554" fontSize="12" style={{ fill: 'var(--tl-ink-4)' }}>Data leaves</text>
        <circle cx="290" cy="151" r="3.25" strokeWidth="1.5" style={{ stroke: 'var(--tl-c9)' }} />
        <text x="304" y="156" fontSize="13" style={{ fill: 'var(--tl-ink-2)' }}>Self-hosted kits</text>
        <circle cx="340" cy="223" r="3.25" strokeWidth="1.5" style={{ stroke: 'var(--tl-c9)' }} />
        <text x="354" y="228" fontSize="13" style={{ fill: 'var(--tl-ink-2)' }}>Enterprise platforms</text>
        <circle cx="690" cy="431" r="3.25" strokeWidth="1.5" style={{ stroke: 'var(--tl-c9)' }} />
        <text x="704" y="436" fontSize="13" style={{ fill: 'var(--tl-ink-2)' }}>Public chatbots</text>
        <circle cx="680" cy="161" r="14" style={{ fill: 'var(--tl-c30)' }} />
        <circle cx="680" cy="161" r="13.25" strokeWidth="1.5" style={{ stroke: 'var(--tl-c3)' }} />
        <circle cx="680" cy="161" r="5" style={{ fill: 'var(--tl-ink-full)' }} />
        <rect x="704" y="148" width="84" height="26" rx="6" style={{ fill: 'var(--tl-ink)' }} />
        <text x="714" y="165" fontSize="12" className="b" style={{ fill: 'var(--tl-well)' }}>Telemetric</text>
      </g>
      <defs>
        <clipPath id="t01-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
      </defs>
    </Tile>
  )
}

/** 02 The bridge */
export function ArtBridge({ label }: { label: string }) {
  return (
    <Tile label={label} box="31 131 897 352">
      <g clipPath="url(#t02-clip0)">
        <path d="M55.8 194H289" strokeWidth="1.06" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M670.6 194H903.8" strokeWidth="1.06" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M289 194L312.32 448.4" strokeWidth="1.06" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M670.6 194L647.28 448.4" strokeWidth="1.06" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M384.4 225.8V226.86M384.4 270.32V269.26M384.4 231.1V233.22M384.4 237.46V239.58M384.4 243.82V245.94M384.4 250.18V252.3M384.4 256.54V258.66M384.4 262.9V265.02" strokeWidth="1.06" strokeLinecap="round" style={{ stroke: 'var(--tl-c5)' }} />
        <path d="M575.2 225.8V226.9M575.2 291.52V290.43M575.2 231.28V233.47M575.2 237.85V240.04M575.2 244.42V246.61M575.2 250.99V253.18M575.2 257.56V259.75M575.2 264.14V266.33M575.2 270.71V272.9M575.2 277.28V279.47M575.2 283.85V286.04" strokeWidth="1.06" strokeLinecap="round" style={{ stroke: 'var(--tl-c5)' }} />
        <path d="M479.8 225.8V226.88M479.8 355.12V354.04M479.8 231.19V233.34M479.8 237.65V239.81M479.8 244.12V246.28M479.8 250.59V252.74M479.8 257.05V259.21M479.8 263.52V265.67M479.8 269.98V272.14M479.8 276.45V278.61M479.8 282.92V285.07M479.8 289.38V291.54M479.8 295.85V298M479.8 302.31V304.47M479.8 308.78V310.94M479.8 315.25V317.4M479.8 321.71V323.87M479.8 328.18V330.33M479.8 334.64V336.8M479.8 341.11V343.27M479.8 347.58V349.73" strokeWidth="1.06" strokeLinecap="round" style={{ stroke: 'var(--tl-c5)' }} />
        <g clipPath="url(#t02-clip1)">
          <g style={{ filter: 'var(--tl-dk, url(#t02d-filter0_i))' }}>
            <rect x="289" y="179.16" width="89.04" height="29.68" rx="6.36" style={{ fill: 'var(--tl-card)' }} />
            <rect x="289.53" y="179.69" width="87.98" height="28.62" rx="5.83" strokeWidth="1.06" style={{ stroke: 'var(--tl-c3)' }} />
            <path d="M303.16 193.21H304.35C305.01 193.21 305.55 192.67 305.55 192.01V190.82C305.55 190.16 305.01 189.63 304.35 189.63H303.16C302.5 189.63 301.97 190.16 301.97 190.82V192.01C301.97 192.67 302.5 193.21 303.16 193.21ZM303.16 198.37H304.35C305.01 198.37 305.55 197.84 305.55 197.18V195.99C305.55 195.33 305.01 194.79 304.35 194.79H303.16C302.5 194.79 301.97 195.33 301.97 195.99V197.18C301.97 197.84 302.5 198.37 303.16 198.37ZM308.33 193.21H309.52C310.18 193.21 310.71 192.67 310.71 192.01V190.82C310.71 190.16 310.18 189.63 309.52 189.63H308.33C307.67 189.63 307.13 190.16 307.13 190.82V192.01C307.13 192.67 307.67 193.21 308.33 193.21ZM308.33 198.37H309.52C310.18 198.37 310.71 197.84 310.71 197.18V195.99C310.71 195.33 310.18 194.79 309.52 194.79H308.33C307.67 194.79 307.13 195.33 307.13 195.99V197.18C307.13 197.84 307.67 198.37 308.33 198.37Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
            <text x="319.06" y="198.2" fontSize="12.72" style={{ fill: 'var(--tl-ink)' }}>Presets</text>
          </g>
          <g style={{ filter: 'var(--tl-dk, url(#t02d-filter1_i))' }}>
            <rect x="386.52" y="179.16" width="89.04" height="29.68" rx="6.36" style={{ fill: 'var(--tl-card)' }} />
            <rect x="387.05" y="179.69" width="87.98" height="28.62" rx="5.83" strokeWidth="1.06" style={{ stroke: 'var(--tl-c3)' }} />
            <path d="M407.37 191.22H413.73M407.37 194H413.73M407.37 196.78H413.73M404.99 191.22H404.99V191.22H404.99V191.22ZM405.19 191.22C405.19 191.33 405.1 191.42 404.99 191.42C404.88 191.42 404.79 191.33 404.79 191.22C404.79 191.11 404.88 191.02 404.99 191.02C405.1 191.02 405.19 191.11 405.19 191.22ZM404.99 194H404.99V194H404.99V194ZM405.19 194C405.19 194.11 405.1 194.2 404.99 194.2C404.88 194.2 404.79 194.11 404.79 194C404.79 193.89 404.88 193.8 404.99 193.8C405.1 193.8 405.19 193.89 405.19 194ZM404.99 196.78H404.99V196.79H404.99V196.78ZM405.19 196.78C405.19 196.89 405.1 196.98 404.99 196.98C404.88 196.98 404.79 196.89 404.79 196.78C404.79 196.67 404.88 196.58 404.99 196.58C405.1 196.58 405.19 196.67 405.19 196.78Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
            <text x="422.08" y="198.2" fontSize="12.72" style={{ fill: 'var(--tl-ink)' }}>Steps</text>
          </g>
          <g style={{ filter: 'var(--tl-dk, url(#t02d-filter2_i))' }}>
            <rect x="484.04" y="179.16" width="89.04" height="29.68" rx="6.36" style={{ fill: 'var(--tl-card)' }} />
            <rect x="484.57" y="179.69" width="87.98" height="28.62" rx="5.83" strokeWidth="1.06" style={{ stroke: 'var(--tl-c3)' }} />
            <path d="M502.86 195.19V193.8C502.86 192.81 502.05 192.01 501.07 192.01H500.27C499.94 192.01 499.68 191.75 499.68 191.42V190.62C499.68 189.63 498.87 188.83 497.89 188.83H496.89M496.89 195.59H500.87M496.89 197.18H498.88M498.08 188.83H495.5C495.17 188.83 494.9 189.1 494.9 189.43V198.57C494.9 198.9 495.17 199.17 495.5 199.17H502.26C502.59 199.17 502.86 198.9 502.86 198.57V193.6C502.86 190.97 500.72 188.83 498.08 188.83Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
            <text x="511.6" y="198.2" fontSize="12.72" style={{ fill: 'var(--tl-ink)' }}>Sources</text>
          </g>
          <g style={{ filter: 'var(--tl-dk, url(#t02d-filter3_i))' }}>
            <rect x="581.56" y="179.16" width="89.04" height="29.68" rx="6.36" style={{ fill: 'var(--tl-card)' }} />
            <rect x="582.09" y="179.69" width="87.98" height="28.62" rx="5.83" strokeWidth="1.06" style={{ stroke: 'var(--tl-c3)' }} />
            <path d="M608.38 198.77V190.56C608.38 189.97 607.95 189.47 607.37 189.4C606.39 189.29 605.4 189.23 604.4 189.23C603.4 189.23 602.41 189.29 601.44 189.4C600.85 189.47 600.42 189.97 600.42 190.56V198.77L604.4 196.78L608.38 198.77Z" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
            <text x="617.12" y="198" fontSize="12.72" style={{ fill: 'var(--tl-ink)' }}>Notes</text>
          </g>
        </g>
        <g clipPath="url(#t02-clip2)">
          <rect x="130" y="157.96" width="21.2" height="21.2" rx="10.6" fill="url(#t02-pattern0)" />
          <rect x="130.53" y="158.49" width="20.14" height="20.14" rx="10.07" strokeWidth="1.06" style={{ stroke: 'var(--tl-c4)' }} />
          <rect x="146.96" y="157.96" width="21.2" height="21.2" rx="10.6" fill="url(#t02-pattern1)" />
          <rect x="147.49" y="158.49" width="20.14" height="20.14" rx="10.07" strokeWidth="1.06" style={{ stroke: 'var(--tl-c4)' }} />
          <rect x="163.92" y="157.96" width="21.2" height="21.2" rx="10.6" fill="url(#t02-pattern2)" />
          <rect x="164.45" y="158.49" width="20.14" height="20.14" rx="10.07" strokeWidth="1.06" style={{ stroke: 'var(--tl-c4)' }} />
        </g>
        <text x="55.8" y="223.8" fontSize="13.78" style={{ fill: 'var(--tl-ink-2)' }}>Everyday work</text>
        <g style={{ filter: 'var(--tl-dk, url(#t02d-filter4_i))' }}>
          <rect x="755.4" y="151.6" width="107.48" height="29.68" rx="6.36" style={{ fill: 'var(--tl-card)' }} />
          <rect x="755.93" y="152.13" width="106.42" height="28.62" rx="5.83" strokeWidth="1.06" style={{ stroke: 'var(--tl-c5)' }} />
          <g clipPath="url(#t02-clip3)">
            <path d="M780.51 169.69V169.54C780.51 169.33 780.48 169.12 780.43 168.91L779.03 162.95C778.81 162 777.97 161.34 777 161.34H771.96C770.99 161.34 770.15 162 769.93 162.95L768.52 168.91C768.48 169.12 768.45 169.33 768.45 169.54V169.69M780.51 169.69C780.51 170.71 779.68 171.54 778.65 171.54H770.31C769.28 171.54 768.45 170.71 768.45 169.69M780.51 169.69C780.51 168.66 779.68 167.83 778.65 167.83H770.31C769.28 167.83 768.45 168.66 768.45 169.69M778.65 169.69H778.66V169.69H778.65V169.69ZM776.8 169.69H776.8V169.69H776.8V169.69Z" strokeWidth="0.93" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
          </g>
          <text x="790.38" y="169.6" fontSize="12.72" className="m" style={{ fill: 'var(--tl-c14)' }}>ops-01</text>
          <circle cx="848.04" cy="166.44" r="3.18" style={{ fill: 'var(--tl-green)' }} />
        </g>
        <text x="803.1" y="223.8" fontSize="13.78" style={{ fill: 'var(--tl-ink-2)' }}>Private models</text>
        <text x="342" y="288.6" fontSize="12.72" textDecoration="line-through" style={{ fill: 'var(--tl-ink-5)' }}>An empty box</text>
        <text x="555.06" y="309.8" fontSize="12.72" textDecoration="line-through" style={{ fill: 'var(--tl-ink-5)' }}>Jargon</text>
        <text x="417.26" y="373.4" fontSize="12.72" textDecoration="line-through" style={{ fill: 'var(--tl-ink-5)' }}>Unchecked answers</text>
      </g>
      <defs>
        <clipPath id="t02-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <clipPath id="t02-clip1">
          <rect width="381.6" height="29.68" fill="white" transform="translate(289 179.16)" />
        </clipPath>
        <filter id="t02d-filter0_i" x="289" y="179.16" width="89.04" height="29.68" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.06" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <filter id="t02d-filter1_i" x="386.52" y="179.16" width="89.04" height="29.68" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.06" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <filter id="t02d-filter2_i" x="484.04" y="179.16" width="89.04" height="29.68" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.06" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <filter id="t02d-filter3_i" x="581.56" y="179.16" width="89.04" height="29.68" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.06" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <clipPath id="t02-clip2">
          <rect width="55.12" height="21.2" fill="white" transform="translate(130 157.96)" />
        </clipPath>
        <pattern id="t02-pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t02-image0" transform="scale(0.00390625)" />
        </pattern>
        <pattern id="t02-pattern1" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t02-image1" transform="scale(0.00390625)" />
        </pattern>
        <pattern id="t02-pattern2" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t02-image2" transform="scale(0.00390625)" />
        </pattern>
        <filter id="t02d-filter4_i" x="755.4" y="151.6" width="107.48" height="29.68" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.06" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <clipPath id="t02-clip3">
          <rect width="14.84" height="14.84" fill="white" transform="translate(767.06 159.02)" />
        </clipPath>
        <image id="t02-image0" width="256" height="256" href="/projects/telemetric/avatar-adde37f4.webp" preserveAspectRatio="none" />
        <image id="t02-image1" width="256" height="256" href="/projects/telemetric/avatar-d60d4bc5.webp" preserveAspectRatio="none" />
        <image id="t02-image2" width="256" height="256" href="/projects/telemetric/avatar-0044b564.webp" preserveAspectRatio="none" />
      </defs>
    </Tile>
  )
}

/** 03 Inside the walls */
export function ArtInsideWalls({ label }: { label: string }) {
  return (
    <Tile label={label} box="31 63 897 489">
      <g clipPath="url(#t03-clip0)">
        <path d="M76.34 97.99C76.88 97.95 77.42 97.93 77.97 97.93H79.62M71.04 99.04C70 99.38 69 99.8 68.04 100.28M63.55 103.29C62.73 104 61.96 104.77 61.25 105.58M58.25 110.08C57.76 111.04 57.35 112.04 57 113.08M55.96 118.38C55.92 118.91 55.9 119.45 55.9 120V121.64M55.9 127.09V130.36M55.9 135.81V139.09M55.9 144.54V147.81M55.9 153.26V156.54M55.9 161.99V165.26M55.9 170.71V173.99M55.9 179.44V182.71M55.9 188.16V191.44M55.9 196.89V200.16M55.9 205.61V208.88M55.9 214.34V217.61M55.9 223.06V226.34M55.9 231.79V235.06M55.9 240.51V243.78M55.9 249.24V252.51M55.9 257.96V261.24M55.9 266.69V269.96M55.9 275.41V278.69M55.9 284.14V287.41M55.9 292.86V296.13M55.9 301.59V304.86M55.9 310.31V313.58M55.9 319.04V322.31M55.9 327.76V331.04M55.9 336.49V339.76M55.9 345.21V348.48M55.9 353.94V357.21M55.9 362.66V365.93M55.9 371.39V374.66M55.9 380.11V383.38M55.9 388.84V392.11M55.9 397.56V400.83M55.9 406.29V409.56M55.9 415.01V418.28M55.9 423.74V427.01M55.9 432.46V435.73M55.9 441.19V444.46M55.9 449.91V453.18M55.9 458.64V461.91M55.9 467.36V470.63M55.9 476.09V479.36M55.9 484.81V488.08M55.9 493.54V495.17C55.9 495.72 55.92 496.26 55.96 496.8M57 502.1C57.35 503.13 57.76 504.13 58.25 505.1M61.25 509.59C61.96 510.41 62.73 511.18 63.55 511.88M68.04 514.89C69 515.37 70 515.79 71.04 516.13M76.34 517.18C76.88 517.22 77.42 517.24 77.97 517.24H79.62M85.14 517.24H88.45M93.97 517.24H97.28M102.79 517.24H106.1M111.62 517.24H114.93M120.45 517.24H123.76M129.28 517.24H132.59M138.1 517.24H141.41M146.93 517.24H150.24M155.76 517.24H159.07M164.59 517.24H167.9M173.41 517.24H176.72M182.24 517.24H185.55M191.07 517.24H194.38M199.9 517.24H203.21M208.72 517.24H212.03M217.55 517.24H220.86M226.38 517.24H229.69M235.21 517.24H238.52M244.03 517.24H247.34M252.86 517.24H256.17M261.69 517.24H265M270.52 517.24H273.83M279.35 517.24H282.65M288.17 517.24H291.48M297 517.24H300.31M305.83 517.24H309.14M314.65 517.24H317.97M323.48 517.24H326.79M332.31 517.24H335.62M341.14 517.24H344.45M349.97 517.24H353.28M358.79 517.24H362.1M367.62 517.24H370.93M376.45 517.24H379.76M385.28 517.24H388.59M394.1 517.24H397.41M402.93 517.24H406.24M411.76 517.24H415.07M420.59 517.24H423.9M429.41 517.24H432.72M438.24 517.24H441.55M447.07 517.24H450.38M455.9 517.24H459.21M464.72 517.24H468.03M473.55 517.24H476.86M482.38 517.24H485.69M491.21 517.24H494.52M500.03 517.24H503.35M508.86 517.24H512.17M517.69 517.24H521M526.52 517.24H529.83M535.35 517.24H538.65M544.17 517.24H547.48M553 517.24H556.31M561.83 517.24H565.14M570.65 517.24H573.97M579.48 517.24H582.79M588.31 517.24H591.62M597.14 517.24H600.45M605.97 517.24H609.28M614.79 517.24H618.1M623.62 517.24H626.93M632.45 517.24H635.76M641.28 517.24H644.59M650.1 517.24H651.76C652.3 517.24 652.85 517.22 653.38 517.18M658.68 516.13C659.72 515.79 660.72 515.37 661.68 514.89M666.17 511.88C666.99 511.18 667.76 510.41 668.47 509.59M671.48 505.1C671.96 504.13 672.38 503.13 672.72 502.1M673.77 496.8C673.81 496.26 673.83 495.72 673.83 495.17V493.54M673.83 488.08V484.81M673.83 479.36V476.09M673.83 470.63V467.36M673.83 461.91V458.64M673.83 453.18V449.91M673.83 444.46V441.19M673.83 435.73V432.46M673.83 427.01V423.74M673.83 418.28V415.01M673.83 409.56V406.29M673.83 400.83V397.56M673.83 392.11V388.84M673.83 383.38V380.11M673.83 374.66V371.39M673.83 365.93V362.66M673.83 357.21V353.94M673.83 348.48V345.21M673.83 339.76V336.49M673.83 331.03V327.76M673.83 322.31V319.04M673.83 313.58V310.31M673.83 304.86V301.59M673.83 296.13V292.86M673.83 287.41V284.14M673.83 278.69V275.41M673.83 269.96V266.69M673.83 261.24V257.96M673.83 252.51V249.24M673.83 243.78V240.51M673.83 235.06V231.79M673.83 226.34V223.06M673.83 217.61V214.34M673.83 208.88V205.61M673.83 200.16V196.89M673.83 191.44V188.16M673.83 182.71V179.44M673.83 173.99V170.71M673.83 165.26V161.99M673.83 156.54V153.26M673.83 147.81V144.54M673.83 139.09V135.81M673.83 130.36V127.09M673.83 121.64V120C673.83 119.45 673.81 118.91 673.77 118.38M672.72 113.08C672.38 112.04 671.96 111.04 671.48 110.08M668.47 105.58C667.76 104.77 666.99 104 666.17 103.29M661.68 100.28C660.72 99.8 659.72 99.38 658.68 99.04M653.38 97.99C652.85 97.95 652.3 97.93 651.76 97.93H650.1M644.59 97.93H641.28M635.76 97.93H632.45M626.93 97.93H623.62M618.1 97.93H614.79M609.28 97.93H605.97M600.45 97.93H597.14M591.62 97.93H588.31M582.79 97.93H579.48M573.97 97.93H570.65M565.14 97.93H561.83M556.31 97.93H553M547.48 97.93H544.17M538.65 97.93H535.35M529.83 97.93H526.52M521 97.93H517.69M512.17 97.93H508.86M503.35 97.93H500.03M494.52 97.93H491.21M485.69 97.93H482.38M476.86 97.93H473.55M468.03 97.93H464.72M459.21 97.93H455.9M450.38 97.93H447.07M441.55 97.93H438.24M432.72 97.93H429.41M423.9 97.93H420.59M415.07 97.93H411.76M406.24 97.93H402.93M397.41 97.93H394.1M388.59 97.93H385.28M379.76 97.93H376.45M370.93 97.93H367.62M362.1 97.93H358.79M353.28 97.93H349.96M344.45 97.93H341.14M335.62 97.93H332.31M326.79 97.93H323.48M317.96 97.93H314.65M309.14 97.93H305.83M300.31 97.93H297M291.48 97.93H288.17M282.65 97.93H279.35M273.83 97.93H270.52M265 97.93H261.69M256.17 97.93H252.86M247.34 97.93H244.03M238.52 97.93H235.21M229.69 97.93H226.38M220.86 97.93H217.55M212.03 97.93H208.72M203.21 97.93H199.9M194.38 97.93H191.07M185.55 97.93H182.24M176.72 97.93H173.41M167.9 97.93H164.59M159.07 97.93H155.76M150.24 97.93H146.93M141.41 97.93H138.1M132.59 97.93H129.28M123.76 97.93H120.45M114.93 97.93H111.62M106.1 97.93H102.79M97.28 97.93H93.97M88.45 97.93H85.14" strokeWidth="1.1" style={{ stroke: 'var(--tl-c20)' }} />
        <path d="M320.17 232C375.35 232 375.35 296 430.52 296" strokeWidth="1.1" strokeLinecap="round" style={{ stroke: 'var(--tl-line-3)' }} />
        <path d="M320.17 408.55C375.35 408.55 375.35 318.07 430.52 318.07" strokeWidth="1.1" strokeLinecap="round" style={{ stroke: 'var(--tl-line-3)' }} />
        <path d="M607.07 307.03H673.28" strokeWidth="1.1" strokeLinecap="round" style={{ stroke: 'var(--tl-line-3)' }} />
        <path d="M673.28 307.03H674.36M794.65 307.03H793.57M679.78 307.03H681.95M687.37 307.03H689.53M694.95 307.03H697.12M702.54 307.03H704.7M710.12 307.03H712.29M717.71 307.03H719.88M725.3 307.03H727.46M732.88 307.03H735.05M740.47 307.03H742.63M748.05 307.03H750.22M755.64 307.03H757.81M763.23 307.03H765.39M770.81 307.03H772.98M778.4 307.03H780.57M785.99 307.03H788.15" strokeWidth="1.1" strokeLinecap="round" style={{ stroke: 'var(--tl-line-3)' }} />
        <path d="M667.76 301.52L678.79 312.55M678.79 301.52L667.76 312.55" strokeWidth="1.1" strokeLinecap="round" style={{ stroke: 'var(--tl-c24)' }} />
        <rect x="90.66" y="83.03" width="147.14" height="28.69" rx="14.34" style={{ fill: 'var(--tl-ground)' }} />
        <rect x="91.21" y="83.59" width="146.03" height="27.59" rx="13.79" strokeWidth="1.1" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M107.76 97.79L109 99.03L111.07 96.14M109.41 92.26C108.23 93.38 106.62 94.07 104.86 94.07C104.83 94.07 104.81 94.07 104.78 94.07C104.56 94.72 104.45 95.42 104.45 96.14C104.45 99.22 106.56 101.81 109.41 102.55C112.27 101.81 114.38 99.22 114.38 96.14C114.38 95.42 114.26 94.72 114.05 94.07C114.02 94.07 113.99 94.07 113.97 94.07C112.2 94.07 110.6 93.38 109.41 92.26Z" strokeWidth="0.83" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-green)' }} />
        <text x="122.66" y="102.4" fontSize="13.24" style={{ fill: 'var(--tl-ink)' }}>On your servers</text>
        <g style={{ filter: 'var(--tl-dk, url(#t03d-filter0_di)) var(--tl-lt, url(#t03l-filter0_dd))' }}>
          <rect x="99.48" y="179.03" width="220.69" height="110.34" rx="11.03" fill="url(#t03-paint1_linear)" />
          <rect x="100.03" y="179.59" width="219.59" height="109.24" rx="10.48" strokeWidth="1.1" style={{ stroke: 'var(--tl-line)' }} />
          <path d="M124.17 202.55V200.86C124.17 199.66 123.2 198.69 122 198.69H121.03C120.64 198.69 120.31 198.37 120.31 197.97V197C120.31 195.8 119.34 194.83 118.14 194.83H116.93M116.93 203.03H121.76M116.93 204.97H119.34M118.38 194.83H115.24C114.84 194.83 114.52 195.15 114.52 195.55V206.66C114.52 207.06 114.84 207.38 115.24 207.38H123.45C123.85 207.38 124.17 207.06 124.17 206.66V200.62C124.17 197.42 121.58 194.83 118.38 194.83Z" strokeWidth="0.97" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
          <text x="135.9" y="206.1" fontSize="13.24" style={{ fill: 'var(--tl-c25)' }}>INV-4471.pdf</text>
          <text x="293.03" y="204.8" fontSize="12.14" className="m" style={{ fill: 'var(--tl-c8)' }}>p2</text>
          <path d="M113.79 239.03H124.9M113.79 239.03C113.39 239.03 113.07 238.71 113.07 238.31M113.79 239.03H118.62C119.02 239.03 119.34 238.71 119.34 238.31M113.07 238.31V230.1M113.07 238.31V237.34C113.07 236.94 113.39 236.62 113.79 236.62M125.62 238.31V230.1M125.62 238.31C125.62 238.71 125.3 239.03 124.9 239.03M125.62 238.31V237.34C125.62 236.94 125.3 236.62 124.9 236.62M124.9 239.03H120.07C119.67 239.03 119.34 238.71 119.34 238.31M125.62 230.1C125.62 229.7 125.3 229.38 124.9 229.38H113.79C113.39 229.38 113.07 229.7 113.07 230.1M125.62 230.1V231.07C125.62 231.47 125.3 231.79 124.9 231.79M113.07 230.1V231.07C113.07 231.47 113.39 231.79 113.79 231.79M113.79 231.79H124.9M113.79 231.79H118.62C119.02 231.79 119.34 232.12 119.34 232.52M113.79 231.79C113.39 231.79 113.07 232.12 113.07 232.52V233.48C113.07 233.88 113.39 234.21 113.79 234.21M124.9 231.79H120.07C119.67 231.79 119.34 232.12 119.34 232.52M124.9 231.79C125.3 231.79 125.62 232.12 125.62 232.52V233.48C125.62 233.88 125.3 234.21 124.9 234.21M113.79 234.21H118.62M113.79 234.21C113.39 234.21 113.07 234.53 113.07 234.93V235.9C113.07 236.3 113.39 236.62 113.79 236.62M119.34 233.48V232.52M119.34 233.48C119.34 233.88 119.02 234.21 118.62 234.21M119.34 233.48C119.34 233.88 119.67 234.21 120.07 234.21M118.62 234.21C119.02 234.21 119.34 234.53 119.34 234.93M120.07 234.21H124.9M120.07 234.21C119.67 234.21 119.34 234.53 119.34 234.93M124.9 234.21C125.3 234.21 125.62 234.53 125.62 234.93V235.9C125.62 236.3 125.3 236.62 124.9 236.62M113.79 236.62H118.62M119.34 235.9V234.93M119.34 235.9C119.34 236.3 119.02 236.62 118.62 236.62M119.34 235.9C119.34 236.3 119.67 236.62 120.07 236.62M118.62 236.62C119.02 236.62 119.34 236.94 119.34 237.34M119.34 238.31V237.34M119.34 237.34C119.34 236.94 119.67 236.62 120.07 236.62M120.07 236.62H124.9" strokeWidth="0.97" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
          <text x="135.9" y="239.2" fontSize="13.24" style={{ fill: 'var(--tl-c25)' }}>Q3 ledger.xlsx</text>
          <text x="293.03" y="238.7" fontSize="12.14" className="m" style={{ fill: 'var(--tl-c8)' }}>14</text>
          <path d="M119.34 261.52V272.62M119.34 272.62C118.4 272.62 117.49 272.79 116.65 273.1M119.34 272.62C120.29 272.62 121.2 272.79 122.04 273.1M125.62 263.12C124.98 262.99 124.34 262.88 123.69 262.79C122.27 262.59 120.82 262.48 119.34 262.48C117.87 262.48 116.42 262.59 115 262.79M123.69 262.79L125.38 269.69C125.45 270.01 125.31 270.35 125 270.46C124.59 270.61 124.15 270.69 123.69 270.69C123.23 270.69 122.79 270.61 122.38 270.46C122.07 270.35 121.92 270.01 122 269.69L123.69 262.79ZM113.07 263.12C113.71 262.99 114.35 262.88 115 262.79M115 262.79L116.69 269.69C116.77 270.01 116.62 270.35 116.31 270.46C115.9 270.61 115.46 270.69 115 270.69C114.54 270.69 114.1 270.61 113.69 270.46C113.38 270.35 113.23 270.01 113.31 269.69L115 262.79Z" strokeWidth="0.97" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
          <text x="135.9" y="272.3" fontSize="13.24" style={{ fill: 'var(--tl-c25)' }}>Uline contract</text>
          <text x="293.03" y="271" fontSize="12.14" className="m" style={{ fill: 'var(--tl-c8)' }}>p9</text>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t03d-filter1_di)) var(--tl-lt, url(#t03l-filter1_dd))' }}>
          <rect x="99.48" y="384.28" width="220.69" height="48.55" rx="11.03" fill="url(#t03-paint2_linear)" />
          <rect x="100.03" y="384.83" width="219.59" height="47.45" rx="10.48" strokeWidth="1.1" style={{ stroke: 'var(--tl-line)' }} />
          <g clipPath="url(#t03-clip1)">
            <rect x="113.83" y="397.52" width="22.07" height="22.07" rx="11.03" fill="url(#t03-pattern0)" />
            <rect x="114.38" y="398.07" width="20.97" height="20.97" rx="10.48" strokeWidth="1.1" style={{ stroke: 'var(--tl-c4)' }} />
            <rect x="131.48" y="397.52" width="22.07" height="22.07" rx="11.03" fill="url(#t03-pattern1)" />
            <rect x="132.03" y="398.07" width="20.97" height="20.97" rx="10.48" strokeWidth="1.1" style={{ stroke: 'var(--tl-c4)' }} />
            <rect x="149.14" y="397.52" width="22.07" height="22.07" rx="11.03" fill="url(#t03-pattern2)" />
            <rect x="149.69" y="398.07" width="20.97" height="20.97" rx="10.48" strokeWidth="1.1" style={{ stroke: 'var(--tl-c4)' }} />
            <rect x="166.79" y="397.52" width="22.07" height="22.07" rx="11.03" fill="url(#t03-pattern3)" />
            <rect x="167.34" y="398.07" width="20.97" height="20.97" rx="10.48" strokeWidth="1.1" style={{ stroke: 'var(--tl-c4)' }} />
          </g>
          <text x="281.83" y="412.7" fontSize="13.24" className="m" style={{ fill: 'var(--tl-ink-3)' }}>200</text>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t03d-filter2_di)) var(--tl-lt, url(#t03l-filter2_dd))' }}>
          <rect x="430.52" y="258.48" width="176.55" height="101.79" rx="11.03" fill="url(#t03-paint3_linear)" />
          <rect x="431.07" y="259.04" width="175.45" height="100.69" rx="10.48" strokeWidth="1.1" style={{ stroke: 'var(--tl-c3)' }} />
          <g clipPath="url(#t03-clip2)">
            <path d="M458.86 286.21V286.06C458.86 285.84 458.84 285.61 458.79 285.4L457.32 279.19C457.09 278.21 456.22 277.52 455.21 277.52H449.96C448.95 277.52 448.08 278.21 447.85 279.19L446.39 285.4C446.34 285.61 446.31 285.84 446.31 286.06V286.21M458.86 286.21C458.86 287.27 458 288.14 456.93 288.14H448.24C447.18 288.14 446.31 287.27 446.31 286.21M458.86 286.21C458.86 285.14 458 284.28 456.93 284.28H448.24C447.18 284.28 446.31 285.14 446.31 286.21M456.93 286.21H456.94V286.21H456.93V286.21ZM455 286.21H455V286.21H455V286.21Z" strokeWidth="0.97" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c11)' }} />
            <text x="469.14" y="286.9" fontSize="13.24" className="m" style={{ fill: 'var(--tl-ink)' }}>ops-01</text>
            <circle cx="589.41" cy="282.83" r="3.31" style={{ fill: 'var(--tl-green)' }} />
          </g>
          <g clipPath="url(#t03-clip3)">
            <rect x="444.86" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="449.28" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="453.69" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="458.1" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="462.52" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="466.93" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="471.35" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="475.76" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="480.17" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="484.59" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="489" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="493.41" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="497.83" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="502.24" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="506.65" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-ink-soft)' }} />
            <rect x="511.07" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-c1)' }} />
            <rect x="515.48" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-c1)' }} />
            <rect x="519.9" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-c1)' }} />
            <rect x="524.31" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-c1)' }} />
            <rect x="528.72" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-c1)' }} />
            <rect x="533.14" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-c1)' }} />
            <rect x="537.55" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-c1)' }} />
            <rect x="541.97" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-c1)' }} />
            <rect x="546.38" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-c1)' }} />
            <rect x="550.79" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-c1)' }} />
            <rect x="555.21" y="303.86" width="2.21" height="11.03" rx="1.1" style={{ fill: 'var(--tl-c1)' }} />
          </g>
          <text x="444.86" y="340.9" fontSize="13.24" style={{ fill: 'var(--tl-c2)' }}>Business pack</text>
        </g>
        <rect x="801.83" y="292.14" width="101.24" height="29.79" rx="14.9" strokeWidth="1.1" strokeDasharray="3.31 4.41" style={{ stroke: 'var(--tl-line-3)' }} />
        <path d="M817.76 311.86C816.16 311.86 814.86 310.56 814.86 308.96C814.86 307.68 815.7 306.6 816.85 306.21C816.81 306.01 816.79 305.8 816.79 305.59C816.79 303.72 818.31 302.21 820.17 302.21C821.74 302.21 823.05 303.27 823.44 304.71C823.63 304.65 823.83 304.62 824.03 304.62C825.1 304.62 825.97 305.49 825.97 306.55C825.97 306.78 825.93 306.99 825.86 307.19C826.77 307.54 827.41 308.42 827.41 309.45C827.41 310.78 826.33 311.86 825 311.86H817.76Z" strokeWidth="0.97" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c27)' }} />
        <text x="835.48" y="312" fontSize="13.24" style={{ fill: 'var(--tl-c2)' }}>Public AI</text>
        <text x="690.93" y="334.3" fontSize="12.14" className="m" style={{ fill: 'var(--tl-ink-3)' }}>0 calls out</text>
      </g>
      <defs>
        <clipPath id="t03-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <filter id="t03d-filter0_di" x="73" y="163.59" width="273.65" height="163.31" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="11.03" />
          <feGaussianBlur stdDeviation="13.24" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t03l-filter0_dd" x="83.48" y="169.03" width="252.69" height="142.34" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t03-paint1_linear" x1="209.83" y1="179.03" x2="209.83" y2="289.38" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <filter id="t03d-filter1_di" x="73" y="368.83" width="273.65" height="101.52" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="11.03" />
          <feGaussianBlur stdDeviation="13.24" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t03l-filter1_dd" x="83.48" y="374.28" width="252.69" height="80.55" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t03-paint2_linear" x1="209.83" y1="384.28" x2="209.83" y2="432.83" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t03-clip1">
          <rect width="75.03" height="22.07" fill="white" transform="translate(113.83 397.52)" />
        </clipPath>
        <pattern id="t03-pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t03-image0" transform="scale(0.00390625)" />
        </pattern>
        <pattern id="t03-pattern1" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t03-image1" transform="scale(0.00390625)" />
        </pattern>
        <pattern id="t03-pattern2" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t03-image2" transform="scale(0.00390625)" />
        </pattern>
        <pattern id="t03-pattern3" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t03-image3" transform="scale(0.00390625)" />
        </pattern>
        <filter id="t03d-filter2_di" x="404.03" y="243.03" width="229.52" height="154.76" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="11.03" />
          <feGaussianBlur stdDeviation="13.24" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t03l-filter2_dd" x="414.52" y="248.48" width="208.55" height="133.79" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t03-paint3_linear" x1="518.79" y1="258.48" x2="518.79" y2="360.28" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t03-clip2">
          <rect width="147.86" height="20" fill="white" transform="translate(444.86 272.83)" />
        </clipPath>
        <clipPath id="t03-clip3">
          <rect width="112.55" height="11.03" fill="white" transform="translate(444.86 303.86)" />
        </clipPath>
        <image id="t03-image0" width="256" height="256" href="/projects/telemetric/avatar-adde37f4.webp" preserveAspectRatio="none" />
        <image id="t03-image1" width="256" height="256" href="/projects/telemetric/avatar-d60d4bc5.webp" preserveAspectRatio="none" />
        <image id="t03-image2" width="256" height="256" href="/projects/telemetric/avatar-0044b564.webp" preserveAspectRatio="none" />
        <image id="t03-image3" width="256" height="256" href="/projects/telemetric/avatar-878f6e9c.webp" preserveAspectRatio="none" />
      </defs>
    </Tile>
  )
}

/** 04 A form, or a conversation */
export function ArtFormOrConversation({ label }: { label: string }) {
  return (
    <Tile label={label} box="31 109 897 397">
      <g clipPath="url(#t04-clip0)">
        <g opacity="0.75" clipPath="url(#t04-clip1)">
          <g clipPath="url(#t04-clip2)">
            <text x="55.72" y="192.8" fontSize="11.96" className="m" style={{ fill: 'var(--tl-ink-4)' }}>model_id</text>
            <rect x="219.34" y="175.76" width="161.99" height="27.18" rx="5.98" strokeWidth="1.09" style={{ stroke: 'var(--tl-c5)' }} />
          </g>
          <g clipPath="url(#t04-clip3)">
            <text x="55.72" y="236.3" fontSize="11.96" className="m" style={{ fill: 'var(--tl-ink-4)' }}>quantization</text>
            <rect x="219.34" y="219.25" width="161.99" height="27.18" rx="5.98" strokeWidth="1.09" style={{ stroke: 'var(--tl-c5)' }} />
          </g>
          <g clipPath="url(#t04-clip4)">
            <text x="55.72" y="279.8" fontSize="11.96" className="m" style={{ fill: 'var(--tl-ink-4)' }}>context_length</text>
            <rect x="219.34" y="262.73" width="161.99" height="27.18" rx="5.98" strokeWidth="1.09" style={{ stroke: 'var(--tl-c5)' }} />
          </g>
          <g clipPath="url(#t04-clip5)">
            <text x="55.72" y="323.5" fontSize="11.96" className="m" style={{ fill: 'var(--tl-ink-4)' }}>gpu_layers</text>
            <rect x="219.34" y="306.22" width="161.99" height="27.18" rx="5.98" strokeWidth="1.09" style={{ stroke: 'var(--tl-c5)' }} />
          </g>
          <g clipPath="url(#t04-clip6)">
            <text x="55.72" y="366.9" fontSize="11.96" className="m" style={{ fill: 'var(--tl-ink-4)' }}>embedding_model</text>
            <rect x="219.34" y="349.71" width="161.99" height="27.18" rx="5.98" strokeWidth="1.09" style={{ stroke: 'var(--tl-c5)' }} />
          </g>
          <g clipPath="url(#t04-clip7)">
            <text x="55.72" y="410.3" fontSize="11.96" className="m" style={{ fill: 'var(--tl-ink-4)' }}>vector_store</text>
            <rect x="219.34" y="393.19" width="161.99" height="27.18" rx="5.98" strokeWidth="1.09" style={{ stroke: 'var(--tl-c5)' }} />
          </g>
        </g>
        <path d="M473.6 302.55L477 299.15L473.6 295.76M477 299.15H460.69" strokeWidth="1.36" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c31)' }} />
        <g clipPath="url(#t04-clip8)">
          <g style={{ filter: 'var(--tl-dk, url(#t04d-filter0_di)) var(--tl-lt, url(#t04l-filter0_dd))' }}>
            <rect x="555.82" y="129.55" width="347.9" height="93.75" rx="10.87" fill="url(#t04-paint1_linear)" />
            <rect x="556.36" y="130.1" width="346.81" height="92.67" rx="10.33" strokeWidth="1.09" style={{ stroke: 'var(--tl-line)' }} />
            <g clipPath="url(#t04-clip9)">
              <text x="572.13" y="161.9" fontSize="14.13" className="b" style={{ fill: 'var(--tl-ink)' }}>How many people will use it?</text>
              <path d="M879.8 163.38C883.4 163.38 886.32 160.46 886.32 156.86C886.32 153.26 883.4 150.34 879.8 150.34C876.2 150.34 873.28 153.26 873.28 156.86C873.28 160.46 876.2 163.38 879.8 163.38Z" style={{ fill: 'var(--tl-green)' }} />
              <path d="M876.81 157.13L878.88 159.2L882.79 154.85" strokeWidth="1.63" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
            </g>
            <g clipPath="url(#t04-clip10)">
              <rect x="572.13" y="178.73" width="87.57" height="28.27" rx="6.52" style={{ fill: 'var(--tl-c17)' }} />
              <rect x="572.67" y="179.28" width="86.48" height="27.18" rx="5.98" strokeWidth="1.09" style={{ stroke: 'var(--tl-line)' }} />
              <text x="581.91" y="196.9" fontSize="13.05" style={{ fill: 'var(--tl-c14)' }}>About 200</text>
              <text x="666.22" y="196.4" fontSize="11.96" className="m" style={{ fill: 'var(--tl-c8)' }}>from sign-in</text>
            </g>
          </g>
          <g style={{ filter: 'var(--tl-dk, url(#t04d-filter1_di)) var(--tl-lt, url(#t04l-filter1_dd))' }}>
            <rect x="555.82" y="236.35" width="347.9" height="93.75" rx="10.87" fill="url(#t04-paint2_linear)" />
            <rect x="556.36" y="236.9" width="346.81" height="92.67" rx="10.33" strokeWidth="1.09" style={{ stroke: 'var(--tl-line)' }} />
            <g clipPath="url(#t04-clip11)">
              <text x="572.13" y="268.7" fontSize="14.13" className="b" style={{ fill: 'var(--tl-ink)' }}>What will they do most?</text>
              <path d="M879.8 270.19C883.4 270.19 886.32 267.26 886.32 263.66C886.32 260.06 883.4 257.14 879.8 257.14C876.2 257.14 873.28 260.06 873.28 263.66C873.28 267.26 876.2 270.19 879.8 270.19Z" style={{ fill: 'var(--tl-green)' }} />
              <path d="M876.81 263.93L878.88 266L882.79 261.65" strokeWidth="1.63" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
            </g>
            <g clipPath="url(#t04-clip12)">
              <rect x="572.13" y="285.53" width="114.14" height="28.27" rx="6.52" style={{ fill: 'var(--tl-c17)' }} />
              <rect x="572.67" y="286.08" width="113.05" height="27.18" rx="5.98" strokeWidth="1.09" style={{ stroke: 'var(--tl-line)' }} />
              <g clipPath="url(#t04-clip13)">
                <path d="M592.51 300.89V299.46C592.51 298.45 591.69 297.63 590.68 297.63H589.86C589.52 297.63 589.25 297.35 589.25 297.02V296.2C589.25 295.19 588.43 294.37 587.42 294.37H586.4M586.4 301.3H590.48M586.4 302.93H588.44M587.62 294.37H584.97C584.63 294.37 584.36 294.64 584.36 294.98V304.36C584.36 304.69 584.63 304.97 584.97 304.97H591.9C592.24 304.97 592.51 304.69 592.51 304.36V299.26C592.51 296.56 590.32 294.37 587.62 294.37Z" strokeWidth="0.82" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
              </g>
              <text x="601.48" y="303.7" fontSize="13.05" style={{ fill: 'var(--tl-c14)' }}>Documents</text>
              <rect x="692.79" y="285.53" width="73.14" height="28.27" rx="6.52" style={{ fill: 'var(--tl-c17)' }} />
              <rect x="693.33" y="286.08" width="72.05" height="27.18" rx="5.98" strokeWidth="1.09" style={{ stroke: 'var(--tl-line)' }} />
              <path d="M714.4 296.81V302.52C714.4 303.2 713.85 303.74 713.17 303.74H705.02C704.35 303.74 703.8 303.2 703.8 302.52V296.81M714.4 296.81C714.4 296.14 713.85 295.59 713.17 295.59H705.02C704.35 295.59 703.8 296.14 703.8 296.81M714.4 296.81V296.94C714.4 297.37 714.18 297.76 713.82 297.99L709.74 300.5C709.35 300.74 708.85 300.74 708.46 300.5L704.38 297.99C704.02 297.76 703.8 297.37 703.8 296.94V296.81" strokeWidth="0.82" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
              <text x="722.14" y="303.7" fontSize="13.05" style={{ fill: 'var(--tl-c14)' }}>Email</text>
            </g>
          </g>
          <g style={{ filter: 'var(--tl-dk, url(#t04d-filter2_di)) var(--tl-lt, url(#t04l-filter2_dd))' }}>
            <rect x="555.82" y="343.15" width="347.9" height="127.97" rx="10.87" style={{ fill: 'var(--tl-c29)' }} />
            <rect x="556.36" y="343.7" width="346.81" height="126.89" rx="10.33" strokeWidth="1.09" style={{ stroke: 'var(--tl-c20)' }} />
            <g clipPath="url(#t04-clip14)">
              <text x="572.13" y="375.5" fontSize="14.13" className="b" style={{ fill: 'var(--tl-ink)' }}>This server fits about 60 at once</text>
              <path d="M885.98 373.79V373.65C885.98 373.43 885.96 373.21 885.91 372.99L884.47 366.88C884.24 365.91 883.38 365.23 882.38 365.23H877.21C876.22 365.23 875.36 365.91 875.13 366.88L873.69 372.99C873.64 373.21 873.62 373.43 873.62 373.65V373.79M885.98 373.79C885.98 374.84 885.13 375.69 884.08 375.69H875.52C874.47 375.69 873.62 374.84 873.62 373.79M885.98 373.79C885.98 372.74 885.13 371.89 884.08 371.89H875.52C874.47 371.89 873.62 372.74 873.62 373.79M884.08 373.79H884.09V373.8H884.08V373.79ZM882.18 373.79H882.18V373.8H882.18V373.79Z" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
            </g>
            <g clipPath="url(#t04-clip15)">
              <g clipPath="url(#t04-clip16)">
                <rect x="572.13" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="576.48" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="580.83" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="585.17" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="589.52" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="593.87" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="598.22" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="602.57" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="606.92" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="611.27" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="615.62" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="619.96" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="624.31" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="628.66" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="633.01" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="637.36" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="641.71" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="646.06" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="650.4" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="654.75" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="659.1" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="663.45" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="667.8" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="672.15" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-ink-soft)' }} />
                <rect x="676.5" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="680.85" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="685.2" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="689.54" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="693.89" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="698.24" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="702.59" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="706.94" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="711.29" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="715.64" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="719.99" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="724.33" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="728.68" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="733.03" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="737.38" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
                <rect x="741.73" y="398.57" width="2.17" height="10.87" rx="1.09" style={{ fill: 'var(--tl-c1)' }} />
              </g>
              <text x="872.41" y="407.7" fontSize="11.96" className="m" style={{ fill: 'var(--tl-c32)' }}>60</text>
            </g>
            <g clipPath="url(#t04-clip17)">
              <rect x="572.13" y="426.55" width="132.14" height="28.27" rx="6.52" style={{ fill: 'var(--tl-c17)' }} />
              <rect x="572.67" y="427.1" width="131.05" height="27.18" rx="5.98" strokeWidth="1.09" style={{ stroke: 'var(--tl-line)' }} />
              <g clipPath="url(#t04-clip18)">
                <path d="M588.44 445.99L583.54 443.13V438.24L588.44 435.39L593.33 438.24V443.13L588.44 445.99ZM593.33 438.24L588.44 441.1M583.54 438.24L588.44 441.1M588.44 441.1V445.99" strokeWidth="0.82" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
              </g>
              <text x="601.48" y="444.9" fontSize="13.05" style={{ fill: 'var(--tl-c14)' }}>Business pack</text>
              <text x="710.79" y="444.7" fontSize="13.05" style={{ fill: 'var(--tl-ink-4)' }}>room for documents</text>
            </g>
          </g>
        </g>
      </g>
      <defs>
        <clipPath id="t04-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <clipPath id="t04-clip1">
          <rect width="326.15" height="245.7" fill="white" transform="translate(55.72 175.22)" />
        </clipPath>
        <clipPath id="t04-clip2">
          <rect width="326.15" height="28.27" fill="white" transform="translate(55.72 175.22)" />
        </clipPath>
        <clipPath id="t04-clip3">
          <rect width="326.15" height="28.27" fill="white" transform="translate(55.72 218.7)" />
        </clipPath>
        <clipPath id="t04-clip4">
          <rect width="326.15" height="28.27" fill="white" transform="translate(55.72 262.19)" />
        </clipPath>
        <clipPath id="t04-clip5">
          <rect width="326.15" height="28.27" fill="white" transform="translate(55.72 305.68)" />
        </clipPath>
        <clipPath id="t04-clip6">
          <rect width="326.15" height="28.27" fill="white" transform="translate(55.72 349.16)" />
        </clipPath>
        <clipPath id="t04-clip7">
          <rect width="326.15" height="28.27" fill="white" transform="translate(55.72 392.65)" />
        </clipPath>
        <clipPath id="t04-clip8">
          <rect width="347.9" height="341.57" fill="white" transform="translate(555.82 129.55)" />
        </clipPath>
        <filter id="t04d-filter0_di" x="529.73" y="114.33" width="400.08" height="145.94" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10.87" />
          <feGaussianBlur stdDeviation="13.05" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.09" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t04l-filter0_dd" x="539.82" y="119.55" width="379.9" height="125.75" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t04-paint1_linear" x1="729.77" y1="129.55" x2="729.77" y2="223.31" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t04-clip9">
          <rect width="315.28" height="22" fill="white" transform="translate(572.13 145.86)" />
        </clipPath>
        <clipPath id="t04-clip10">
          <rect width="181.09" height="28.27" fill="white" transform="translate(572.13 178.73)" />
        </clipPath>
        <filter id="t04d-filter1_di" x="529.73" y="221.13" width="400.08" height="145.94" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10.87" />
          <feGaussianBlur stdDeviation="13.05" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.09" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t04l-filter1_dd" x="539.82" y="226.35" width="379.9" height="125.75" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t04-paint2_linear" x1="729.77" y1="236.35" x2="729.77" y2="330.11" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t04-clip11">
          <rect width="315.28" height="22" fill="white" transform="translate(572.13 252.66)" />
        </clipPath>
        <clipPath id="t04-clip12">
          <rect width="193.8" height="28.27" fill="white" transform="translate(572.13 285.53)" />
        </clipPath>
        <clipPath id="t04-clip13">
          <rect width="13.05" height="13.05" fill="white" transform="translate(581.91 293.14)" />
        </clipPath>
        <filter id="t04d-filter2_di" x="529.73" y="327.93" width="400.08" height="180.16" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10.87" />
          <feGaussianBlur stdDeviation="13.05" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.09" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t04l-filter2_dd" x="539.82" y="333.15" width="379.9" height="159.97" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <clipPath id="t04-clip14">
          <rect width="315.28" height="22" fill="white" transform="translate(572.13 359.46)" />
        </clipPath>
        <clipPath id="t04-clip15">
          <rect width="315.28" height="19" fill="white" transform="translate(572.13 394.51)" />
        </clipPath>
        <clipPath id="t04-clip16">
          <rect width="171.77" height="10.87" fill="white" transform="translate(572.13 398.57)" />
        </clipPath>
        <clipPath id="t04-clip17">
          <rect width="270.66" height="28.27" fill="white" transform="translate(572.13 426.55)" />
        </clipPath>
        <clipPath id="t04-clip18">
          <rect width="13.05" height="13.05" fill="white" transform="translate(581.91 434.16)" />
        </clipPath>
      </defs>
    </Tile>
  )
}

/** 05 A starting point */
export function ArtStartingPoint({ label }: { label: string }) {
  return (
    <Tile label={label} box="92 82 777 452">
      <g clipPath="url(#t05-clip0)">
        <path d="M207 143.8C207 144.24 207 144.68 207.01 145.12M285 305C285 304.56 285 304.12 284.99 303.68M207.16 150.25C207.21 151.11 207.26 151.97 207.32 152.81M207.81 157.9C207.91 158.77 208.02 159.63 208.15 160.47M209 165.51C209.17 166.36 209.34 167.21 209.53 168.05M210.79 173.01C211.02 173.84 211.26 174.66 211.52 175.47M213.19 180.33C213.49 181.13 213.8 181.92 214.12 182.7M216.2 187.4C216.57 188.18 216.96 188.94 217.34 189.7M219.81 194.2C220.24 194.94 220.68 195.68 221.13 196.4M223.94 200.7C224.42 201.41 224.91 202.1 225.41 202.79M228.5 206.89C229.03 207.57 229.57 208.24 230.11 208.9M233.41 212.83C233.97 213.47 234.54 214.12 235.1 214.75M238.56 218.55C239.15 219.18 239.73 219.8 240.32 220.42M243.86 224.14C244.46 224.75 245.05 225.37 245.65 225.98M249.22 229.67C249.81 230.29 250.4 230.91 251 231.52M254.53 235.25C255.11 235.87 255.69 236.5 256.27 237.13M259.7 240.95C260.27 241.59 260.83 242.24 261.38 242.89M264.64 246.86C265.17 247.53 265.7 248.2 266.21 248.88M269.23 253.04C269.71 253.74 270.19 254.45 270.66 255.17M273.36 259.53C273.79 260.27 274.2 261.02 274.61 261.77M276.93 266.35C277.29 267.12 277.64 267.91 277.98 268.7M279.86 273.48C280.15 274.27 280.42 275.08 280.68 275.89M282.11 280.82C282.32 281.64 282.52 282.47 282.71 283.31M283.69 288.34C283.83 289.19 283.96 290.05 284.08 290.91M284.63 295.99C284.7 296.84 284.77 297.7 284.82 298.57" strokeWidth="1.3" strokeLinecap="round" style={{ stroke: 'var(--tl-c19)' }} />
        <path d="M480 143.8V145.08M480 305V303.72M480 150.2V152.76M480 157.87V160.43M480 165.55V168.11M480 173.22V175.78M480 180.9V183.46M480 188.58V191.14M480 196.25V198.81M480 203.93V206.49M480 211.61V214.16M480 219.28V221.84M480 226.96V229.52M480 234.63V237.19M480 242.31V244.87M480 249.99V252.55M480 257.66V260.22M480 265.34V267.9M480 273.02V275.57M480 280.69V283.25M480 288.37V290.93M480 296.05V298.6" strokeWidth="1.3" strokeLinecap="round" style={{ stroke: 'var(--tl-c19)' }} />
        <path d="M753 143.8C753 144.24 753 144.68 752.99 145.12M675 305C675 304.56 675 304.12 675.01 303.68M675.18 298.57C675.23 297.7 675.29 296.84 675.37 295.99M675.92 290.91C676.04 290.05 676.17 289.19 676.31 288.34M677.29 283.31C677.48 282.47 677.68 281.64 677.89 280.82M679.32 275.89C679.58 275.08 679.85 274.27 680.14 273.48M682.02 268.7C682.36 267.91 682.71 267.12 683.08 266.35M685.39 261.77C685.8 261.02 686.21 260.27 686.64 259.53M689.34 255.17C689.81 254.45 690.28 253.74 690.77 253.04M693.78 248.88C694.3 248.2 694.83 247.53 695.36 246.86M698.62 242.89C699.17 242.24 699.73 241.59 700.3 240.95M703.73 237.13C704.3 236.5 704.89 235.87 705.47 235.25M709 231.52C709.6 230.91 710.19 230.29 710.78 229.67M714.36 225.98C714.95 225.37 715.54 224.75 716.14 224.14M719.68 220.42C720.27 219.8 720.85 219.18 721.44 218.55M724.89 214.75C725.46 214.12 726.03 213.47 726.59 212.83M729.89 208.9C730.43 208.24 730.97 207.57 731.5 206.89M734.59 202.79C735.09 202.1 735.58 201.41 736.06 200.7M738.87 196.4C739.32 195.68 739.76 194.94 740.19 194.2M742.65 189.7C743.04 188.94 743.42 188.18 743.8 187.4M745.88 182.7C746.2 181.92 746.51 181.13 746.81 180.33M748.48 175.47C748.74 174.66 748.98 173.84 749.21 173.01M750.47 168.05C750.65 167.21 750.83 166.36 751 165.51M751.86 160.47C751.98 159.63 752.09 158.77 752.19 157.9M752.68 152.81C752.74 151.97 752.79 151.11 752.84 150.25" strokeWidth="1.3" strokeLinecap="round" style={{ stroke: 'var(--tl-c19)' }} />
        <g style={{ filter: 'var(--tl-dk, url(#t05d-filter0_i))' }}>
          <rect x="125.1" y="102.2" width="164.2" height="41.6" rx="10.4" style={{ fill: 'var(--tl-card)' }} />
          <rect x="125.75" y="102.85" width="162.9" height="40.3" rx="9.75" strokeWidth="1.3" style={{ stroke: 'var(--tl-c12)' }} />
          <path d="M141.96 128.69H155.04M141.96 128.69C141.49 128.69 141.11 128.31 141.11 127.83M141.96 128.69H147.65C148.12 128.69 148.5 128.31 148.5 127.83M141.11 127.83V118.17M141.11 127.83V126.7C141.11 126.23 141.49 125.84 141.96 125.84M155.89 127.83V118.17M155.89 127.83C155.89 128.31 155.51 128.69 155.04 128.69M155.89 127.83V126.7C155.89 126.23 155.51 125.84 155.04 125.84M155.04 128.69H149.35C148.88 128.69 148.5 128.31 148.5 127.83M155.89 118.17C155.89 117.69 155.51 117.31 155.04 117.31H141.96C141.49 117.31 141.11 117.69 141.11 118.17M155.89 118.17V119.3C155.89 119.77 155.51 120.16 155.04 120.16M141.11 118.17V119.3C141.11 119.77 141.49 120.16 141.96 120.16M141.96 120.16H155.04M141.96 120.16H147.65C148.12 120.16 148.5 120.54 148.5 121.01M141.96 120.16C141.49 120.16 141.11 120.54 141.11 121.01V122.15C141.11 122.62 141.49 123 141.96 123M155.04 120.16H149.35C148.88 120.16 148.5 120.54 148.5 121.01M155.04 120.16C155.51 120.16 155.89 120.54 155.89 121.01V122.15C155.89 122.62 155.51 123 155.04 123M141.96 123H147.65M141.96 123C141.49 123 141.11 123.38 141.11 123.85V124.99C141.11 125.46 141.49 125.84 141.96 125.84M148.5 122.15V121.01M148.5 122.15C148.5 122.62 148.12 123 147.65 123M148.5 122.15C148.5 122.62 148.88 123 149.35 123M147.65 123C148.12 123 148.5 123.38 148.5 123.85M149.35 123H155.04M149.35 123C148.88 123 148.5 123.38 148.5 123.85M155.04 123C155.51 123 155.89 123.38 155.89 123.85V124.99C155.89 125.46 155.51 125.84 155.04 125.84M141.96 125.84H147.65M148.5 124.99V123.85M148.5 124.99C148.5 125.46 148.12 125.84 147.65 125.84M148.5 124.99C148.5 125.46 148.88 125.84 149.35 125.84M147.65 125.84C148.12 125.84 148.5 126.23 148.5 126.7M148.5 127.83V126.7M148.5 126.7C148.5 126.23 148.88 125.84 149.35 125.84M149.35 125.84H155.04" strokeWidth="1.14" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
          <text x="168" y="128" fontSize="15.6" style={{ fill: 'var(--tl-ink)' }}>Q3 ledger.xlsx</text>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t05d-filter1_i))' }}>
          <rect x="403.3" y="102.2" width="154.2" height="41.6" rx="10.4" style={{ fill: 'var(--tl-card)' }} />
          <rect x="403.95" y="102.85" width="152.9" height="40.3" rx="9.75" strokeWidth="1.3" style={{ stroke: 'var(--tl-c12)' }} />
          <path d="M432.39 124.71V122.72C432.39 121.3 431.24 120.16 429.83 120.16H428.69C428.22 120.16 427.84 119.77 427.84 119.3V118.17C427.84 116.75 426.69 115.61 425.28 115.61H423.86M423.86 125.28H429.54M423.86 127.55H426.7M425.56 115.61H421.87C421.39 115.61 421.01 115.99 421.01 116.46V129.54C421.01 130.01 421.39 130.39 421.87 130.39H431.53C432.01 130.39 432.39 130.01 432.39 129.54V122.43C432.39 118.66 429.33 115.61 425.56 115.61Z" strokeWidth="1.14" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
          <text x="446.2" y="128" fontSize="15.6" style={{ fill: 'var(--tl-ink)' }}>INV-4471.pdf</text>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t05d-filter2_i))' }}>
          <rect x="681.5" y="102.2" width="143.2" height="41.6" rx="10.4" style={{ fill: 'var(--tl-card)' }} />
          <rect x="682.15" y="102.85" width="141.9" height="40.3" rx="9.75" strokeWidth="1.3" style={{ stroke: 'var(--tl-c12)' }} />
          <path d="M710.59 124.71V122.72C710.59 121.3 709.44 120.16 708.03 120.16H706.89C706.42 120.16 706.04 119.77 706.04 119.3V118.17C706.04 116.75 704.89 115.61 703.48 115.61H702.06M703.76 115.61H700.07C699.59 115.61 699.21 115.99 699.21 116.46V129.54C699.21 130.01 699.59 130.39 700.07 130.39H709.73C710.21 130.39 710.59 130.01 710.59 129.54V122.43C710.59 118.66 707.53 115.61 703.76 115.61Z" strokeWidth="1.14" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
          <text x="724.4" y="128" fontSize="15.6" style={{ fill: 'var(--tl-ink)' }}>March note</text>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t05d-filter3_di)) var(--tl-lt, url(#t05l-filter0_dd))' }}>
          <rect x="116" y="305" width="728" height="194" rx="15.6" fill="url(#t05-paint1_linear)" />
          <rect x="116.65" y="305.65" width="726.7" height="192.7" rx="14.95" strokeWidth="1.3" style={{ stroke: 'var(--tl-line-2)' }} />
          <g clipPath="url(#t05-clip1)">
            <text x="140.7" y="351.7" fontSize="18.2" style={{ fill: 'var(--tl-ink-2)' }}>Explain what changed in</text>
            <rect x="367.1" y="330.1" width="124.9" height="31.2" rx="7.8" style={{ fill: 'var(--tl-c21)' }} />
            <rect x="367.75" y="330.75" width="123.6" height="29.9" rx="7.15" strokeWidth="1.3" style={{ stroke: 'var(--tl-line-2)' }} />
            <path d="M379.69 350.57H390.91M379.69 350.57C379.29 350.57 378.96 350.25 378.96 349.84M379.69 350.57H384.57C384.97 350.57 385.3 350.25 385.3 349.84M378.96 349.84V341.56M378.96 349.84V348.87C378.96 348.46 379.29 348.14 379.69 348.14M391.64 349.84V341.56M391.64 349.84C391.64 350.25 391.31 350.57 390.91 350.57M391.64 349.84V348.87C391.64 348.46 391.31 348.14 390.91 348.14M390.91 350.57H386.03C385.63 350.57 385.3 350.25 385.3 349.84M391.64 341.56C391.64 341.15 391.31 340.82 390.91 340.82H379.69C379.29 340.82 378.96 341.15 378.96 341.56M391.64 341.56V342.53C391.64 342.94 391.31 343.26 390.91 343.26M378.96 341.56V342.53C378.96 342.94 379.29 343.26 379.69 343.26M379.69 343.26H390.91M379.69 343.26H384.57C384.97 343.26 385.3 343.59 385.3 343.99M379.69 343.26C379.29 343.26 378.96 343.59 378.96 343.99V344.97C378.96 345.37 379.29 345.7 379.69 345.7M390.91 343.26H386.03C385.63 343.26 385.3 343.59 385.3 343.99M390.91 343.26C391.31 343.26 391.64 343.59 391.64 343.99V344.97C391.64 345.37 391.31 345.7 390.91 345.7M379.69 345.7H384.57M379.69 345.7C379.29 345.7 378.96 346.03 378.96 346.43V347.41C378.96 347.81 379.29 348.14 379.69 348.14M385.3 344.97V343.99M385.3 344.97C385.3 345.37 384.97 345.7 384.57 345.7M385.3 344.97C385.3 345.37 385.63 345.7 386.03 345.7M384.57 345.7C384.97 345.7 385.3 346.03 385.3 346.43M386.03 345.7H390.91M386.03 345.7C385.63 345.7 385.3 346.03 385.3 346.43M390.91 345.7C391.31 345.7 391.64 346.03 391.64 346.43V347.41C391.64 347.81 391.31 348.14 390.91 348.14M379.69 348.14H384.57M385.3 347.41V346.43M385.3 347.41C385.3 347.81 384.97 348.14 384.57 348.14M385.3 347.41C385.3 347.81 385.63 348.14 386.03 348.14M384.57 348.14C384.97 348.14 385.3 348.46 385.3 348.87M385.3 349.84V348.87M385.3 348.87C385.3 348.46 385.63 348.14 386.03 348.14M386.03 348.14H390.91" strokeWidth="0.97" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c11)' }} />
            <text x="399.6" y="352" fontSize="16.9" style={{ fill: 'var(--tl-ink)' }}>Q3 ledger</text>
            <text x="502.4" y="351.7" fontSize="18.2" style={{ fill: 'var(--tl-ink-2)' }}>using</text>
            <rect x="561.8" y="330.1" width="115.9" height="31.2" rx="7.8" style={{ fill: 'var(--tl-c21)' }} />
            <rect x="562.45" y="330.75" width="114.6" height="29.9" rx="7.15" strokeWidth="1.3" style={{ stroke: 'var(--tl-line-2)' }} />
            <path d="M584.88 347.16V345.46C584.88 344.25 583.89 343.26 582.68 343.26H581.71C581.3 343.26 580.98 342.94 580.98 342.53V341.56C580.98 340.35 579.99 339.36 578.78 339.36H577.56M577.56 347.65H582.44M577.56 349.6H580M579.02 339.36H575.86C575.45 339.36 575.12 339.69 575.12 340.09V351.31C575.12 351.71 575.45 352.04 575.86 352.04H584.14C584.55 352.04 584.88 351.71 584.88 351.31V345.21C584.88 341.98 582.26 339.36 579.02 339.36Z" strokeWidth="0.97" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c11)' }} />
            <text x="594.3" y="351.7" fontSize="16.9" style={{ fill: 'var(--tl-ink)' }}>INV-4471</text>
          </g>
          <g clipPath="url(#t05-clip2)">
            <text x="140.7" y="394.1" fontSize="18.2" style={{ fill: 'var(--tl-ink-2)' }}>written like</text>
            <rect x="248.1" y="372.5" width="135.9" height="31.2" rx="7.8" style={{ fill: 'var(--tl-c21)' }} />
            <rect x="248.75" y="373.15" width="134.6" height="29.9" rx="7.15" strokeWidth="1.3" style={{ stroke: 'var(--tl-line-2)' }} />
            <path d="M271.18 389.56V387.86C271.18 386.64 270.19 385.66 268.98 385.66H268.01C267.6 385.66 267.27 385.33 267.27 384.93V383.96C267.27 382.75 266.29 381.76 265.08 381.76H263.86M265.32 381.76H262.16C261.75 381.76 261.43 382.09 261.43 382.49V393.71C261.43 394.11 261.75 394.44 262.16 394.44H270.44C270.85 394.44 271.18 394.11 271.18 393.71V387.61C271.18 384.38 268.56 381.76 265.32 381.76Z" strokeWidth="0.97" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c11)' }} />
            <text x="280.6" y="394.1" fontSize="16.9" style={{ fill: 'var(--tl-ink)' }}>March note</text>
            <rect x="394.4" y="376.4" width="1.95" height="23.4" style={{ fill: 'var(--tl-ink-soft)' }} />
          </g>
          <g clipPath="url(#t05-clip3)">
            <rect x="140.7" y="444.4" width="107.8" height="33.8" rx="7.8" style={{ fill: 'var(--tl-c17)' }} />
            <rect x="141.35" y="445.05" width="106.5" height="32.5" rx="7.15" strokeWidth="1.3" style={{ stroke: 'var(--tl-line)' }} />
            <g clipPath="url(#t05-clip4)">
              <path d="M153.86 461.79V461.3C153.86 460.49 154.52 459.84 155.32 459.84H165.07C165.88 459.84 166.54 460.49 166.54 461.3V461.79M160.89 457.6L159.51 456.22C159.33 456.04 159.08 455.94 158.82 455.94H155.32C154.52 455.94 153.86 456.59 153.86 457.4V465.2C153.86 466.01 154.52 466.66 155.32 466.66H165.07C165.88 466.66 166.54 466.01 166.54 465.2V459.35C166.54 458.54 165.88 457.89 165.07 457.89H161.58C161.32 457.89 161.07 457.79 160.89 457.6Z" strokeWidth="0.97" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
            </g>
            <text x="175.8" y="466.3" fontSize="15.6" style={{ fill: 'var(--tl-c14)' }}>Finance</text>
            <path d="M700.35 461.79L701.81 463.25L704.25 459.84M702.3 455.26C700.9 456.59 699.01 457.4 696.94 457.4C696.9 457.4 696.87 457.4 696.84 457.4C696.59 458.17 696.45 458.99 696.45 459.84C696.45 463.47 698.94 466.53 702.3 467.39C705.66 466.53 708.15 463.47 708.15 459.84C708.15 458.99 708.01 458.17 707.76 457.4C707.73 457.4 707.7 457.4 707.66 457.4C705.59 457.4 703.7 456.59 702.3 455.26Z" strokeWidth="0.97" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-green)' }} />
            <text x="720.5" y="466" fontSize="14.3" className="m" style={{ fill: 'var(--tl-c2)' }}>ops-01</text>
            <rect x="782.9" y="443.1" width="36.4" height="36.4" rx="9.1" style={{ fill: 'var(--tl-ink)' }} />
            <path d="M806.79 460.16L801.1 454.48L795.41 460.16M801.1 454.48V468.12" strokeWidth="1.14" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-well)' }} />
          </g>
        </g>
      </g>
      <defs>
        <clipPath id="t05-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <filter id="t05d-filter0_i" x="125.1" y="102.2" width="164.2" height="41.6" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.3" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <filter id="t05d-filter1_i" x="403.3" y="102.2" width="154.2" height="41.6" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.3" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <filter id="t05d-filter2_i" x="681.5" y="102.2" width="143.2" height="41.6" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.3" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <filter id="t05d-filter3_di" x="84.8" y="286.8" width="790.4" height="256.4" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="13" />
          <feGaussianBlur stdDeviation="15.6" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.3" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t05l-filter0_dd" x="100" y="295" width="760" height="226" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t05-paint1_linear" x1="480" y1="305" x2="480" y2="499" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t05-clip1">
          <rect width="537" height="32" fill="white" transform="translate(140.7 329.7)" />
        </clipPath>
        <clipPath id="t05-clip2">
          <rect width="255.65" height="32" fill="white" transform="translate(140.7 372.1)" />
        </clipPath>
        <clipPath id="t05-clip3">
          <rect width="678.6" height="36.4" fill="white" transform="translate(140.7 443.1)" />
        </clipPath>
        <clipPath id="t05-clip4">
          <rect width="15.6" height="15.6" fill="white" transform="translate(152.4 453.5)" />
        </clipPath>
      </defs>
    </Tile>
  )
}

/** 06 One question, four jobs */
export function ArtFourJobs({ label }: { label: string }) {
  return (
    <Tile label={label} box="37 87 887 442">
      <g clipPath="url(#t06-clip0)">
        <path d="M480 147V189" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M156 189H804" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M156 189V229" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M156 313V359" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M372 189V229" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M372 313V359" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M588 189V229" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M588 313V359" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M804 189V229" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M804 313V359" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M156 359H804" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <path d="M480 359V405" strokeLinecap="round" style={{ stroke: 'var(--tl-line-2)' }} />
        <g style={{ filter: 'var(--tl-dk, url(#t06d-filter0_di)) var(--tl-lt, url(#t06l-filter0_dd))' }}>
          <rect x="220" y="107" width="520" height="40" rx="10" fill="url(#t06-paint1_linear)" />
          <rect x="220.5" y="107.5" width="519" height="39" rx="9.5" style={{ stroke: 'var(--tl-line-2)' }} />
          <rect x="235" y="117" width="20" height="20" rx="10" fill="url(#t06-pattern0)" />
          <rect x="235.5" y="117.5" width="19" height="19" rx="9.5" style={{ stroke: 'var(--tl-c4)' }} />
          <text x="265" y="132" fontSize="13" style={{ fill: 'var(--tl-ink)' }}>Why did supplier costs go up in Q3, and can you draft a note to the CFO?</text>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t06d-filter1_di)) var(--tl-lt, url(#t06l-filter1_dd))' }}>
          <rect x="61" y="229" width="190" height="93" rx="10" fill="url(#t06-paint2_linear)" />
          <rect x="61.5" y="229.5" width="189" height="92" rx="9.5" style={{ stroke: 'var(--tl-line)' }} />
          <g clipPath="url(#t06-clip1)">
            <path d="M86.25 254.25L83.22 251.22M83.22 251.22C84.01 250.43 84.5 249.33 84.5 248.12C84.5 245.71 82.54 243.75 80.12 243.75C77.71 243.75 75.75 245.71 75.75 248.12C75.75 250.54 77.71 252.5 80.12 252.5C81.33 252.5 82.43 252.01 83.22 251.22Z" strokeWidth="0.88" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
            <path d="M231 255C234.31 255 237 252.31 237 249C237 245.69 234.31 243 231 243C227.69 243 225 245.69 225 249C225 252.31 227.69 255 231 255Z" style={{ fill: 'var(--tl-green)' }} />
            <path d="M228.25 249.25L230.15 251.15L233.75 247.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
          </g>
          <g clipPath="url(#t06-clip2)">
            <text x="74" y="285" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Find the invoices</text>
            <text x="74" y="304.1" fontSize="11" className="m" style={{ fill: 'var(--tl-ink-4)' }}>3 found</text>
          </g>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t06d-filter2_di)) var(--tl-lt, url(#t06l-filter2_dd))' }}>
          <rect x="277" y="229" width="190" height="93" rx="10" fill="url(#t06-paint3_linear)" />
          <rect x="277.5" y="229.5" width="189" height="92" rx="9.5" style={{ stroke: 'var(--tl-line)' }} />
          <g clipPath="url(#t06-clip3)">
            <path d="M301.38 250.31V248.78C301.38 247.69 300.49 246.81 299.41 246.81H298.53C298.17 246.81 297.88 246.52 297.88 246.16V245.28C297.88 244.19 296.99 243.31 295.91 243.31H294.81M294.81 250.75H299.19M294.81 252.5H297M296.12 243.31H293.28C292.92 243.31 292.62 243.61 292.62 243.97V254.03C292.62 254.39 292.92 254.69 293.28 254.69H300.72C301.08 254.69 301.38 254.39 301.38 254.03V248.56C301.38 245.66 299.02 243.31 296.12 243.31Z" strokeWidth="0.88" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
            <path d="M447 255C450.31 255 453 252.31 453 249C453 245.69 450.31 243 447 243C443.69 243 441 245.69 441 249C441 252.31 443.69 255 447 255Z" style={{ fill: 'var(--tl-green)' }} />
            <path d="M444.25 249.25L446.15 251.15L449.75 247.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
          </g>
          <g clipPath="url(#t06-clip4)">
            <text x="290" y="285" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Read them</text>
            <text x="290" y="304.1" fontSize="11" className="m" style={{ fill: 'var(--tl-ink-4)' }}>2 scans</text>
          </g>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t06d-filter3_di)) var(--tl-lt, url(#t06l-filter3_dd))' }}>
          <rect x="493" y="229" width="190" height="93" rx="10" fill="url(#t06-paint4_linear)" />
          <rect x="493.5" y="229.5" width="189" height="92" rx="9.5" style={{ stroke: 'var(--tl-line)' }} />
          <g clipPath="url(#t06-clip5)">
            <path d="M515.19 251.19V252.5M510.81 248.56H510.82V248.57H510.81V248.56ZM510.81 249.88H510.82V249.88H510.81V249.88ZM510.81 251.19H510.82V251.19H510.81V251.19ZM510.81 252.5H510.82V252.5H510.81V252.5ZM512.27 248.56H512.27V248.57H512.27V248.56ZM512.27 249.88H512.27V249.88H512.27V249.88ZM512.27 251.19H512.27V251.19H512.27V251.19ZM512.27 252.5H512.27V252.5H512.27V252.5ZM513.73 248.56H513.74V248.57H513.73V248.56ZM513.73 249.88H513.74V249.88H513.73V249.88ZM513.73 251.19H513.74V251.19H513.73V251.19ZM513.73 252.5H513.74V252.5H513.73V252.5ZM515.19 248.56H515.19V248.57H515.19V248.56ZM515.19 249.88H515.19V249.88H515.19V249.88ZM510.81 245.5H515.19V246.81H510.81V245.5ZM513 243.31C511.9 243.31 510.81 243.38 509.74 243.5C509.1 243.57 508.62 244.13 508.62 244.78V253.38C508.62 254.1 509.21 254.69 509.94 254.69H516.06C516.79 254.69 517.38 254.1 517.38 253.38V244.78C517.38 244.13 516.9 243.57 516.26 243.5C515.19 243.38 514.1 243.31 513 243.31Z" strokeWidth="0.88" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
            <path d="M663 255C666.31 255 669 252.31 669 249C669 245.69 666.31 243 663 243C659.69 243 657 245.69 657 249C657 252.31 659.69 255 663 255Z" style={{ fill: 'var(--tl-green)' }} />
            <path d="M660.25 249.25L662.15 251.15L665.75 247.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
          </g>
          <g clipPath="url(#t06-clip6)">
            <text x="506" y="285" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Do the maths</text>
            <text x="506" y="304" fontSize="11" className="m" style={{ fill: 'var(--tl-ink-4)' }}>+8.4%</text>
          </g>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t06d-filter4_di)) var(--tl-lt, url(#t06l-filter4_dd))' }}>
          <rect x="709" y="229" width="190" height="93" rx="10" fill="url(#t06-paint5_linear)" />
          <rect x="709.5" y="229.5" width="189" height="92" rx="9.5" style={{ stroke: 'var(--tl-line-3)' }} />
          <g clipPath="url(#t06-clip7)">
            <path d="M731.84 244.62L732.82 243.63C733.25 243.21 733.94 243.21 734.37 243.63C734.79 244.06 734.79 244.75 734.37 245.18L725.99 253.56C725.68 253.87 725.3 254.1 724.88 254.22L723.31 254.69L723.78 253.12C723.9 252.7 724.13 252.32 724.44 252.01L731.84 244.62ZM731.84 244.62L733.38 246.16" strokeWidth="0.88" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
            <path d="M884.25 249C884.25 251.9 881.9 254.25 879 254.25C876.1 254.25 873.75 251.9 873.75 249C873.75 246.1 876.1 243.75 879 243.75C881.9 243.75 884.25 246.1 884.25 249Z" strokeWidth="1.5" style={{ stroke: 'var(--tl-ink-solid)' }} />
            <path d="M879 245.5C879.93 245.5 880.82 245.87 881.48 246.53C882.13 247.18 882.5 248.07 882.5 249C882.5 249.93 882.13 250.82 881.48 251.47C880.82 252.13 879.93 252.5 879 252.5V245.5Z" style={{ fill: 'var(--tl-ink-solid)' }} />
          </g>
          <g clipPath="url(#t06-clip8)">
            <text x="722" y="285" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Write the note</text>
            <text x="722" y="304" fontSize="11" className="m" style={{ fill: 'var(--tl-ink-4)' }}>drafting</text>
          </g>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t06d-filter5_di)) var(--tl-lt, url(#t06l-filter5_dd))' }}>
          <rect x="270" y="405" width="420" height="89" rx="12" style={{ fill: 'var(--tl-c29)' }} />
          <rect x="270.5" y="405.5" width="419" height="88" rx="11.5" style={{ stroke: 'var(--tl-c20)' }} />
          <g clipPath="url(#t06-clip9)">
            <text x="287" y="437" fontSize="14" className="b" style={{ fill: 'var(--tl-ink)' }}>Costs rose 8.4%, mainly Uline freight.</text>
            <rect x="548" y="424.5" width="16" height="16" rx="4" style={{ fill: 'var(--tl-c21)' }} />
            <text x="553" y="436.5" fontSize="10" className="m" style={{ fill: 'var(--tl-c15)' }}>1</text>
            <rect x="570" y="424.5" width="16" height="16" rx="4" style={{ fill: 'var(--tl-c21)' }} />
            <text x="575" y="436.5" fontSize="10" className="m" style={{ fill: 'var(--tl-c15)' }}>2</text>
          </g>
          <g clipPath="url(#t06-clip10)">
            <rect x="287.5" y="455.5" width="83" height="21" rx="10.5" style={{ stroke: 'var(--tl-c5)' }} />
            <circle cx="299" cy="466" r="3" style={{ fill: 'var(--tl-green)' }} />
            <text x="308" y="470.2" fontSize="12" style={{ fill: 'var(--tl-c15)' }}>9 checks</text>
            <rect x="379" y="455" width="95" height="22" rx="6" style={{ fill: 'var(--tl-c17)' }} />
            <rect x="379.5" y="455.5" width="94" height="21" rx="5.5" style={{ stroke: 'var(--tl-line)' }} />
            <path d="M397.75 467.12V465.81C397.75 464.88 396.99 464.12 396.06 464.12H395.31C395 464.12 394.75 463.87 394.75 463.56V462.81C394.75 461.88 393.99 461.12 393.06 461.12H392.12M392.12 467.5H395.88M392.12 469H394M393.25 461.12H390.81C390.5 461.12 390.25 461.38 390.25 461.69V470.31C390.25 470.62 390.5 470.88 390.81 470.88H397.19C397.5 470.88 397.75 470.62 397.75 470.31V465.62C397.75 463.14 395.74 461.12 393.25 461.12Z" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c7)' }} />
            <text x="406" y="470.2" fontSize="12" style={{ fill: 'var(--tl-c14)' }}>3 sources</text>
            <text x="653" y="469.6" fontSize="11" className="m" style={{ fill: 'var(--tl-c8)' }}>40s</text>
          </g>
        </g>
      </g>
      <defs>
        <clipPath id="t06-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <filter id="t06d-filter0_di" x="196" y="93" width="568" height="88" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t06l-filter0_dd" x="204" y="97" width="552" height="72" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t06-paint1_linear" x1="480" y1="107" x2="480" y2="147" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <pattern id="t06-pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t06-image0" transform="scale(0.00390625)" />
        </pattern>
        <filter id="t06d-filter1_di" x="37" y="215" width="238" height="141" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t06l-filter1_dd" x="45" y="219" width="222" height="125" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t06-paint2_linear" x1="156" y1="229" x2="156" y2="322" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t06-clip1">
          <rect width="164" height="14" fill="white" transform="translate(74 242)" />
        </clipPath>
        <clipPath id="t06-clip2">
          <rect width="110" height="39" fill="white" transform="translate(74 270)" />
        </clipPath>
        <filter id="t06d-filter2_di" x="253" y="215" width="238" height="141" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t06l-filter2_dd" x="261" y="219" width="222" height="125" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t06-paint3_linear" x1="372" y1="229" x2="372" y2="322" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t06-clip3">
          <rect width="164" height="14" fill="white" transform="translate(290 242)" />
        </clipPath>
        <clipPath id="t06-clip4">
          <rect width="70" height="39" fill="white" transform="translate(290 270)" />
        </clipPath>
        <filter id="t06d-filter3_di" x="469" y="215" width="238" height="141" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t06l-filter3_dd" x="477" y="219" width="222" height="125" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t06-paint4_linear" x1="588" y1="229" x2="588" y2="322" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t06-clip5">
          <rect width="164" height="14" fill="white" transform="translate(506 242)" />
        </clipPath>
        <clipPath id="t06-clip6">
          <rect width="86" height="39" fill="white" transform="translate(506 270)" />
        </clipPath>
        <filter id="t06d-filter4_di" x="685" y="215" width="238" height="141" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t06l-filter4_dd" x="693" y="219" width="222" height="125" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t06-paint5_linear" x1="804" y1="229" x2="804" y2="322" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t06-clip7">
          <rect width="164" height="14" fill="white" transform="translate(722 242)" />
        </clipPath>
        <clipPath id="t06-clip8">
          <rect width="92" height="39" fill="white" transform="translate(722 270)" />
        </clipPath>
        <filter id="t06d-filter5_di" x="246" y="391" width="468" height="137" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t06l-filter5_dd" x="254" y="395" width="452" height="121" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <clipPath id="t06-clip9">
          <rect width="299" height="21" fill="white" transform="translate(287 422)" />
        </clipPath>
        <clipPath id="t06-clip10">
          <rect width="386" height="22" fill="white" transform="translate(287 455)" />
        </clipPath>
        <image id="t06-image0" width="256" height="256" href="/projects/telemetric/avatar-d60d4bc5.webp" preserveAspectRatio="none" />
      </defs>
    </Tile>
  )
}

/** 07 Trust in layers */
export function ArtTrustLayers({ label }: { label: string }) {
  return (
    <Tile label={label} box="107 36 748 543">
      <g clipPath="url(#t07-clip0)">
        <path d="M146.4 82.33H608.21C616.48 82.33 623.18 89.03 623.18 97.3V529.17C623.18 537.44 616.48 544.14 608.21 544.14H146.4C138.13 544.14 131.44 537.44 131.44 529.17V97.3C131.44 89.03 138.13 82.33 146.4 82.33Z" strokeWidth="1.07" style={{ stroke: 'var(--tl-line)' }} />
        <path d="M622.64 107.45H623.74M708.16 107.45H707.07M628.12 107.45H630.32M634.7 107.45H636.89M641.28 107.45H643.47M647.86 107.45H650.05M654.44 107.45H656.63M661.02 107.45H663.21M667.6 107.45H669.79M674.17 107.45H676.37M680.75 107.45H682.95M687.33 107.45H689.52M693.91 107.45H696.1M700.49 107.45H702.68" strokeWidth="1.07" strokeLinecap="round" style={{ stroke: 'var(--tl-c12)' }} />
        <path d="M183.82 146.47H570.79C578.47 146.47 584.69 152.69 584.69 160.37V491.76C584.69 499.43 578.47 505.66 570.79 505.66H183.82C176.14 505.66 169.92 499.43 169.92 491.76V160.37C169.92 152.69 176.14 146.47 183.82 146.47Z" strokeWidth="1.07" style={{ stroke: 'var(--tl-c12)' }} />
        <path d="M584.16 171.59H585.25M708.16 171.59H707.07M589.6 171.59H591.77M596.12 171.59H598.3M602.65 171.59H604.83M609.18 171.59H611.35M615.7 171.59H617.88M622.23 171.59H624.4M628.76 171.59H630.93M635.28 171.59H637.46M641.81 171.59H643.98M648.34 171.59H650.51M654.86 171.59H657.04M661.39 171.59H663.56M667.91 171.59H670.09M674.44 171.59H676.62M680.97 171.59H683.14M687.5 171.59H689.67M694.02 171.59H696.2M700.55 171.59H702.72" strokeWidth="1.07" strokeLinecap="round" style={{ stroke: 'var(--tl-c12)' }} />
        <path d="M221.23 210.61H533.38C540.47 210.61 546.21 216.35 546.21 223.44V454.34C546.21 461.43 540.47 467.17 533.38 467.17H221.23C214.15 467.17 208.4 461.43 208.4 454.34V223.44C208.4 216.35 214.15 210.61 221.23 210.61Z" strokeWidth="1.07" style={{ stroke: 'var(--tl-c33)' }} />
        <path d="M545.67 235.73H546.76M708.16 235.73H707.08M551.09 235.73H553.26M557.59 235.73H559.76M564.09 235.73H566.25M570.59 235.73H572.75M577.09 235.73H579.25M583.59 235.73H585.75M590.09 235.73H592.25M596.59 235.73H598.75M603.09 235.73H605.25M609.59 235.73H611.75M616.09 235.73H618.25M622.59 235.73H624.75M629.08 235.73H631.25M635.58 235.73H637.75M642.08 235.73H644.25M648.58 235.73H650.75M655.08 235.73H657.25M661.58 235.73H663.75M668.08 235.73H670.25M674.58 235.73H676.75M681.08 235.73H683.25M687.58 235.73H689.75M694.08 235.73H696.25M700.58 235.73H702.75" strokeWidth="1.07" strokeLinecap="round" style={{ stroke: 'var(--tl-c12)' }} />
        <path d="M495.96 279.03H258.65C252.15 279.03 246.89 284.29 246.89 290.79V416.93C246.89 423.42 252.15 428.69 258.65 428.69H495.96C502.46 428.69 507.72 423.42 507.72 416.93V290.79C507.72 284.29 502.46 279.03 495.96 279.03Z" fill="white" fillOpacity="0.06" strokeWidth="1.07" stroke="white" strokeOpacity="0.4" className="tl-d" />
        <g filter="url(#t07l-filter0_dd)" className="tl-l">
          <path d="M495.96 279.03H258.65C252.15 279.03 246.89 284.29 246.89 290.79V416.93C246.89 423.42 252.15 428.69 258.65 428.69H495.96C502.46 428.69 507.72 423.42 507.72 416.93V290.79C507.72 284.29 502.46 279.03 495.96 279.03Z" fill="white" strokeWidth="1.07" stroke="#1B1B1B" strokeOpacity="0.46" />
        </g>
        <path d="M507.19 304.15H508.27M708.16 304.15H707.08M512.59 304.15H514.75M519.08 304.15H521.24M525.56 304.15H527.72M532.04 304.15H534.2M538.52 304.15H540.68M545.01 304.15H547.17M551.49 304.15H553.65M557.97 304.15H560.13M564.46 304.15H566.62M570.94 304.15H573.1M577.42 304.15H579.58M583.9 304.15H586.07M590.39 304.15H592.55M596.87 304.15H599.03M603.35 304.15H605.51M609.84 304.15H612M616.32 304.15H618.48M622.8 304.15H624.96M629.29 304.15H631.45M635.77 304.15H637.93M642.25 304.15H644.41M648.74 304.15H650.9M655.22 304.15H657.38M661.7 304.15H663.86M668.18 304.15H670.35M674.67 304.15H676.83M681.15 304.15H683.31M687.63 304.15H689.79M694.12 304.15H696.28M700.6 304.15H702.76" strokeWidth="1.07" strokeLinecap="round" style={{ stroke: 'var(--tl-c12)' }} />
        <text x="148" y="112" fontSize="12.83" style={{ fill: 'var(--tl-ink-4)' }}>Checks</text>
        <text x="186.49" y="176.2" fontSize="12.83" style={{ fill: 'var(--tl-ink-4)' }}>Sources</text>
        <text x="224.97" y="240.3" fontSize="12.83" style={{ fill: 'var(--tl-ink-4)' }}>Steps</text>
        <g clipPath="url(#t07-clip1)">
          <text x="272.01" y="331" fontSize="16.04" className="b" style={{ fill: 'var(--tl-ink)' }}>Costs rose 8.4%</text>
          <rect x="272.01" y="346.25" width="192.42" height="6.41" rx="3.21" style={{ fill: 'var(--tl-c1)' }} />
          <rect x="272.01" y="361.22" width="128.28" height="6.41" rx="3.21" style={{ fill: 'var(--tl-c1)' }} />
        </g>
        <rect x="708.16" y="92.49" width="116.17" height="29.93" rx="6.41" style={{ fill: 'var(--tl-ground)' }} />
        <rect x="716.71" y="97.83" width="17.69" height="19.24" rx="4.28" style={{ fill: 'var(--tl-c16)' }} />
        <text x="722.06" y="111.1" fontSize="10.69" className="m" style={{ fill: 'var(--tl-ink-3)' }}>3</text>
        <text x="745.09" y="112.5" fontSize="13.9" style={{ fill: 'var(--tl-ink-2)' }}>Checks</text>
        <text x="807.78" y="111.1" fontSize="11.76" className="m" style={{ fill: 'var(--tl-c8)' }}>9</text>
        <rect x="708.16" y="156.63" width="122.17" height="29.93" rx="6.41" style={{ fill: 'var(--tl-ground)' }} />
        <rect x="716.71" y="161.97" width="17.69" height="19.24" rx="4.28" style={{ fill: 'var(--tl-c16)' }} />
        <text x="722.06" y="175.1" fontSize="10.69" className="m" style={{ fill: 'var(--tl-ink-3)' }}>2</text>
        <text x="745.09" y="176.8" fontSize="13.9" style={{ fill: 'var(--tl-ink-2)' }}>Sources</text>
        <text x="813.78" y="175.3" fontSize="11.76" className="m" style={{ fill: 'var(--tl-c8)' }}>3</text>
        <rect x="708.16" y="220.77" width="105.17" height="29.93" rx="6.41" style={{ fill: 'var(--tl-ground)' }} />
        <rect x="716.71" y="226.11" width="17.69" height="19.24" rx="4.28" style={{ fill: 'var(--tl-c16)' }} />
        <text x="722.06" y="239.2" fontSize="10.69" className="m" style={{ fill: 'var(--tl-ink-3)' }}>1</text>
        <text x="745.09" y="241" fontSize="13.9" style={{ fill: 'var(--tl-ink-2)' }}>Steps</text>
        <text x="796.78" y="239.2" fontSize="11.76" className="m" style={{ fill: 'var(--tl-c8)' }}>4</text>
        <rect x="708.16" y="289.18" width="97.48" height="29.93" rx="6.41" style={{ fill: 'var(--tl-ground)' }} />
        <rect x="716.71" y="294.53" width="17.69" height="19.24" rx="4.28" style={{ fill: 'var(--tl-c16)' }} />
        <text x="722.06" y="307.8" fontSize="10.69" className="m" style={{ fill: 'var(--tl-ink-3)' }}>0</text>
        <text x="745.09" y="309.1" fontSize="13.9" className="b" style={{ fill: 'var(--tl-ink)' }}>Answer</text>
        <text x="716.71" y="69.1" fontSize="11.76" className="m" style={{ fill: 'var(--tl-c34)' }}>clicks</text>
      </g>
      <defs>
        <clipPath id="t07-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <filter id="t07l-filter0_dd" x="230.35" y="268.49" width="293.91" height="182.73" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <clipPath id="t07-clip1">
          <rect width="192.42" height="54.93" fill="white" transform="translate(272.01 312.7)" />
        </clipPath>
      </defs>
    </Tile>
  )
}

/** 08 Fix it once */
export function ArtFixOnce({ label }: { label: string }) {
  return (
    <Tile label={label} box="36 140 889 335">
      <g clipPath="url(#t08-clip0)">
        <g style={{ filter: 'var(--tl-dk, url(#t08d-filter0_di)) var(--tl-lt, url(#t08l-filter0_dd))' }}>
          <rect x="60" y="160" width="256" height="280" rx="12" fill="url(#t08-paint1_linear)" />
          <rect x="60.5" y="160.5" width="255" height="279" rx="11.5" style={{ stroke: 'var(--tl-line)' }} />
          <g clipPath="url(#t08-clip1)">
            <text x="75" y="190" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Monday</text>
            <rect x="281" y="175" width="20" height="20" rx="10" fill="url(#t08-pattern0)" />
            <rect x="281.5" y="175.5" width="19" height="19" rx="9.5" style={{ stroke: 'var(--tl-c4)' }} />
          </g>
          <rect x="75" y="209" width="200" height="6" rx="3" style={{ fill: 'var(--tl-c13)' }} />
          <rect x="75" y="229" width="160" height="6" rx="3" style={{ fill: 'var(--tl-c13)' }} />
          <text x="75" y="262" fontSize="12" textDecoration="line-through" style={{ fill: 'var(--tl-c8)' }}>Freight up 8%</text>
          <rect x="75" y="281" width="180" height="6" rx="3" style={{ fill: 'var(--tl-c13)' }} />
          <rect x="75" y="301" width="120" height="6" rx="3" style={{ fill: 'var(--tl-c13)' }} />
          <rect x="75.5" y="391.5" width="225" height="33" rx="7.5" strokeDasharray="3 3" style={{ stroke: 'var(--tl-c10)' }} />
          <path d="M95.75 412.5V404.75C95.75 404.2 95.35 403.73 94.8 403.66C93.88 403.56 92.95 403.5 92 403.5C91.05 403.5 90.12 403.56 89.2 403.66C88.65 403.73 88.25 404.2 88.25 404.75V412.5L92 410.62L95.75 412.5Z" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
          <text x="106" y="412" fontSize="12" style={{ fill: 'var(--tl-c25)' }}>Explain over 5%</text>
          <text x="234" y="412.2" fontSize="12" style={{ fill: 'var(--tl-ink-3)' }}>Undo</text>
          <rect x="274" y="399" width="16" height="18" rx="4" style={{ fill: 'var(--tl-c16)' }} />
          <text x="279" y="412" fontSize="10" className="m" style={{ fill: 'var(--tl-ink-3)' }}>Z</text>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t08d-filter1_di)) var(--tl-lt, url(#t08l-filter1_dd))' }}>
          <rect x="352" y="160" width="256" height="280" rx="12" fill="url(#t08-paint2_linear)" />
          <rect x="352.5" y="160.5" width="255" height="279" rx="11.5" style={{ stroke: 'var(--tl-line)' }} />
          <g clipPath="url(#t08-clip2)">
            <text x="367" y="190" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Thursday</text>
            <rect x="573" y="175" width="20" height="20" rx="10" fill="url(#t08-pattern1)" />
            <rect x="573.5" y="175.5" width="19" height="19" rx="9.5" style={{ stroke: 'var(--tl-c4)' }} />
          </g>
          <rect x="367" y="209" width="226" height="26" rx="6" style={{ fill: 'var(--tl-c16)' }} />
          <text x="375" y="226" fontSize="12" style={{ fill: 'var(--tl-ink)' }}>Freight is up 8% because…</text>
          <rect x="367" y="249" width="200" height="6" rx="3" style={{ fill: 'var(--tl-c13)' }} />
          <rect x="367" y="269" width="170" height="6" rx="3" style={{ fill: 'var(--tl-c13)' }} />
          <rect x="367" y="289" width="190" height="6" rx="3" style={{ fill: 'var(--tl-c13)' }} />
          <rect x="367" y="309" width="110" height="6" rx="3" style={{ fill: 'var(--tl-c13)' }} />
          <g clipPath="url(#t08-clip3)">
            <path d="M374 422C377.31 422 380 419.31 380 416C380 412.69 377.31 410 374 410C370.69 410 368 412.69 368 416C368 419.31 370.69 422 374 422Z" style={{ fill: 'var(--tl-green)' }} />
            <path d="M371.25 416.25L373.15 418.15L376.75 414.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
            <text x="387" y="420" fontSize="12" style={{ fill: 'var(--tl-ink-2)' }}>Already right</text>
          </g>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t08d-filter2_di)) var(--tl-lt, url(#t08l-filter2_dd))' }}>
          <rect x="644" y="160" width="256" height="280" rx="12" fill="url(#t08-paint3_linear)" />
          <rect x="644.5" y="160.5" width="255" height="279" rx="11.5" style={{ stroke: 'var(--tl-line-3)' }} />
          <g clipPath="url(#t08-clip4)">
            <path d="M666 189.84C666.93 189 668.15 188.5 669.5 188.5C670.11 188.5 670.7 188.6 671.25 188.8V180.49C670.7 180.29 670.11 180.19 669.5 180.19C668.15 180.19 666.93 180.69 666 181.52C665.07 180.69 663.85 180.19 662.5 180.19C661.89 180.19 661.3 180.29 660.75 180.49V188.8C661.3 188.6 661.89 188.5 662.5 188.5C663.85 188.5 665.07 189 666 189.84ZM666 181.52V189.84" strokeWidth="0.88" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
            <text x="681" y="190" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Playbook</text>
            <text x="871" y="188.7" fontSize="11" className="m" style={{ fill: 'var(--tl-c8)' }}>53</text>
          </g>
          <g clipPath="url(#t08-clip5)">
            <path d="M666 229C669.31 229 672 226.31 672 223C672 219.69 669.31 217 666 217C662.69 217 660 219.69 660 223C660 226.31 662.69 229 666 229Z" style={{ fill: 'var(--tl-green)' }} />
            <path d="M663.25 223.25L665.15 225.15L668.75 221.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
            <text x="681" y="227" fontSize="12" style={{ fill: 'var(--tl-ink)' }}>Over 5%: explain first</text>
            <path d="M881 218.2C882.03 218.2 883.04 218.26 884.04 218.39C884.72 218.47 885.2 219.05 885.2 219.71V227.35C885.2 227.5 885.12 227.65 884.99 227.73C884.86 227.81 884.69 227.82 884.55 227.76L881 226.05L877.45 227.76C877.3 227.82 877.14 227.81 877.01 227.73C876.88 227.65 876.8 227.5 876.8 227.35V219.71C876.8 219.05 877.28 218.47 877.96 218.39C878.96 218.26 879.97 218.2 881 218.2Z" style={{ fill: 'var(--tl-ink-soft)' }} />
            <path d="M666 257C669.31 257 672 254.31 672 251C672 247.69 669.31 245 666 245C662.69 245 660 247.69 660 251C660 254.31 662.69 257 666 257Z" style={{ fill: 'var(--tl-green)' }} />
            <path d="M663.25 251.25L665.15 253.15L668.75 249.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
            <text x="681" y="255" fontSize="12" style={{ fill: 'var(--tl-c2)' }}>Over $10k goes to Lena</text>
            <path d="M666 285C669.31 285 672 282.31 672 279C672 275.69 669.31 273 666 273C662.69 273 660 275.69 660 279C660 282.31 662.69 285 666 285Z" style={{ fill: 'var(--tl-green)' }} />
            <path d="M663.25 279.25L665.15 281.15L668.75 277.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
            <text x="681" y="283" fontSize="12" style={{ fill: 'var(--tl-c2)' }}>Siemens bills in EUR</text>
            <path d="M666 313C669.31 313 672 310.31 672 307C672 303.69 669.31 301 666 301C662.69 301 660 303.69 660 307C660 310.31 662.69 313 666 313Z" style={{ fill: 'var(--tl-green)' }} />
            <path d="M663.25 307.25L665.15 309.15L668.75 305.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
            <text x="681" y="311" fontSize="12" style={{ fill: 'var(--tl-c2)' }}>Net amounts at month-end</text>
          </g>
        </g>
        <path d="M334.88 303.38L339.25 299L334.88 294.62M339.25 299H328.75" strokeWidth="0.88" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c27)' }} />
        <path d="M626.88 303.38L631.25 299L626.88 294.62M631.25 299H620.75" strokeWidth="0.88" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c27)' }} />
      </g>
      <defs>
        <clipPath id="t08-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <filter id="t08d-filter0_di" x="36" y="146" width="304" height="328" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t08l-filter0_dd" x="44" y="150" width="288" height="312" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t08-paint1_linear" x1="188" y1="160" x2="188" y2="440" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t08-clip1">
          <rect width="226" height="20" fill="white" transform="translate(75 175)" />
        </clipPath>
        <pattern id="t08-pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t08-image0" transform="scale(0.00390625)" />
        </pattern>
        <filter id="t08d-filter1_di" x="328" y="146" width="304" height="328" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t08l-filter1_dd" x="336" y="150" width="288" height="312" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t08-paint2_linear" x1="480" y1="160" x2="480" y2="440" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t08-clip2">
          <rect width="226" height="20" fill="white" transform="translate(367 175)" />
        </clipPath>
        <pattern id="t08-pattern1" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t08-image1" transform="scale(0.00390625)" />
        </pattern>
        <clipPath id="t08-clip3">
          <rect width="95" height="18" fill="white" transform="translate(367 407)" />
        </clipPath>
        <filter id="t08d-filter2_di" x="620" y="146" width="304" height="328" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t08l-filter2_dd" x="628" y="150" width="288" height="312" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t08-paint3_linear" x1="772" y1="160" x2="772" y2="440" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t08-clip4">
          <rect width="226" height="20" fill="white" transform="translate(659 175)" />
        </clipPath>
        <clipPath id="t08-clip5">
          <rect width="228" height="112" fill="white" transform="translate(659 209)" />
        </clipPath>
        <image id="t08-image0" width="256" height="256" href="/projects/telemetric/avatar-adde37f4.webp" preserveAspectRatio="none" />
        <image id="t08-image1" width="256" height="256" href="/projects/telemetric/avatar-d60d4bc5.webp" preserveAspectRatio="none" />
      </defs>
    </Tile>
  )
}

/** 09 Every answer improves the next */
export function ArtLoop({ label }: { label: string }) {
  return (
    <Tile label={label} box="182 38 597 538">
      <g clipPath="url(#t09-clip0)">
        <path d="M691 300C691 422.06 592.05 521 470 521C347.94 521 249 422.06 249 300C249 177.94 347.94 79 470 79C592.05 79 691 177.94 691 300Z" strokeWidth="1.3" style={{ stroke: 'var(--tl-c3)' }} />
        <path d="M634.58 455.35L623.53 458.99L627.17 447.94" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c22)' }} />
        <path d="M314.65 464.58L311.01 453.53L322.06 457.17" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c22)' }} />
        <path d="M305.42 144.65L316.47 141.01L312.83 152.06" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c22)' }} />
        <path d="M625.35 135.42L628.99 146.47L617.94 142.83" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c22)' }} />
        <g style={{ filter: 'var(--tl-dk, url(#t09d-filter0_i))' }}>
          <rect x="423.2" y="58.2" width="93.4" height="41.6" rx="10.4" style={{ fill: 'var(--tl-card)' }} />
          <rect x="423.85" y="58.85" width="92.1" height="40.3" rx="9.75" strokeWidth="1.3" style={{ stroke: 'var(--tl-line-2)' }} />
          <path d="M443.86 82.02C442.66 81.85 441.81 80.79 441.81 79.58V75.01C441.81 73.8 442.66 72.74 443.86 72.56C445.6 72.31 447.39 72.17 449.2 72.17C451.01 72.17 452.8 72.31 454.54 72.56C455.74 72.74 456.59 73.8 456.59 75.01V79.58C456.59 80.79 455.74 81.85 454.54 82.02C453.13 82.23 451.69 82.36 450.23 82.4C449.94 82.41 449.66 82.52 449.45 82.73L446.36 85.82V82.3C445.52 82.24 444.68 82.14 443.86 82.02Z" strokeWidth="1.14" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c11)' }} />
          <text x="468.7" y="85" fontSize="16.9" className="b" style={{ fill: 'var(--tl-ink)' }}>Ask</text>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t09d-filter1_i))' }}>
          <rect x="628.6" y="279.2" width="125.4" height="41.6" rx="10.4" style={{ fill: 'var(--tl-card)' }} />
          <rect x="629.25" y="279.85" width="124.1" height="40.3" rx="9.75" strokeWidth="1.3" style={{ stroke: 'var(--tl-line-2)' }} />
          <path d="M660.29 301.71V299.72C660.29 298.3 659.14 297.16 657.73 297.16H656.59C656.12 297.16 655.74 296.77 655.74 296.3V295.17C655.74 293.75 654.59 292.61 653.18 292.61H651.76M651.76 302.27H657.44M651.76 304.55H654.6M653.46 292.61H649.77C649.29 292.61 648.91 292.99 648.91 293.46V306.54C648.91 307.01 649.29 307.39 649.77 307.39H659.43C659.91 307.39 660.29 307.01 660.29 306.54V299.43C660.29 295.66 657.23 292.61 653.46 292.61Z" strokeWidth="1.14" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c11)' }} />
          <text x="674.1" y="306" fontSize="16.9" className="b" style={{ fill: 'var(--tl-ink)' }}>Answer</text>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t09d-filter2_i))' }}>
          <rect x="411.5" y="500.2" width="116.4" height="41.6" rx="10.4" style={{ fill: 'var(--tl-card)' }} />
          <rect x="412.15" y="500.85" width="115.1" height="40.3" rx="9.75" strokeWidth="1.3" style={{ stroke: 'var(--tl-line-2)' }} />
          <path d="M444.32 527.83L440.38 523.88M440.38 523.88C441.41 522.86 442.05 521.43 442.05 519.86C442.05 516.72 439.5 514.17 436.36 514.17C433.22 514.17 430.68 516.72 430.68 519.86C430.68 523 433.22 525.55 436.36 525.55C437.93 525.55 439.36 524.91 440.38 523.88Z" strokeWidth="1.14" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c11)' }} />
          <text x="457" y="527" fontSize="16.9" className="b" style={{ fill: 'var(--tl-ink)' }}>Check</text>
        </g>
        <rect x="206.1" y="279.2" width="87.4" height="41.6" rx="10.4" style={{ fill: 'var(--tl-card-up)' }} />
        <rect x="206.75" y="279.85" width="86.1" height="40.3" rx="9.75" strokeWidth="1.3" style={{ stroke: 'var(--tl-c20)' }} />
        <path d="M235.79 294.3L237.07 293.02C237.62 292.47 238.52 292.47 239.08 293.02C239.63 293.58 239.63 294.48 239.08 295.03L228.18 305.93C227.78 306.33 227.29 306.62 226.74 306.79L224.71 307.39L225.31 305.36C225.47 304.81 225.77 304.32 226.17 303.92L235.79 294.3ZM235.79 294.3L237.79 296.3" strokeWidth="1.14" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c11)' }} />
        <text x="251.6" y="306" fontSize="16.9" className="b" style={{ fill: 'var(--tl-ink)' }}>Fix</text>
        <g clipPath="url(#t09-clip1)">
          <g style={{ filter: 'var(--tl-dk, url(#t09d-filter3_di)) var(--tl-lt, url(#t09l-filter0_dd))' }}>
            <rect x="433.7" y="232.4" width="72.8" height="72.8" rx="18.2" fill="url(#t09-paint1_linear)" />
            <rect x="434.35" y="233.05" width="71.5" height="71.5" rx="17.55" strokeWidth="1.3" style={{ stroke: 'var(--tl-line-2)' }} />
            <path d="M470.1 279.58C472.17 277.73 474.9 276.6 477.9 276.6C479.27 276.6 480.58 276.83 481.8 277.27V258.74C480.58 258.31 479.27 258.07 477.9 258.07C474.9 258.07 472.17 259.2 470.1 261.05C468.03 259.2 465.3 258.07 462.3 258.07C460.93 258.07 459.62 258.31 458.4 258.74V277.27C459.62 276.83 460.93 276.6 462.3 276.6C465.3 276.6 468.03 277.73 470.1 279.58ZM470.1 261.05V279.58" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-ink-soft)' }} />
          </g>
          <g clipPath="url(#t09-clip2)">
            <text x="431.1" y="337.2" fontSize="16.9" className="b" style={{ fill: 'var(--tl-ink)' }}>Playbook</text>
            <text x="427.1" y="363" fontSize="14.3" className="m" style={{ fill: 'var(--tl-ink-4)' }}>53 lessons</text>
          </g>
        </g>
      </g>
      <defs>
        <clipPath id="t09-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <filter id="t09d-filter0_i" x="423.2" y="58.2" width="93.4" height="41.6" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.3" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <filter id="t09d-filter1_i" x="628.6" y="279.2" width="125.4" height="41.6" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.3" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <filter id="t09d-filter2_i" x="411.5" y="500.2" width="116.4" height="41.6" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.3" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <clipPath id="t09-clip1">
          <rect width="86" height="137.4" fill="white" transform="translate(427.1 232.4)" />
        </clipPath>
        <filter id="t09d-filter3_di" x="402.5" y="214.2" width="135.2" height="135.2" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="13" />
          <feGaussianBlur stdDeviation="15.6" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.3" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t09l-filter0_dd" x="417.7" y="222.4" width="104.8" height="104.8" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t09-paint1_linear" x1="470.1" y1="232.4" x2="470.1" y2="305.2" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t09-clip2">
          <rect width="86" height="51.6" fill="white" transform="translate(427.1 318.2)" />
        </clipPath>
      </defs>
    </Tile>
  )
}

/** 10 Four stages */
export function ArtFourStages({ label }: { label: string }) {
  return (
    <Tile label={label} box="37 166 887 282">
      <g clipPath="url(#t10-clip0)">
        <path d="M156 374H804" strokeLinecap="round" style={{ stroke: 'var(--tl-c3)' }} />
        <g style={{ filter: 'var(--tl-dk, url(#t10d-filter0_di)) var(--tl-lt, url(#t10l-filter0_dd))' }}>
          <rect x="61" y="186" width="190" height="140" rx="12" fill="url(#t10-paint1_linear)" />
          <rect x="61.5" y="186.5" width="189" height="139" rx="11.5" style={{ stroke: 'var(--tl-line)' }} />
          <rect x="76.5" y="238.5" width="159" height="35" rx="7.5" style={{ stroke: 'var(--tl-c12)' }} />
          <rect x="87" y="253" width="80" height="6" rx="3" style={{ fill: 'var(--tl-c23)' }} />
          <rect x="205" y="246" width="20" height="20" rx="5" style={{ fill: 'var(--tl-ink)' }} />
          <path d="M218.12 255.38L215 252.25L211.88 255.38M215 252.25V259.75" strokeWidth="0.62" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-well)' }} />
        </g>
        <circle cx="156" cy="374" r="4" style={{ fill: 'var(--tl-well)' }} />
        <circle cx="156" cy="374" r="3.25" strokeWidth="1.5" style={{ stroke: 'var(--tl-c9)' }} />
        <text x="115" y="409" fontSize="13" className="b" style={{ fill: 'var(--tl-ink-2)' }}>Ask anything</text>
        <g style={{ filter: 'var(--tl-dk, url(#t10d-filter1_di)) var(--tl-lt, url(#t10l-filter1_dd))' }}>
          <rect x="277" y="186" width="190" height="140" rx="12" fill="url(#t10-paint2_linear)" />
          <rect x="277.5" y="186.5" width="189" height="139" rx="11.5" style={{ stroke: 'var(--tl-line)' }} />
          <rect x="292.5" y="211.5" width="27" height="27" rx="6.5" style={{ stroke: 'var(--tl-line-2)' }} />
          <path d="M304.25 226.31L307.75 222.81M310.38 220.78V230.69L308.19 229.81L306 230.69L303.81 229.81L301.62 230.69V220.78C301.62 220.13 302.1 219.57 302.74 219.5C303.81 219.38 304.9 219.31 306 219.31C307.1 219.31 308.19 219.38 309.26 219.5C309.9 219.57 310.38 220.13 310.38 220.78ZM304.69 223.25H304.69V223.25H304.69V223.25ZM304.91 223.25C304.91 223.37 304.81 223.47 304.69 223.47C304.57 223.47 304.47 223.37 304.47 223.25C304.47 223.13 304.57 223.03 304.69 223.03C304.81 223.03 304.91 223.13 304.91 223.25ZM307.31 225.88H307.32V225.88H307.31V225.88ZM307.53 225.88C307.53 226 307.43 226.09 307.31 226.09C307.19 226.09 307.09 226 307.09 225.88C307.09 225.75 307.19 225.66 307.31 225.66C307.43 225.66 307.53 225.75 307.53 225.88Z" strokeWidth="0.88" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c11)' }} />
          <text x="292" y="262" fontSize="12" className="b" style={{ fill: 'var(--tl-ink)' }}>Invoice to ERP</text>
          <g clipPath="url(#t10-clip1)">
            <text x="292" y="292.7" fontSize="11" className="m" style={{ fill: 'var(--tl-c8)' }}>38</text>
            <rect x="413" y="277" width="39" height="24" rx="6" style={{ fill: 'var(--tl-ink)' }} />
            <text x="421" y="293.2" fontSize="12" className="b" style={{ fill: 'var(--tl-well)' }}>Use</text>
          </g>
        </g>
        <circle cx="372" cy="374" r="4" style={{ fill: 'var(--tl-well)' }} />
        <circle cx="372" cy="374" r="3.25" strokeWidth="1.5" style={{ stroke: 'var(--tl-c9)' }} />
        <text x="333" y="409" fontSize="13" className="b" style={{ fill: 'var(--tl-ink-2)' }}>Run presets</text>
        <g style={{ filter: 'var(--tl-dk, url(#t10d-filter2_di)) var(--tl-lt, url(#t10l-filter2_dd))' }}>
          <rect x="493" y="186" width="190" height="140" rx="12" fill="url(#t10-paint3_linear)" />
          <rect x="493.5" y="186.5" width="189" height="139" rx="11.5" style={{ stroke: 'var(--tl-line)' }} />
          <path d="M515 226C518.31 226 521 223.31 521 220C521 216.69 518.31 214 515 214C511.69 214 509 216.69 509 220C509 223.31 511.69 226 515 226Z" style={{ fill: 'var(--tl-green)' }} />
          <path d="M512.25 220.25L514.15 222.15L517.75 218.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
          <rect x="530" y="217" width="110" height="6" rx="3" style={{ fill: 'var(--tl-c23)' }} />
          <path d="M515 250C518.31 250 521 247.31 521 244C521 240.69 518.31 238 515 238C511.69 238 509 240.69 509 244C509 247.31 511.69 250 515 250Z" style={{ fill: 'var(--tl-green)' }} />
          <path d="M512.25 244.25L514.15 246.15L517.75 242.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
          <rect x="530" y="241" width="80" height="6" rx="3" style={{ fill: 'var(--tl-c23)' }} />
          <path d="M515 274C518.31 274 521 271.31 521 268C521 264.69 518.31 262 515 262C511.69 262 509 264.69 509 268C509 271.31 511.69 274 515 274Z" style={{ fill: 'var(--tl-green)' }} />
          <path d="M512.25 268.25L514.15 270.15L517.75 266.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
          <rect x="530" y="265" width="96" height="6" rx="3" style={{ fill: 'var(--tl-c23)' }} />
          <path d="M520.25 292C520.25 294.9 517.9 297.25 515 297.25C512.1 297.25 509.75 294.9 509.75 292C509.75 289.1 512.1 286.75 515 286.75C517.9 286.75 520.25 289.1 520.25 292Z" strokeWidth="1.5" style={{ stroke: 'var(--tl-ink-solid)' }} />
          <path d="M515 288.5C515.93 288.5 516.82 288.87 517.48 289.52C518.13 290.18 518.5 291.07 518.5 292C518.5 292.93 518.13 293.82 517.48 294.48C516.82 295.13 515.93 295.5 515 295.5V288.5Z" style={{ fill: 'var(--tl-ink-solid)' }} />
          <rect x="530" y="289" width="64" height="6" rx="3" style={{ fill: 'var(--tl-c23)' }} />
        </g>
        <circle cx="588" cy="374" r="4" style={{ fill: 'var(--tl-well)' }} />
        <circle cx="588" cy="374" r="3.25" strokeWidth="1.5" style={{ stroke: 'var(--tl-c9)' }} />
        <text x="543" y="409" fontSize="13" className="b" style={{ fill: 'var(--tl-ink-2)' }}>Show its work</text>
        <g style={{ filter: 'var(--tl-dk, url(#t10d-filter3_di)) var(--tl-lt, url(#t10l-filter3_dd))' }}>
          <rect x="709" y="186" width="190" height="140" rx="12" fill="url(#t10-paint4_linear)" />
          <rect x="709.5" y="186.5" width="189" height="139" rx="11.5" style={{ stroke: 'var(--tl-c20)' }} />
          <rect x="724.5" y="228.5" width="159" height="27" rx="5.5" strokeDasharray="3 3" style={{ stroke: 'var(--tl-c10)' }} />
          <path d="M742.75 246.5V238.75C742.75 238.2 742.35 237.72 741.8 237.66C740.88 237.56 739.95 237.5 739 237.5C738.05 237.5 737.12 237.56 736.2 237.66C735.65 237.72 735.25 238.2 735.25 238.75V246.5L739 244.62L742.75 246.5Z" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c6)' }} />
          <rect x="753" y="239" width="70" height="6" rx="3" style={{ fill: 'var(--tl-c35)' }} />
          <rect x="859" y="233" width="16" height="18" rx="4" style={{ fill: 'var(--tl-c16)' }} />
          <text x="864" y="246" fontSize="10" className="m" style={{ fill: 'var(--tl-ink-3)' }}>Z</text>
          <g clipPath="url(#t10-clip2)">
            <text x="724" y="278.6" fontSize="11" className="m" style={{ fill: 'var(--tl-c8)' }}>edits</text>
            <text x="855" y="279.2" fontSize="12" className="m" style={{ fill: 'var(--tl-green-deep)' }}>−30%</text>
          </g>
        </g>
        <circle cx="804" cy="374" r="5" style={{ fill: 'var(--tl-ink-full)' }} />
        <text x="742" y="409" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Learn the company</text>
      </g>
      <defs>
        <clipPath id="t10-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <filter id="t10d-filter0_di" x="37" y="172" width="238" height="188" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t10l-filter0_dd" x="45" y="176" width="222" height="172" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t10-paint1_linear" x1="156" y1="186" x2="156" y2="326" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <filter id="t10d-filter1_di" x="253" y="172" width="238" height="188" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t10l-filter1_dd" x="261" y="176" width="222" height="172" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t10-paint2_linear" x1="372" y1="186" x2="372" y2="326" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t10-clip1">
          <rect width="160" height="24" fill="white" transform="translate(292 277)" />
        </clipPath>
        <filter id="t10d-filter2_di" x="469" y="172" width="238" height="188" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t10l-filter2_dd" x="477" y="176" width="222" height="172" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t10-paint3_linear" x1="588" y1="186" x2="588" y2="326" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <filter id="t10d-filter3_di" x="685" y="172" width="238" height="188" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t10l-filter3_dd" x="693" y="176" width="222" height="172" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t10-paint4_linear" x1="804" y1="186" x2="804" y2="326" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t10-clip2">
          <rect width="160" height="18" fill="white" transform="translate(724 266)" />
        </clipPath>
      </defs>
    </Tile>
  )
}

/** 11 Most of a question is under the surface */
export function ArtIceberg({ label }: { label: string }) {
  return (
    <Tile label={label} box="56 38 849 539">
      <g clipPath="url(#t11-clip0)">
        <path d="M80 194C140 186 200 202 260 194C320 186 380 186 430 192" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c10)' }} />
        <path d="M540 192C600 198 660 186 720 194C780 202 820 200 880 192" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c10)' }} />
        <path d="M430 192L452 130L478 148L506 118L540 192" strokeLinecap="round" strokeLinejoin="round" style={{ fill: 'var(--tl-c36)', stroke: 'var(--tl-c22)' }} />
        <path d="M430 192L352 252L318 362L350 472L440 542L560 538L640 442L662 332L630 242L540 192" strokeLinecap="round" strokeLinejoin="round" style={{ fill: 'var(--tl-c26)', stroke: 'var(--tl-c18)' }} />
        <path d="M336 286H337.5M648 286H646.5M342.5 286H345.5M350.5 286H353.5M358.5 286H361.5M366.5 286H369.5M374.5 286H377.5M382.5 286H385.5M390.5 286H393.5M398.5 286H401.5M406.5 286H409.5M414.5 286H417.5M422.5 286H425.5M430.5 286H433.5M438.5 286H441.5M446.5 286H449.5M454.5 286H457.5M462.5 286H465.5M470.5 286H473.5M478.5 286H481.5M486.5 286H489.5M494.5 286H497.5M502.5 286H505.5M510.5 286H513.5M518.5 286H521.5M526.5 286H529.5M534.5 286H537.5M542.5 286H545.5M550.5 286H553.5M558.5 286H561.5M566.5 286H569.5M574.5 286H577.5M582.5 286H585.5M590.5 286H593.5M598.5 286H601.5M606.5 286H609.5M614.5 286H617.5M622.5 286H625.5M630.5 286H633.5M638.5 286H641.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-line-3)' }} />
        <path d="M320 368H321.5M656 368H654.5M326.5 368H329.5M334.5 368H337.5M342.5 368H345.5M350.5 368H353.5M358.5 368H361.5M366.5 368H369.5M374.5 368H377.5M382.5 368H385.5M390.5 368H393.5M398.5 368H401.5M406.5 368H409.5M414.5 368H417.5M422.5 368H425.5M430.5 368H433.5M438.5 368H441.5M446.5 368H449.5M454.5 368H457.5M462.5 368H465.5M470.5 368H473.5M478.5 368H481.5M486.5 368H489.5M494.5 368H497.5M502.5 368H505.5M510.5 368H513.5M518.5 368H521.5M526.5 368H529.5M534.5 368H537.5M542.5 368H545.5M550.5 368H553.5M558.5 368H561.5M566.5 368H569.5M574.5 368H577.5M582.5 368H585.5M590.5 368H593.5M598.5 368H601.5M606.5 368H609.5M614.5 368H617.5M622.5 368H625.5M630.5 368H633.5M638.5 368H641.5M646.5 368H649.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-line-3)' }} />
        <path d="M346 454H347.49M632 454H630.51M352.45 454H355.43M360.4 454H363.38M368.34 454H371.32M376.29 454H379.27M384.23 454H387.21M392.18 454H395.16M400.12 454H403.1M408.07 454H411.05M416.01 454H418.99M423.95 454H426.93M431.9 454H434.88M439.84 454H442.82M447.79 454H450.77M455.73 454H458.71M463.68 454H466.66M471.62 454H474.6M479.57 454H482.55M487.51 454H490.49M495.45 454H498.43M503.4 454H506.38M511.34 454H514.32M519.29 454H522.27M527.23 454H530.21M535.18 454H538.16M543.12 454H546.1M551.07 454H554.04M559.01 454H561.99M566.96 454H569.93M574.9 454H577.88M582.84 454H585.82M590.79 454H593.77M598.73 454H601.71M606.68 454H609.66M614.62 454H617.6M622.57 454H625.54" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-line-3)' }} />
        <path d="M258 110H250V182H258" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c10)' }} />
        <path d="M258 206H250V542H258" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c10)' }} />
        <g style={{ filter: 'var(--tl-dk, url(#t11d-filter0_i))' }}>
          <rect x="366" y="58" width="248" height="36" rx="10" style={{ fill: 'var(--tl-card)' }} />
          <rect x="366.5" y="58.5" width="247" height="35" rx="9.5" style={{ stroke: 'var(--tl-c3)' }} />
          <rect x="379" y="66" width="20" height="20" rx="10" fill="url(#t11-pattern0)" />
          <rect x="379.5" y="66.5" width="19" height="19" rx="9.5" style={{ stroke: 'var(--tl-c4)' }} />
          <text x="409" y="81" fontSize="13" style={{ fill: 'var(--tl-ink)' }}>Why did supplier costs go up?</text>
        </g>
        <text x="133" y="150" fontSize="12" style={{ fill: 'var(--tl-c2)' }}>What Omar types</text>
        <text x="148" y="369" fontSize="12" style={{ fill: 'var(--tl-c2)' }}>What happens,</text>
        <text x="144" y="387" fontSize="12" style={{ fill: 'var(--tl-c2)' }}>shown as steps</text>
        <g clipPath="url(#t11-clip1)">
          <g clipPath="url(#t11-clip2)">
            <path d="M431 232C434.31 232 437 229.31 437 226C437 222.69 434.31 220 431 220C427.69 220 425 222.69 425 226C425 229.31 427.69 232 431 232Z" style={{ fill: 'var(--tl-green)' }} />
            <path d="M428.25 226.25L430.15 228.15L433.75 224.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
            <text x="446" y="231" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Find the invoices</text>
          </g>
          <text x="417" y="250" fontSize="11" className="m" style={{ fill: 'var(--tl-ink-4)' }}>finance folders, email</text>
        </g>
        <g clipPath="url(#t11-clip3)">
          <g clipPath="url(#t11-clip4)">
            <path d="M451.5 318C454.81 318 457.5 315.31 457.5 312C457.5 308.69 454.81 306 451.5 306C448.19 306 445.5 308.69 445.5 312C445.5 315.31 448.19 318 451.5 318Z" style={{ fill: 'var(--tl-green)' }} />
            <path d="M448.75 312.25L450.65 314.15L454.25 310.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
            <text x="466.5" y="317" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Read them</text>
          </g>
          <text x="431" y="336" fontSize="11" className="m" style={{ fill: 'var(--tl-ink-4)' }}>three scanned PDFs</text>
        </g>
        <g clipPath="url(#t11-clip5)">
          <g clipPath="url(#t11-clip6)">
            <path d="M443.5 402C446.81 402 449.5 399.31 449.5 396C449.5 392.69 446.81 390 443.5 390C440.19 390 437.5 392.69 437.5 396C437.5 399.31 440.19 402 443.5 402Z" style={{ fill: 'var(--tl-green)' }} />
            <path d="M440.75 396.25L442.65 398.15L446.25 394.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
            <text x="458.5" y="401" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Do the maths</text>
          </g>
          <text x="431" y="420" fontSize="11" className="m" style={{ fill: 'var(--tl-ink-4)' }}>totals by supplier</text>
        </g>
        <g clipPath="url(#t11-clip7)">
          <g clipPath="url(#t11-clip8)">
            <path d="M445.25 482C445.25 484.9 442.9 487.25 440 487.25C437.1 487.25 434.75 484.9 434.75 482C434.75 479.1 437.1 476.75 440 476.75C442.9 476.75 445.25 479.1 445.25 482Z" strokeWidth="1.5" style={{ stroke: 'var(--tl-ink-solid)' }} />
            <path d="M440 478.5C440.93 478.5 441.82 478.87 442.48 479.52C443.13 480.18 443.5 481.07 443.5 482C443.5 482.93 443.13 483.82 442.48 484.48C441.82 485.13 440.93 485.5 440 485.5V478.5Z" style={{ fill: 'var(--tl-ink-solid)' }} />
            <text x="455" y="487" fontSize="13" className="b" style={{ fill: 'var(--tl-ink)' }}>Write the note</text>
          </g>
          <text x="433.5" y="506" fontSize="11" className="m" style={{ fill: 'var(--tl-ink-4)' }}>in Finance’s tone</text>
        </g>
      </g>
      <defs>
        <clipPath id="t11-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <filter id="t11d-filter0_i" x="366" y="58" width="248" height="36" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <pattern id="t11-pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t11-image0" transform="scale(0.00390625)" />
        </pattern>
        <clipPath id="t11-clip1">
          <rect width="146" height="39" fill="white" transform="translate(417 216)" />
        </clipPath>
        <clipPath id="t11-clip2">
          <rect width="132" height="20" fill="white" transform="translate(424 216)" />
        </clipPath>
        <clipPath id="t11-clip3">
          <rect width="119" height="39" fill="white" transform="translate(431 302)" />
        </clipPath>
        <clipPath id="t11-clip4">
          <rect width="92" height="20" fill="white" transform="translate(444.5 302)" />
        </clipPath>
        <clipPath id="t11-clip5">
          <rect width="119" height="39" fill="white" transform="translate(431 386)" />
        </clipPath>
        <clipPath id="t11-clip6">
          <rect width="108" height="20" fill="white" transform="translate(436.5 386)" />
        </clipPath>
        <clipPath id="t11-clip7">
          <rect width="114" height="39" fill="white" transform="translate(433 472)" />
        </clipPath>
        <clipPath id="t11-clip8">
          <rect width="114" height="20" fill="white" transform="translate(433 472)" />
        </clipPath>
        <image id="t11-image0" width="256" height="256" href="/projects/telemetric/avatar-d60d4bc5.webp" preserveAspectRatio="none" />
      </defs>
    </Tile>
  )
}

/** 12 Digging through the layers */
export function ArtDigging({ label }: { label: string }) {
  return (
    <Tile label={label} box="102 38 757 540">
      <g clipPath="url(#t12-clip0)">
        <path d="M181.43 494.38V89.45" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c10)' }} />
        <path d="M181.43 494.38H742.11" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c10)' }} />
        <path d="M176.23 97.75L181.43 89.45L186.62 97.75" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c9)' }} />
        <path d="M733.8 489.19L742.11 494.38L733.8 499.57" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c9)' }} />
        <path d="M181.43 380.17C211.72 380.17 240.77 392.2 262.19 413.62C283.61 435.04 295.64 464.09 295.64 494.38" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c3)' }} />
        <path d="M181.43 286.72C236.5 286.72 289.32 308.6 328.26 347.55C367.21 386.49 389.08 439.31 389.08 494.38" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c3)' }} />
        <path d="M181.43 193.28C261.28 193.28 337.87 225 394.34 281.47C450.81 337.94 482.53 414.52 482.53 494.38" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c3)' }} />
        <path d="M181.43 99.83C286.07 99.83 386.42 141.4 460.42 215.39C534.41 289.38 575.98 389.74 575.98 494.38" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c3)' }} />
        <path d="M347.92 401.31C411.99 337.24 447.49 268.87 427.21 248.59C406.94 228.32 338.57 263.82 274.5 327.89C210.44 391.95 174.94 460.32 195.21 480.6C215.49 500.87 283.86 465.37 347.92 401.31Z" strokeWidth="1.04" style={{ fill: 'var(--tl-c37)', stroke: 'var(--tl-c24)' }} />
        <path d="M492.92 236.88H669.43" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c18)' }} />
        <path d="M661.12 231.69L669.43 236.88L661.12 242.08" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c24)' }} />
        <path d="M181.43 502.69V542.14" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c10)' }} />
        <path d="M176.23 533.84L181.43 542.14L186.62 533.84" strokeWidth="1.04" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c9)' }} />
        <text x="205.31" y="459.5" fontSize="13.5" style={{ fill: 'var(--tl-ink-2)' }}>Files</text>
        <text x="274.87" y="387.1" fontSize="13.5" style={{ fill: 'var(--tl-ink-2)' }}>Facts</text>
        <text x="334.06" y="318.3" fontSize="13.5" style={{ fill: 'var(--tl-ink-2)' }}>Answers</text>
        <text x="389.09" y="241.5" fontSize="13.5" className="b" style={{ fill: 'var(--tl-ink)' }}>How we work</text>
        <rect x="683.96" y="221.31" width="150.92" height="31.15" rx="8.31" style={{ fill: 'var(--tl-ink)' }} />
        <text x="696.42" y="241.4" fontSize="13.5" className="b" style={{ fill: 'var(--tl-well)' }}>Surface know-how</text>
        <text x="126.4" y="70.2" fontSize="12.46" style={{ fill: 'var(--tl-c2)' }}>Company context</text>
        <text x="669.43" y="521" fontSize="12.46" style={{ fill: 'var(--tl-c2)' }}>Confidence</text>
        <text x="198.04" y="539.5" fontSize="12.46" style={{ fill: 'var(--tl-c2)' }}>Searched on everyone’s behalf</text>
      </g>
      <defs>
        <clipPath id="t12-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
      </defs>
    </Tile>
  )
}

/** 13 Knowing what to ask is the wall */
export function ArtWall({ label }: { label: string }) {
  return (
    <Tile label={label} box="42 34 875 544">
      <g clipPath="url(#t13-clip0)">
        <path d="M66.56 365.58H892.8" strokeWidth="1.29" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c10)' }} />
        <path d="M376.4 55.74V365.58" strokeWidth="2.58" strokeLinecap="round" style={{ stroke: 'var(--tl-c38)' }} />
        <path d="M314.43 81.56C340.25 76.4 355.75 78.98 368.66 89.31" strokeWidth="1.29" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c18)' }} />
        <path d="M358.33 81.56L368.66 89.31L355.75 91.89" strokeWidth="1.29" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c9)' }} />
        <path d="M247.3 383.66C247.61 384.44 247.94 385.23 248.28 386M647.51 386.24C647.08 386.97 646.63 387.69 646.18 388.41M251.81 392.84C252.67 394.29 253.59 395.72 254.56 397.12M259.25 403.21C260.34 404.5 261.48 405.77 262.68 407.02M268.18 412.34C269.45 413.48 270.76 414.6 272.11 415.7M278.19 420.32C279.58 421.32 281.01 422.29 282.48 423.26M288.94 427.27C290.42 428.14 291.92 428.99 293.45 429.82M300.22 433.33C301.76 434.08 303.32 434.83 304.91 435.55M311.89 438.61C313.47 439.27 315.07 439.91 316.69 440.55M323.84 443.21C325.45 443.78 327.07 444.34 328.72 444.88M336.01 447.2C337.64 447.69 339.28 448.18 340.94 448.65M348.35 450.65C350 451.07 351.65 451.49 353.32 451.88M360.83 453.6C362.49 453.96 364.15 454.31 365.82 454.65M373.41 456.09C375.07 456.39 376.75 456.68 378.43 456.96M386.03 458.14C387.71 458.39 389.41 458.62 391.11 458.85M398.72 459.78C400.42 459.98 402.12 460.16 403.83 460.33M411.47 461.03C413.17 461.18 414.87 461.31 416.58 461.43M424.25 461.9C425.96 461.99 427.66 462.07 429.37 462.14M437.05 462.39C438.76 462.43 440.46 462.46 442.17 462.48M449.86 462.51C451.56 462.5 453.27 462.48 454.98 462.45M462.66 462.25C464.37 462.19 466.07 462.13 467.78 462.05M475.45 461.62C477.16 461.51 478.86 461.39 480.56 461.26M488.21 460.6C489.92 460.44 491.62 460.26 493.32 460.08M500.94 459.18C502.64 458.96 504.33 458.74 506.02 458.5M513.62 457.34C515.31 457.07 516.98 456.79 518.65 456.49M526.24 455.07C527.91 454.74 529.58 454.39 531.24 454.04M538.74 452.33C540.41 451.93 542.07 451.52 543.72 451.1M551.12 449.1C552.78 448.63 554.42 448.15 556.05 447.65M563.33 445.34C564.97 444.79 566.6 444.23 568.22 443.65M575.39 440.97C576.99 440.34 578.58 439.7 580.15 439.04M587.19 435.96C588.75 435.25 590.28 434.51 591.81 433.77M598.65 430.24C600.15 429.43 601.63 428.6 603.1 427.75M609.68 423.74C611.12 422.81 612.53 421.87 613.91 420.92M620.14 416.36C621.49 415.32 622.82 414.26 624.11 413.18M629.87 408.05C631.11 406.87 632.31 405.68 633.49 404.46M638.63 398.73C639.73 397.42 640.79 396.09 641.81 394.73" strokeWidth="1.29" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c18)' }} />
        <path d="M635.89 393.98L648.8 381.07L652.68 399.15" strokeWidth="1.29" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c24)' }} />
        <text x="134.98" y="87.7" fontSize="16.78" style={{ fill: 'var(--tl-c15)' }}>Knowing what to ask</text>
        <rect x="229.23" y="326.85" width="36.15" height="36.15" rx="18.07" fill="url(#t13-pattern0)" />
        <rect x="230.13" y="327.76" width="34.34" height="34.34" rx="17.17" strokeWidth="1.81" style={{ stroke: 'var(--tl-c4)' }} />
        <g style={{ filter: 'var(--tl-dk, url(#t13d-filter0_di)) var(--tl-lt, url(#t13l-filter0_dd))' }}>
          <rect x="531.32" y="133.2" width="258.2" height="162.85" rx="15.49" fill="url(#t13-paint1_linear)" />
          <rect x="531.97" y="133.85" width="256.91" height="161.56" rx="14.85" strokeWidth="1.29" style={{ stroke: 'var(--tl-c3)' }} />
          <g clipPath="url(#t13-clip1)">
            <rect x="551.33" y="153.21" width="34.86" height="34.86" rx="8.39" strokeWidth="1.29" style={{ stroke: 'var(--tl-line-2)' }} />
            <path d="M566.5 172.33L571.02 167.82M574.41 165.19V177.98L571.59 176.85L568.76 177.98L565.94 176.85L563.11 177.98V165.19C563.11 164.35 563.72 163.64 564.55 163.54C565.93 163.38 567.34 163.3 568.76 163.3C570.19 163.3 571.59 163.38 572.97 163.54C573.8 163.64 574.41 164.35 574.41 165.19ZM567.07 168.38H567.07V168.39H567.07V168.38ZM567.35 168.38C567.35 168.54 567.22 168.66 567.07 168.66C566.91 168.66 566.78 168.54 566.78 168.38C566.78 168.22 566.91 168.1 567.07 168.1C567.22 168.1 567.35 168.22 567.35 168.38ZM570.46 171.77H570.46V171.78H570.46V171.77ZM570.74 171.77C570.74 171.93 570.61 172.05 570.46 172.05C570.3 172.05 570.17 171.93 570.17 171.77C570.17 171.61 570.3 171.49 570.46 171.49C570.61 171.49 570.74 171.61 570.74 171.77Z" strokeWidth="1.13" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c11)' }} />
            <path d="M760.21 164.02C760.55 163.21 761.7 163.21 762.03 164.02L763.6 167.79L767.67 168.12C768.55 168.19 768.9 169.28 768.24 169.85L765.13 172.51L766.08 176.48C766.29 177.34 765.36 178.01 764.61 177.55L761.12 175.43L757.64 177.55C756.89 178.01 755.96 177.34 756.16 176.48L757.11 172.51L754.01 169.85C753.34 169.28 753.7 168.19 754.57 168.12L758.64 167.79L760.21 164.02Z" fillRule="evenodd" clipRule="evenodd" style={{ fill: 'var(--tl-ink-soft)' }} />
          </g>
          <text x="550.69" y="223.2" fontSize="16.78" className="b" style={{ fill: 'var(--tl-ink)' }}>The work itself</text>
          <rect x="550.69" y="245.7" width="193.65" height="7.75" rx="3.87" style={{ fill: 'var(--tl-c1)' }} />
          <rect x="550.69" y="268.94" width="129.1" height="7.75" rx="3.87" style={{ fill: 'var(--tl-c1)' }} />
        </g>
        <rect x="301.52" y="505.01" width="292.98" height="38.73" rx="10.33" style={{ fill: 'var(--tl-ink)' }} />
        <text x="317.02" y="530.4" fontSize="16.78" className="b" style={{ fill: 'var(--tl-well)' }}>Start from what they already do</text>
      </g>
      <defs>
        <clipPath id="t13-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <pattern id="t13-pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t13-image0" transform="scale(0.00390625)" />
        </pattern>
        <filter id="t13d-filter0_di" x="500.34" y="115.13" width="320.17" height="224.81" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="12.91" />
          <feGaussianBlur stdDeviation="15.49" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.35 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_276_23" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1.29" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect2_innerShadow_276_23" />
        </filter>
        <filter id="t13l-filter0_dd" x="515.32" y="123.2" width="290.2" height="194.85" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_276_23" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
          <feBlend mode="normal" in2="effect1_dropShadow_276_23" result="effect2_dropShadow_276_23" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_276_23" result="shape" />
        </filter>
        <linearGradient id="t13-paint1_linear" x1="660.42" y1="133.2" x2="660.42" y2="296.05" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--tl-card-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--tl-card-foot)' }} />
        </linearGradient>
        <clipPath id="t13-clip1">
          <rect width="219.47" height="36.15" fill="white" transform="translate(550.69 152.57)" />
        </clipPath>
        <image id="t13-image0" width="256" height="256" href="/projects/telemetric/avatar-d60d4bc5.webp" preserveAspectRatio="none" />
      </defs>
    </Tile>
  )
}

/** 14 Stairs for specialists, a ramp for everyone */
export function ArtStairsRamp({ label }: { label: string }) {
  return (
    <Tile label={label} box="33 97 894 421">
      <g clipPath="url(#t14-clip0)">
        <path d="M57 405H157V361H217V317H277V273H337V229H397V185H457" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c18)' }} />
        <path d="M457 185V147" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c9)' }} />
        <path d="M547 405H887V215L547 405Z" strokeLinecap="round" strokeLinejoin="round" style={{ fill: 'var(--tl-c26)', stroke: 'var(--tl-c18)' }} />
        <path d="M607 371V347" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c28)' }} />
        <path d="M707 316V292" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c28)' }} />
        <path d="M807 260V236" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-c28)' }} />
        <text x="104" y="397" fontSize="11" className="m" style={{ fill: 'var(--tl-c2)' }}>Drivers</text>
        <text x="171" y="353.1" fontSize="11" className="m" style={{ fill: 'var(--tl-c2)' }}>Models</text>
        <text x="224" y="309" fontSize="11" className="m" style={{ fill: 'var(--tl-c2)' }}>Serving</text>
        <text x="291" y="265.1" fontSize="11" className="m" style={{ fill: 'var(--tl-c2)' }}>Search</text>
        <text x="344" y="221" fontSize="11" className="m" style={{ fill: 'var(--tl-c2)' }}>Sign-in</text>
        <text x="411" y="177.1" fontSize="11" className="m" style={{ fill: 'var(--tl-c2)' }}>Access</text>
        <path d="M457.25 144.69C457.56 144.69 457.81 144.94 457.81 145.25V145.66L459.19 145.31C460.88 144.89 462.67 145.08 464.24 145.86L464.32 145.9C465.61 146.55 467.09 146.72 468.5 146.39L470.83 145.84C471.01 145.8 471.2 145.85 471.33 145.97C471.47 146.09 471.54 146.27 471.52 146.45C471.38 147.72 471.31 149.01 471.31 150.31C471.31 151.63 471.38 152.93 471.52 154.21C471.56 154.49 471.37 154.75 471.09 154.81L468.76 155.36C467.09 155.75 465.34 155.55 463.81 154.78L463.73 154.75C462.41 154.08 460.9 153.92 459.46 154.28L457.81 154.69V158.75C457.81 159.06 457.56 159.31 457.25 159.31C456.94 159.31 456.69 159.06 456.69 158.75V145.25C456.69 144.94 456.94 144.69 457.25 144.69Z" fillRule="evenodd" clipRule="evenodd" style={{ fill: 'var(--tl-ink-full)' }} />
        <text x="434" y="130" fontSize="12" style={{ fill: 'var(--tl-c15)' }}>Working AI</text>
        <rect x="63" y="375" width="28" height="28" rx="14" fill="url(#t14-pattern0)" />
        <rect x="63.7" y="375.7" width="26.6" height="26.6" rx="13.3" strokeWidth="1.4" style={{ stroke: 'var(--tl-c4)' }} />
        <rect x="89.5" y="345.5" width="21" height="21" rx="10.5" style={{ stroke: 'var(--tl-c10)' }} />
        <text x="96.5" y="360" fontSize="12" style={{ fill: 'var(--tl-c15)' }}>?</text>
        <g style={{ filter: 'var(--tl-dk, url(#t14d-filter0_i))' }}>
          <rect x="541" y="319" width="133" height="28" rx="8" style={{ fill: 'var(--tl-card)' }} />
          <rect x="541.5" y="319.5" width="132" height="27" rx="7.5" style={{ stroke: 'var(--tl-line-3)' }} />
          <text x="552" y="337" fontSize="12" style={{ fill: 'var(--tl-ink)' }}>How many people?</text>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t14d-filter1_i))' }}>
          <rect x="643" y="264" width="128" height="28" rx="8" style={{ fill: 'var(--tl-card)' }} />
          <rect x="643.5" y="264.5" width="127" height="27" rx="7.5" style={{ stroke: 'var(--tl-line-3)' }} />
          <text x="654" y="282" fontSize="12" style={{ fill: 'var(--tl-ink)' }}>What will they do?</text>
        </g>
        <g style={{ filter: 'var(--tl-dk, url(#t14d-filter2_i))' }}>
          <rect x="760" y="208" width="94" height="28" rx="8" style={{ fill: 'var(--tl-card)' }} />
          <rect x="760.5" y="208.5" width="93" height="27" rx="7.5" style={{ stroke: 'var(--tl-line-3)' }} />
          <text x="771" y="226" fontSize="12" style={{ fill: 'var(--tl-ink)' }}>Looks right?</text>
        </g>
        <rect x="861" y="187" width="28" height="28" rx="14" fill="url(#t14-pattern1)" />
        <rect x="861.7" y="187.7" width="26.6" height="26.6" rx="13.3" strokeWidth="1.4" style={{ stroke: 'var(--tl-c4)' }} />
        <path d="M896 178C899.31 178 902 175.31 902 172C902 168.69 899.31 166 896 166C892.69 166 890 168.69 890 172C890 175.31 892.69 178 896 178Z" style={{ fill: 'var(--tl-green)' }} />
        <path d="M893.25 172.25L895.15 174.15L898.75 170.15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--tl-card)' }} />
        <g style={{ filter: 'var(--tl-dk, url(#t14d-filter3_i))' }}>
          <rect x="203" y="453" width="148" height="30" rx="8" style={{ fill: 'var(--tl-card)' }} />
          <rect x="203.5" y="453.5" width="147" height="29" rx="7.5" style={{ stroke: 'var(--tl-c3)' }} />
          <text x="216" y="473" fontSize="13" style={{ fill: 'var(--tl-c15)' }}>Built for specialists</text>
        </g>
        <rect x="640" y="453" width="155" height="30" rx="8" style={{ fill: 'var(--tl-ink)' }} />
        <text x="652" y="473" fontSize="13" className="b" style={{ fill: 'var(--tl-well)' }}>A ramp for everyone</text>
      </g>
      <defs>
        <clipPath id="t14-clip0">
          <rect width="960" height="600" rx="16" fill="white" />
        </clipPath>
        <pattern id="t14-pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t14-image0" transform="scale(0.00390625)" />
        </pattern>
        <filter id="t14d-filter0_i" x="541" y="319" width="133" height="28" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <filter id="t14d-filter1_i" x="643" y="264" width="128" height="28" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <filter id="t14d-filter2_i" x="760" y="208" width="94" height="28" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <pattern id="t14-pattern1" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use href="#t14-image0" transform="scale(0.00390625)" />
        </pattern>
        <filter id="t14d-filter3_i" x="203" y="453" width="148" height="30" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_276_23" />
        </filter>
        <image id="t14-image0" width="256" height="256" href="/projects/telemetric/avatar-0044b564.webp" preserveAspectRatio="none" />
      </defs>
    </Tile>
  )
}
