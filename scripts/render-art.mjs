import { crest, flagship } from "./flagship.mjs";
// Render from the built portfolio beside this checkout (or set PORTFOLIO).
// npm install --no-save playwright && npx playwright install chromium
// node scripts/render-art.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const root = path.resolve(process.env.PORTFOLIO || "../portfolio");
const fromPortfolio = createRequire(path.join(root, "package.json"));
const sharp = fromPortfolio("sharp");
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright");
const cssDir = path.join(root, ".next/static/css");
const css = fs.readdirSync(cssDir).filter(f => f.endsWith(".css"))
  .map(f => fs.readFileSync(path.join(cssDir, f), "utf8")).join("");
const fonts = [...css.matchAll(/@font-face\{[^}]*unicode-range:u\+00\?\?[^}]*\}/gi)]
  .map(([face]) => face.replace(/url\(([^)]+)\)/, (_, url) =>
    'url(data:font/woff2;base64,' + fs.readFileSync(root + url.replace('/_next/', '/.next/')).toString('base64') + ')')).join("");
if (!fonts.includes("Dela Gothic One")) throw Error("Build the portfolio to get the display font.");
const asset = name => pathToFileURL(path.join(root, "public/arcade/king", name));
const ink = "#1b1136";
const repeat = (n, fn) => Array.from({ length:n }, (_, i) => fn(i)).join("");
const star = (x,y,s,c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-1 Q.07-.05 .8 0 Q.07 .05 0 1 Q-.07 .05-.8 0 Q-.07-.05 0-1" fill="${c}" stroke="none"/>`;
const dots = (id,size,r,fill) => `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="${fill}"/></pattern>`;
function rays(x,y,n,fill) {
  return `<g transform="translate(${x} ${y})" fill="${fill}">` + repeat(n, i =>
    `<path d="M0 0L-37 -1400H${i%3===0?170:65}Z" transform="rotate(${i*360/n})"/>`) + '</g>';
}

function captain(night) {
  return `<g transform="translate(0 -94)" stroke="${ink}" stroke-width="4" fill="#ffca55">
    ${[-1,1].map(k=>`<path transform="scale(${k} 1)" d="M42-8L121-18L110-7L64 0L100-2L90 7L62 8L80 13L67 20H44Z"/>`).join("")}
    <circle r="60"/><circle r="52" fill="none"/>
    ${repeat(12,i=>`<circle cy="56" r="1.8" stroke="none" fill="${ink}" transform="rotate(${i*30})"/>`)}
    <clipPath id="port"><circle r="51"/></clipPath>
    <image href="${asset('reynard'+(night?'-duel':'')+'.webp')}" x="-51" y="-51" width="102" height="102" clip-path="url(#port)"/>
  </g>`;
}
function horizon(night) {
  let seed=31;
  const rnd = n => ((seed = seed * 16807 % 2147483647) / 2147483647) * n;
  const sky=night?["#100b2e","#4a1b8e","#ff9866"]:["#69ceff","#bbf1ff","#fff7d1"];
  const sea=night?["#a16df9","#6037bc","#39227e","#1c1348"]:["#43d7f6","#199ae2","#2165c9","#1b3394"];
  const cloud=night?"#2c1a60":"white", shade=night?"#190f40":"#c4e0ff";
  const foam=night?"#c1afff":"#fff", gold=night?"#ffcf59":"#ffcd36";
  const title=night?"#ffcb44":"#fff";
  const waves=amp => "M-50 0 "+repeat(23,i=>`Q${i*50-25} ${amp*(.4+rnd(1))} ${i*50} ${-rnd(amp)}`) + 'V120H-50Z';
  function puff(x,y,s) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-16 55Q-24 31 7 30Q13 2 41 14C49-17 80-21 97-16C102-55 178-71 193-13Q229-22 242 11Q268 5 278 31Q307 27 316 55Z" fill="${cloud}" stroke="${night?'#9052ed':'#fff'}" stroke-width="2"/>
    <path d="M-14 55Q16 40 35 46Q58 21 80 35Q90 6 114 12C127-9 158-4 165 17Q217-4 228 33Q264 26 281 49L309 55Z" fill="${shade}"/>
    <path d="M36 15Q51-17 87-8Q60-8 46 17 M121-17Q149-53 179-18Q143-43 121-17" fill="${night?'#693cb2':'#e6f6ff'}"/></g>`;
  }
  return `<defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset=".68" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient>
    ${dots("screen",6,1.2,night?"#d6baff":"#1979b7")}
    <radialGradient id="sun"><stop offset=".53" stop-color="#fff4bc"/><stop offset="1" stop-color="${night?'#feaa46':'white'}" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1000" height="308" fill="url(#sky)"/>
    <g opacity=".16">${rays(787,170,35,night?"#b071ff":"white")}</g>
    <rect width="1000" height="308" fill="url(#screen)" opacity=".16"/>
    <circle cx="787" cy="170" r="238" fill="url(#sun)" opacity=".7"/>
    <circle cx="787" cy="170" r="143" fill="${night?'#ffcb61':'#fff7be'}"/>
    <circle cx="787" cy="170" r="152" fill="none" stroke="#fff4ce" stroke-width="2"/>
    ${night?'<circle cx="787" cy="170" r="133" fill="#1e1039"/><circle cx="787" cy="170" r="130" fill="url(#screen)" opacity=".16"/>':''}
    ${night?repeat(85,()=>star(rnd(1000),rnd(235),1+rnd(3),"#f7deff")):""}
    ${puff(-212,78,1.17)}${puff(875,107,.92)}
    ${puff(-98,239,1.36)}${puff(132,282,.58)}${puff(441,250,1.2)}${puff(829,238,1.24)}
    <path d="M0 270L22 263 42 279 49 275 96 292 111 286 140 302H0M461 304L522 295 563 269 579 277 606 258 651 286 695 305M854 306L932 268 947 273 983 231 1000 214V306" fill="${sea[2]}" opacity=".6"/>
    <path d="M0 301H1000V400H0Z" fill="${sea[0]}"/>
    ${repeat(130,()=>`<path d="M${rnd(1000)} ${302+rnd(31)}l${4+rnd(48)} -1" stroke="${foam}" stroke-width="${.6+rnd(1.7)}"/>`)}
    <path d="${waves(7)}" transform="translate(0 330)" fill="${sea[1]}" stroke="${foam}" stroke-width="4"/>
    <g transform="translate(795 4)">${flagship()}</g>
    <g fill="${foam}">
      <path d="M626 343Q608 307 585 306Q624 292 657 324Q640 275 608 272Q649 259 684 320Q672 286 668 286Q704 299 721 334L799 346Q892 313 887 289L884 318Q913 286 946 294Q913 309 914 341Z"/>
      ${repeat(55,()=>`<ellipse cx="${rnd(1)>.5?584+rnd(123):884+rnd(97)}" cy="${265+rnd(74)}" rx="${1+rnd(4)}" ry="${1+rnd(4)}"/>`)}
    </g>
    <path d="${waves(10)}" transform="translate(0 344)" fill="${sea[1]}" stroke="${foam}" stroke-width="7"/>
    <path d="${waves(11)}" transform="translate(0 357)" fill="${sea[2]}" stroke="${sea[0]}" stroke-width="4"/>
    <path d="${waves(9)}" transform="translate(0 375)" fill="${sea[3]}"/>
    ${repeat(56,()=>`<path d="M${rnd(1000)} ${341+rnd(39)}q15 3 ${16+rnd(60)} -3l-10 4Z" fill="${foam}" opacity=".52"/>`)}
    <g fill="${night?'#eddcff':ink}">
      ${[[480,59,1],[514,38,.7],[547,64,.54],[90,103,.6],[120,92,.85]].map(([x,y,s])=>`<path transform="translate(${x} ${y}) scale(${s}) rotate(-15)" d="M-15-5Q-5-6 0 1Q5-8 17-7Q7-5 0 6Q-4-2-15-5"/>`).join('')}
    </g>
    ${[[58,145,19],[99,224,10],[571,205,16],[619,118,23],[640,97,9],[917,60,15],[967,174,21],[171,55,14],[416,81,11]].map(([x,y,s],i)=>star(x,y,s,i%2?'white':night?gold:ink)).join('')}
    <g transform="translate(316 166) rotate(-4)" text-anchor="middle">
      ${captain(night)}
      <g font-family="Dela Gothic One" font-size="96" letter-spacing="-2.5" stroke-linejoin="round" paint-order="stroke">
        <text y="42" fill="${night?'#893fce':'#7439d7'}" stroke="${ink}" stroke-width="17">Reynard</text>
        <text y="32" fill="${title}" stroke="${ink}" stroke-width="13">Reynard</text>
      </g>
      <path d="M-215 80H223L204 125H-234Z" fill="${ink}"/>
      <path d="M-220 80H-228L-247 125H-239ZM228 80H236L217 125H209Z" fill="${night?gold:'#6d28d9'}"/>
      <text y="112" fill="white" font-family="Bricolage Grotesque" font-size="32" font-weight="800" letter-spacing=".2">Full-stack &amp; AI engineer</text>
    </g>`;
}

// The bounty board uses one ink plate and a different illustration for each build.
function camera() {
  return `<g transform="translate(148 143) rotate(-12)">
    <rect x="-63" y="-57" width="32" height="23" rx="6" fill="#ffcb45"/>
    <rect x="-81" y="-45" width="150" height="103" rx="18" fill="#cf3561"/>
    <rect x="-81" y="-48" width="144" height="97" rx="16" fill="#ffedc9"/>
    <path d="M-81-15H63V20H-81Z" fill="#ff5571"/>
    <circle cx="-62" cy="-31" r="7" fill="#ff4749"/>
    <rect x="13" y="-39" width="32" height="14" rx="4" fill="#6f5ead"/>
    <path d="M-62 34H-37" stroke-width="6"/>
    <circle cx="-8" cy="5" r="39" fill="#ffbd47"/>
    <circle cx="-8" cy="5" r="31" fill="#fff8ee"/>
    <circle cx="-8" cy="5" r="24" fill="#302449"/>
    <circle cx="-8" cy="5" r="14" fill="#8958d7"/>
    <circle cx="-16" cy="-4" r="7" fill="white" stroke="none"/>
    <circle cx="2" cy="13" r="3" fill="white" stroke="none"/>
    <g transform="translate(69 -4) rotate(28)">
      <rect x="-24" y="-64" width="52" height="132" fill="#fffbec"/>
      ${['#ed6796','#693898','#eb7847'].map((c,i)=>`<rect x="-17" y="${-56+i*39}" width="38" height="34" fill="${c}" stroke-width="2"/>${crest(2,-39+i*39,.072)}`).join("")}
    </g>
  </g>`;
}
function deck() {
  function card(x,y,a,base,face) {
    return `<g transform="translate(${x} ${y}) rotate(${a})">
      <rect x="-43" y="-59" width="86" height="122" rx="8" fill="#b96941"/>
      <rect x="-43" y="-63" width="86" height="121" rx="8" fill="#ffdf82"/>
      <rect x="-35" y="-54" width="70" height="102" rx="3" fill="${base}" stroke-width="3"/>
      <path d="M-33-22L0-52L33-22V10L0 40L-33 10Z" fill="#fff" stroke="none" opacity=".2"/>
      ${face}
      ${[-1,1].map(sign=>star(25*sign,41*sign-3,7,"#fff8cd")).join("")}
      <path d="M-13 39H13" stroke="#fff1dc" stroke-width="3"/>
    </g>`;
  }
  return `<g transform="translate(153 142)">
    ${card(-50,7,-22,"#227aaf",star(0,-5,35,"#9ffaff"))}
    ${card(51,7,22,"#bd2845",star(0,-5,35,"#ffd58d"))}
    ${card(0,-8,-3,"#57259d",crest(0,-4,.157,"#ffe7a3","#43154d"))}
  </g>`;
}
function windowView() {
  return `<g transform="translate(156 138) rotate(5)">
    <path d="M-76-53L59-70L72-62V60L-76 69Z" fill="#786ab4"/>
    <path d="M-76-53L59-70V52L-76 62Z" fill="#fff7e1"/>
    <path d="M-61-41L45-54V40L-61 47Z" fill="#63dafa"/>
    <circle cx="17" cy="-26" r="13" fill="#ffe165" stroke-width="2.5"/>
    <path d="M-61 2L-33-18L6 19L32-2L45 7V40L-61 47Z" fill="#7460be" stroke-width="2.5"/>
    <path d="M-61 18Q-30 8-9 24Q26 7 45 19V40L-61 47Z" fill="#34b6aa" stroke-width="2.5"/>
    <path d="M-9-48V44" stroke-width="14"/><path d="M-9-46V42" stroke="#fff7e1" stroke-width="7"/>
    <path d="M-78-54L-109-30V71L-78 62Z" fill="#f8d6ac"/>
    <path d="M-61-41L-24-69V28L-61 47Z" fill="#a0ebff" fill-opacity=".86"/>
    <path d="M-51-27L-33-44M-51-9L-33-26M6 12L33-16M22 10L34-3" stroke="white" stroke-width="5"/>
    <path d="M-96 59L71 47L92 57L-81 75Z" fill="#ffcf67"/>
  </g>`;
}
const posters = [
  ["SnappyStrip","1,500,000,000","#ff8395", camera],
  ["Aniverse Nexus","1,280,000,000","#b48cff", deck],
  ["GlassFit","1,180,000,000","#8ebdff", windowView],
];
function poster(name,price,color,art) {
  const brown="#432237";
  return `<defs>
    <radialGradient id="paper"><stop stop-color="#fff7dc"/><stop offset=".83" stop-color="#ffe9b7"/><stop offset="1" stop-color="#e6b578"/></radialGradient>
    <clipPath id="frame"><rect x="22" y="65" width="266" height="155"/></clipPath>
    ${dots('dots',5,1.15,ink)}
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
  </defs>
  <path d="M4 4L87 6L93 12L94 6L280 3L305 6L303 121L298 129L304 128L306 310L300 329L208 327L198 321L200 328L7 330L4 227L11 219L4 220Z" fill="url(#paper)" stroke="${brown}" stroke-width="4"/>
  <path d="M13 15L297 13L296 318L15 320Z" fill="none" stroke="${brown}" stroke-width="1.6"/>
  <g fill="${brown}" text-anchor="middle">
    <text x="155" y="57" font-family="Georgia,serif" font-weight="900" font-size="52" stroke="${brown}" stroke-width="1.8" textLength="222" lengthAdjust="spacingAndGlyphs">WANTED</text>
    <text x="155" y="262" font-family="Bricolage Grotesque" font-size="${name==="Aniverse Nexus"?37:name==="SnappyStrip"?41:45}" font-weight="800" letter-spacing="-1.8">${name}</text>
    <path d="M26 272H284M26 309H284" stroke="${brown}" stroke-width="2"/>
    <text x="155" y="300" font-family="Georgia,serif" font-size="25" font-weight="bold">฿ ${price}</text>
    ${[28,282].map(x=>star(x,39,15,brown)+star(x,290,10,brown)).join("")}
  </g>
  <g clip-path="url(#frame)">
    <rect width="310" height="230" fill="${color}"/>
    ${rays(155,155,26,"#ffffff66")}
    <rect width="310" height="230" fill="url(#dots)" opacity=".19"/>
    ${[[48,108,16],[249,175,15],[54,189,9],[258,95,10],[82,90,7],[267,157,6]].map(([x,y,s],i)=>star(x,y,s,i%2?ink:"white")).join('')}
    <g stroke="${ink}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${art()}</g>
  </g>
  <rect x="22" y="65" width="266" height="155" fill="none" stroke="${brown}" stroke-width="4"/>
  <rect x="6" y="6" width="297" height="321" filter="url(#grain)" opacity=".12" style="mix-blend-mode:multiply"/>`;
}

async function main() {
  const browser=await chromium.launch({executablePath:process.env.CHROME});
  try {
    const page=await browser.newPage({deviceScaleFactor:2});
    async function draw(name,w,h,contents) {
      const html = `<!doctype html><style>${fonts} body{margin:0}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${contents}</svg>`;
      const temp = path.resolve("assets", "."+name+".html");
      fs.writeFileSync(temp,html);
      try {
        await page.goto(pathToFileURL(temp).href);
        await page.evaluate(async()=>{await document.fonts.ready});
        const png = await page.locator('svg').first().screenshot({omitBackground:true});
        await sharp(png).webp({quality:89,smartSubsample:true}).toFile('assets/'+name+'.webp');
      } finally { fs.unlinkSync(temp); }
    }
    for (const args of posters) await draw(args[0].toLowerCase().replaceAll(" ","-"),310,334,poster(...args));
    for (const mode of ["light","dark"]) await draw("cover-"+mode,1000,380,horizon(mode==="dark"));
  } finally { await browser.close(); }
}
await main();
