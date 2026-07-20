# Legio Imperialis Gothic CSS Framework

/*
WARHAMMER 40K / SPACE MARINE ROMAN LEGION THEME
Palette: Cerene White, Aurum Gold, Void Black, Crimson Trim
 
*/
:root {
 
/* Core Colors */
 
--bg-void: #0a0c10;
 
--bg-slate: #141820;
 
--bg-gothic: #1c212c;
/* Armor & Accents */
 
--armor-white: #f5f6f8;
 
--armor-shadow: #d1d5db;
 
--aurum-gold: #cfa743;
 
--aurum-glow: #ffe89e;
 
--legion-crimson: #8b1e1e;
/* UI Glow / Plasma */
 
--plasma-cyan: #00f0ff;
 
--plasma-dim: #006677;
/* Typography */
 
--font-display: 'Cinzel', 'Trajan Pro', 'Georgia', serif;
 
--font-mono: 'Share Tech Mono', 'Courier New', monospace;
/* Borders & Shadows */
 
--border-aquila: 2px solid var(--aurum-gold);
 
--border-iron: 1px solid #2a3242;
 
--glow-aurum: 0 0 15px rgba(207, 167, 67, 0.3);
 
--glow-plasma: 0 0 12px rgba(0, 240, 255, 0.4);
 
}
/* Base Terminal & Body Setup */
 
body {
 
background-color: var(--bg-void);
 
color: var(--armor-white);
 
font-family: var(--font-mono);
 
margin: 0;
 
padding: 2rem;
 
line-height: 1.6;
 
background-image:
 
linear-gradient(rgba(20, 24, 32, 0.85) 2px, transparent 2px),
 
linear-gradient(90deg, rgba(20, 24, 32, 0.85) 2px, transparent 2px);
 
background-size: 40px 40px;
 
background-attachment: fixed;
 
}
/* Headers - Roman Imperial Hierarchy / Gothic Scale */
 
h1, h2, h3, h4 {
 
font-family: var(--font-display);
 
text-transform: uppercase;
 
letter-spacing: 0.15em;
 
color: var(--armor-white);
 
margin-top: 0;
 
position: relative;
 
}
h1 {
 
font-size: 2.5rem;
 
border-bottom: var(--border-aquila);
 
padding-bottom: 0.5rem;
 
text-shadow: 0 0 10px rgba(245, 246, 248, 0.2);
 
}
h1::after {
 
content: "✦ LEGIO IMPERIALIS ✦";
 
position: absolute;
 
right: 0;
 
bottom: -0.7rem;
 
font-family: var(--font-mono);
 
font-size: 0.75rem;
 
color: var(--aurum-gold);
 
background: var(--bg-void);
 
padding: 0 0.5rem;
 
}
h2 {
 
font-size: 1.8rem;
 
color: var(--aurum-gold);
 
border-left: 4px solid var(--legion-crimson);
 
padding-left: 1rem;
 
}
/* Component Containers - Lorica Segmentata Plating Style */
 
.card, .panel {
 
background: var(--bg-slate);
 
border: var(--border-iron);
 
border-top: 4px solid var(--aurum-gold);
 
padding: 1.5rem;
 
position: relative;
 
box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7);
 
margin-bottom: 1.5rem;
 
clip-path: polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%);
 
}
.card::before {
 
content: '';
 
position: absolute;
 
top: 0;
 
left: 0;
 
width: 100%;
 
height: 100%;
 
border-bottom: 1px solid rgba(207, 167, 67, 0.1);
 
pointer-events: none;
 
}
/* Interactive Elements - Gladius-Sharp / Tactical HUD */
 
button, .btn {
 
background: var(--bg-gothic);
 
color: var(--aurum-gold);
 
border: 1px solid var(--aurum-gold);
 
font-family: var(--font-display);
 
padding: 0.75rem 2rem;
 
cursor: pointer;
 
text-transform: uppercase;
 
font-weight: bold;
 
letter-spacing: 0.1em;
 
transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
 
position: relative;
 
box-shadow: var(--glow-aurum);
 
}
button:hover, .btn:hover {
 
background: var(--armor-white);
 
color: var(--bg-void);
 
box-shadow: 0 0 20px rgba(245, 246, 248, 0.6);
 
border-color: var(--armor-white);
 
}
button:active, .btn:active {
 
transform: scale(0.98);
 
}
/* Form Inputs - Machine Spirit Telemetry */
 
input, textarea, select {
 
background: rgba(10, 12, 16, 0.9);
 
border: 1px solid var(--plasma-dim);
 
color: var(--plasma-cyan);
 
font-family: var(--font-mono);
 
padding: 0.75rem;
 
width: 100%;
 
box-sizing: border-box;
 
transition: all 0.2s ease;
 
}
input:focus, textarea:focus, select:focus {
 
outline: none;
 
border-color: var(--plasma-cyan);
 
box-shadow: var(--glow-plasma);
 
}
/* Code blocks / Cogitator outputs */
 
pre, code {
 
font-family: var(--font-mono);
 
background: #050608;
 
border-left: 3px solid var(--legion-crimson);
 
color: #a4b3c6;
 
}
pre {
 
padding: 1.25rem;
 
overflow-x: auto;
 
}
/* Status Badges - Purity Seals & Vexilla Markers */
 
.badge-crusade {
 
background: var(--legion-crimson);
 
color: var(--armor-white);
 
padding: 0.25rem 0.75rem;
 
font-size: 0.8rem;
 
text-transform: uppercase;
 
font-weight: bold;
 
border: 1px solid var(--aurum-gold);
 
display: inline-block;
 
}
.badge-active {
 
border: 1px solid var(--plasma-cyan);
 
color: var(--plasma-cyan);
 
text-shadow: var(--glow-plasma);
 
background: rgba(0, 240, 255, 0.05);
 
padding: 0.25rem 0.75rem;
 
font-size: 0.8rem;
 
display: inline-block;
 
}
/* Scrollbar Engineering */
 
::-webkit-scrollbar {
 
width: 8px;
 
height: 8px;
 
}
::-webkit-scrollbar-track {
 
background: var(--bg-void);
 
}
::-webkit-scrollbar-thumb {
 
background: var(--bg-gothic);
 
border: 1px solid var(--aurum-gold);
 
}
::-webkit-scrollbar-thumb:hover {
 
background: var(--aurum-gold);
 
}