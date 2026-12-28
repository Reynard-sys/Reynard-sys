const ink = "#1b1136";
const repeat = (n, fn) => Array.from({ length:n }, (_, i) => fn(i)).join("");
// Captain Reynard's crest and three-masted flagship, based on the portfolio's
// ship-atlas and ship-models. The three sails share the same fox insignia.
export function crest(x,y,s,color="#fff1dc",mask="#341527") {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${color}" stroke="none">
    <path stroke="${color}" stroke-linecap="round" stroke-width="26" d="M-170 150L170 -20M170 150L-170 -20"/>
    <path d="M-150 -170L-52 -96C-20 -108 20 -108 52 -96L150 -170C158 -84 142 -30 112 6C104 56 52 96 26 162C14 180 -14 180 -26 162C-52 96 -104 56 -112 6C-142 -30 -158 -84 -150 -170Z"/>
    <path fill="${mask}" d="M-128-128L-72-82L-112-42ZM128-128L72-82L112-42ZM-92-20L-26 24C-40 56-84 40-92-20ZM92-20L26 24C40 56 84 40 92-20ZM-18 124H18L0 150Z"/>
  </g>`;
}
export function flagship() {
  const gold="#ffc44a", red="#cd1734", wood="#5b3240";
  function mast(x,y,s) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-5-17H5L8 268H-8Z" fill="${wood}"/>
      <path d="M-15-6H15L10 5H-10Z" fill="${red}"/>
      <path d="M-16-6H16" stroke="${gold}" stroke-width="3"/>
      <path d="M-73 9H74" stroke-width="9"/><path d="M-73 8H74" stroke="${wood}" stroke-width="4"/>
      <path d="M-64 9H66Q23 82 67 153Q-6 137-64 157Q-114 92-64 9Z" fill="${red}"/>
      <path d="M-61 11H62Q51 30 49 52Q11 25-80 55Z" fill="#fb3a3a" stroke="none"/>
      <path d="M-84 110Q-35 143 49 110L62 149Q-1 133-63 154Z" fill="#93112c" stroke="none"/>
      ${repeat(5,i=>`<path d="M${-52+i*26} 11q-44 74 0 137" fill="none" stroke="#71132a" stroke-width="1.4" opacity=".58"/>`)}
      <path d="M-68 20H59M-68 147Q-5 130 60 144" stroke="${gold}" stroke-width="2" fill="none"/>
      ${crest(-18,79,.27)}
    </g>`;
  }
  return `<g transform="rotate(-7 0 240)" stroke="${ink}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-151 245L-83 102L0 48L101 116L161 249M-92 251L0 50L119 258M-11 260L105 122L143 254M-83 100L38 268" fill="none" stroke-width="2.4"/>
    <path d="M0 68V8" stroke-width="6"/><circle cy="8" r="5" fill="${gold}"/>
    <path d="M2 12C33-1 43 30 86 17L69 34L80 46C46 56 36 32 2 47Z" fill="#22192e"/>
    ${crest(33,29,.078)}
    ${mast(105,128,.7)}${mast(-84,107,.79)}${mast(0,65,1.07)}
    <path d="M-119 245L-139 172M-92 238L-117 191M54 251L57 174M110 251L153 185" fill="none" stroke-width="2"/>
    <path d="M51 268V223H126V257" fill="${wood}"/>
    ${repeat(4,i=>`<rect x="${58+i*16}" y="229" width="11" height="18" rx="4" fill="${gold}"/>`)}
    <path d="M44 222H132L124 214H50Z" fill="${gold}"/>
    <path d="M102 263Q155 255 166 209Q186 262 117 288" fill="#f45724"/>
    <path d="M150 233L166 209Q175 223 166 244L160 236L156 245Z" fill="#fff1dc" stroke-width="2"/>
    <path d="M-154 214Q-40 281 140 236Q110 326 49 344H-72Q-121 329-154 214Z" fill="#322038" stroke-width="5"/>
    <path d="M-141 245Q-5 300 127 258L111 282Q-23 317-127 274Z" fill="${red}"/>
    <path d="M-147 223Q-36 285 139 240L135 251Q-13 299-143 234ZM-123 284Q-26 323 107 290L100 298Q-26 330-119 292Z" fill="${gold}" stroke-width="2"/>
    ${repeat(7,i=>`<circle cx="${-87+31*i}" cy="${286-Math.pow(i-3,2)*1.42}" r="9" fill="${gold}" stroke-width="2.5"/><circle cx="${-87+31*i}" cy="${286-Math.pow(i-3,2)*1.42}" r="5" fill="${ink}" stroke="none"/>`)}
    <g transform="translate(-130 215) rotate(4)">
      <path d="M-23 3L-36-55L3-28L48-58L35-7L50 19L33 21L39 32L14 44L-9 37L-39 7Z" fill="#ff6a25"/>
      <path d="M-20-14L-28-40L-9-24M10-18L36-43L26-13" fill="#572039" stroke-width="2"/>
      <path d="M-39 7L-17-9L3 4L31-5L47 14L27 15L35 26L10 39L-11 28Z" fill="#fff1dc" stroke="none"/>
      <path d="M-14 0L-42 7Q-22 32 5 19M-9-7L14-14Q6 6-9-7Z" fill="#ffce39"/>
      <path d="M-47 7L-31 6L-37 15Z" fill="${ink}"/>
      <path d="M-17 19Q-1 23 10 13" fill="none" stroke-width="2"/>
    </g>
  </g>`;
}
