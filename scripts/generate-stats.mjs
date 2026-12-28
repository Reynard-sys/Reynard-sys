// Daily chart. Use the Actions token in CI, or run with a signed-in gh CLI.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { flagship } from "./flagship.mjs";

const token = process.env.GITHUB_TOKEN || execFileSync("gh", ["auth", "token"], {encoding:"utf8"}).trim();
const query = `query {
  user(login:"Reynard-sys") {
    contributionsCollection {
      contributionCalendar { weeks { contributionDays { date contributionCount } } }
    }
  }
}`;
const response = await fetch("https://api.github.com/graphql", {
  method:"POST",
  headers:{Authorization:`Bearer ${token}`, "Content-Type":"application/json", "User-Agent":"Reynard-sys-profile"},
  body:JSON.stringify({query}),
  signal:AbortSignal.timeout(30000),
});
if (!response.ok) throw Error(`GitHub returned ${response.status}`);
const {data,errors} = await response.json();
if (errors) throw Error(JSON.stringify(errors));

// Display eleven full calendar months and the current month to date.
// Compute both totals over exactly the same days as the plot.
const weeks = data.user.contributionsCollection.contributionCalendar.weeks;
const days = weeks.flatMap(w => w.contributionDays);
const months = Object.entries(Object.groupBy(days, d => d.date.slice(0,7))).sort(([a],[b])=>a.localeCompare(b)).slice(-12);
if (months.length !== 12) throw Error("Incomplete calendar");
const values = months.map(([,ds]) => ds.reduce((n,d)=>n+d.contributionCount,0));
const total = values.reduce((a,b)=>a+b,0).toLocaleString('en-US');
const active = months.flatMap(([,ds])=>ds).filter(d=>d.contributionCount>0).length;
const date = new Date(days.at(-1).date).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});
const labels = months.map(([month]) => new Date(month+'-01').toLocaleString('en-US',{month:'short',timeZone:'UTC'}));
const peak = Math.max(1,...values);
const points = values.map((n,i)=>({x:264+i*54,y:196-Math.round(96*n/peak)}));
const line = points.reduce((d,{x,y},i)=>{
  if (!i) return `M${x} ${y}`;
  const p=points[i-1], mid=(p.x+x)/2;
  return d+`C${mid} ${p.y} ${mid} ${y} ${x} ${y}`;
},"");
function chart(dark) {
  const bg = dark?"#1e123c":"#edfbff", text=dark?"#fcf5ff":"#1b1136", sea=dark?"#703dc3":"#60d3fa", edge=dark?"#d3aeff":"#2456b7";
  const peakIndex = values.indexOf(Math.max(...values));
  const boat = points[peakIndex];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 260" width="900" height="260" role="img" aria-labelledby="title desc">
<title id="title">Monthly GitHub contributions through ${date}</title>
<desc id="desc">${total} contributions on ${active} days. ${labels.map((m,i)=>m+" "+values[i]).join(", ")}.</desc>
<style>
  .small{display:none}
  @media(max-width:600px){.small{display:inline}.large{display:none}}
</style>
<rect width="900" height="260" rx="14" fill="${bg}"/>
<g fill="${text}" font-family="system-ui, sans-serif">
  <g class="large">
    <text x="24" y="65" font-size="48" font-weight="800">${total}</text>
    <text x="25" y="93" font-size="22">Contributions</text>
    <text x="24" y="159" font-size="48" font-weight="800">${active}</text>
    <text x="25" y="187" font-size="22">Active days</text>
    <text x="25" y="235" font-size="17">As of ${date}</text>
  </g>
  <g class="small">
    <text x="22" y="76" font-size="65" font-weight="800">${total}</text>
    <text x="22" y="112" font-size="28" font-weight="600">Contributions</text>
    <text x="22" y="196" font-size="65" font-weight="800">${active}</text>
    <text x="22" y="232" font-size="28" font-weight="600">Active days</text>
  </g>
  <path d="M227 22V236" stroke="${edge}" opacity=".35"/>
  <path d="${line}V202H264Z" fill="${sea}" opacity=".8"/>
  <path d="${line}" fill="none" stroke="${edge}" stroke-width="3.5"/>
  <g transform="translate(${boat.x} ${boat.y-92}) scale(.16)">${flagship()}</g>
  <g text-anchor="middle" font-size="17" font-weight="600">
  ${points.map(({x,y},i)=>`<path d="M${x} ${y+5}V202" stroke="${edge}" opacity=".4" stroke-dasharray="3 4"/>
    <circle cx="${x}" cy="${y}" r="5" stroke="${edge}" stroke-width="2.5" fill="${bg}"/>
    <text class="large" x="${x}" y="${y-13}">${values[i]}</text>
    <text class="large" x="${x}" y="235">${labels[i]}</text>
${i===peakIndex?`<text class="small" font-size="28" x="${x}" y="${y-12}">${values[i]}</text>`:""}
${i%2?`<text class="small" font-size="28" x="${x}" y="238">${labels[i]}</text>`:""}`).join("\n  ")}
  </g>
</g>
</svg>\n`;
}
for (const mode of ["dark","light"]) writeFileSync(`assets/voyage-${mode}.svg`,chart(mode==="dark"));
