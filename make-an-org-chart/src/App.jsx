import { useState, useRef, useCallback, useEffect, useMemo } from "react";

// ─── Raw Data ─────────────────────────────────────────────────────────────────
const RAW_DATA = [
  { name: "Adam Cottrell Shephard", title: "Creative Lead", level: "L5", manager: "Cristian Castellon" },
  { name: "Aerin Vaughan", title: "Senior Account Director", level: "L6", manager: "Polly Randall" },
  { name: "Ailis Nelis", title: "Junior Designer", level: "L7", manager: "Rich Ashton" },
  { name: "Alexander Robertson", title: "Designer", level: "L7", manager: "Dee Vallabh" },
  { name: "Alexandros Kosmidis", title: "Senior Designer", level: "L6", manager: "Miranda Bene" },
  { name: "Alina Calenciuc", title: "People & Payroll Assistant", level: "L8", manager: "Rebecca Dale" },
  { name: "Andy Lukacs", title: "Management Accountant", level: "L7", manager: "Niyanka Mistry-Janes" },
  { name: "Anete Sabule", title: "Senior Designer", level: "L6", manager: "Sven Zijderveld" },
  { name: "Anna Magdalena Koziol", title: "Senior Account Manager", level: "L6", manager: "Silke Spinner" },
  { name: "Anna Sangha", title: "Associate Director", level: "L4", manager: "James Addison" },
  { name: "Archie Colvin", title: "Creative Director", level: "L3", manager: "Patrick Niall McGoldrick" },
  { name: "Arnas Samuolis", title: "Designer", level: "L7", manager: "Miranda Bene" },
  { name: "Ayla Kekhia", title: "Senior Designer", level: "L6", manager: "Emre Sar" },
  { name: "Bank Roongruengvuthikul", title: "Senior CAD Designer", level: "L6", manager: "Mark Jones" },
  { name: "Becky Denning", title: "Account Manager", level: "L7", manager: "Megan Seidler" },
  { name: "Ben Capaldi", title: "Associate Director", level: "L4", manager: "George Watson" },
  { name: "Bill Amberg", title: "Trustee Director", level: "L0", manager: null },
  { name: "Carrie-Ann James", title: "Creative Lead", level: "L5", manager: "Dee Vallabh" },
  { name: "Charlotte Ginsing", title: "Studio Operations Director", level: "L4", manager: "Louise French" },
  { name: "Chloe Fernando", title: "Design Director", level: "L4", manager: "Mike Smart" },
  { name: "Chloe Wilson", title: "People Advisor", level: "L8", manager: "Rebecca Dale" },
  { name: "Chris Hacking", title: "London Business Director", level: "L2", manager: "Sarah Vick" },
  { name: "Christoph Proessler", title: "Creative Lead", level: "L5", manager: "Matt Garwood" },
  { name: "Cristian Castellon", title: "Associate Director", level: "L4", manager: "Simon Daniel" },
  { name: "David Summerfield", title: "Founder", level: "L1", manager: null },
  { name: "Dee Vallabh", title: "Design Director", level: "L4", manager: "James Addison" },
  { name: "Elena Gibelli", title: "Designer", level: "L7", manager: "Emre Sar" },
  { name: "Eliza Wilkie", title: "Account Manager", level: "L7", manager: "Aerin Vaughan" },
  { name: "Ellena Burnard", title: "Resource Manager", level: "L6", manager: "Charlotte Ginsing" },
  { name: "Ellsley Syme", title: "Strategist", level: "L7", manager: "Chloe Fernando" },
  { name: "Elsa Rodrigues", title: "Senior Designer", level: "L6", manager: "Miranda Bene" },
  { name: "Emily Sandiford", title: "Writer", level: "L7", manager: "Chloe Fernando" },
  { name: "Emre Sar", title: "Creative Lead", level: "L5", manager: "Jack Merrell" },
  { name: "Erik Bezák", title: "Designer", level: "L7", manager: "Rich Ashton" },
  { name: "Fiona Hurst", title: "Senior Design Director", level: "L4", manager: "Patrick Niall McGoldrick" },
  { name: "Florian Tibaudo", title: "Senior Designer", level: "L6", manager: "Mark Jones" },
  { name: "George Watson", title: "Creative Director", level: "L3", manager: "Patrick Niall McGoldrick" },
  { name: "Giselle Jonte", title: "Senior Designer", level: "L6", manager: "Matt Garwood" },
  { name: "Giulio Dupuy-Urisari", title: "Creative Lead", level: "L5", manager: "Mark Jones" },
  { name: "Grace Gallagher", title: "Associate Director", level: "L4", manager: "Mike Smart" },
  { name: "Hannah Robinson", title: "Designer", level: "L7", manager: "Fiona Hurst" },
  { name: "Harry Hobbs", title: "Creative Lead", level: "L5", manager: "Jack Merrell" },
  { name: "Henry Rodwell Lynn", title: "Junior Designer", level: "L7", manager: "Adam Cottrell Shephard" },
  { name: "Holly Mattacott-Darrah", title: "Creative Lead", level: "L5", manager: "Tim Blackburn" },
  { name: "Ioana Bejenaru", title: "Creative Lead", level: "L5", manager: "James Addison" },
  { name: "Jack Merrell", title: "Creative Director", level: "L3", manager: "Patrick Niall McGoldrick" },
  { name: "James Addison", title: "Creative Director", level: "L3", manager: "Patrick Niall McGoldrick" },
  { name: "Jeremie Kursner", title: "Junior Designer", level: "L7", manager: "Emre Sar" },
  { name: "Joel Hayes", title: "Senior Strategist", level: "L6", manager: "Nathan Matthews" },
  { name: "John De Lord", title: "Business Development Manager", level: "L7", manager: "Chris Hacking" },
  { name: "Joohee Lee", title: "Associate Director", level: "L4", manager: "Michael Tropper" },
  { name: "Kate Darby", title: "Senior Strategist", level: "L6", manager: "Mike Smart" },
  { name: "Keir Gordon", title: "Non-Executive Director", level: "L0", manager: null },
  { name: "Louise French", title: "Global Director of Operations", level: "L2", manager: "David Summerfield" },
  { name: "Lucy McKenzie", title: "Associate Director", level: "L4", manager: "Archie Colvin" },
  { name: "Marine Renaudineau", title: "Junior Designer", level: "L7", manager: "Fiona Hurst" },
  { name: "Mark Jones", title: "Design Director", level: "L4", manager: "Matt Garwood" },
  { name: "Martha Norman", title: "Senior Account Manager", level: "L6", manager: "Silke Spinner" },
  { name: "Matt Garwood", title: "Head of Design", level: "L2", manager: "Michael Tropper" },
  { name: "Matthew Dagless", title: "Studio Assistant", level: "L7", manager: "Charlotte Ginsing" },
  { name: "Megan Seidler", title: "Account Director", level: "L4", manager: "Polly Randall" },
  { name: "Michael Tropper", title: "Founder", level: "L1", manager: null },
  { name: "Mike Dabner", title: "Global Finance Director", level: "L2", manager: "David Summerfield" },
  { name: "Mike Smart", title: "Principal Strategy Director", level: "L2", manager: "Patrick Niall McGoldrick" },
  { name: "Mino Kronwitter", title: "Designer", level: "L7", manager: "Rosie Hardwick" },
  { name: "Miranda Bene", title: "Design Director", level: "L4", manager: "Simon Daniel" },
  { name: "Molly Hutchinson", title: "Creative Lead", level: "L5", manager: "Fiona Hurst" },
  { name: "Natalie Hilliard", title: "Finance Manager", level: "L7", manager: "Niyanka Mistry-Janes" },
  { name: "Nathalie Robins", title: "Associate Director", level: "L4", manager: "Archie Colvin" },
  { name: "Nathan Matthews", title: "Associate Director", level: "L4", manager: "George Watson" },
  { name: "Nazareth Elias", title: "Studio Manager", level: "L8", manager: "Silke Spinner" },
  { name: "Niyanka Mistry-Janes", title: "Finance Controller", level: "L4", manager: "Mike Dabner" },
  { name: "Olivia Latham", title: "Strategist", level: "L7", manager: "Chloe Fernando" },
  { name: "Patrick Niall McGoldrick", title: "Global Creative Director", level: "L2", manager: "Michael Tropper" },
  { name: "Philip Knibb", title: "IT Manager", level: "L5", manager: "Louise French" },
  { name: "Pierre Baccaud", title: "Senior Designer", level: "L6", manager: "Mark Jones" },
  { name: "Polly McDonnell", title: "Senior Account Manager", level: "L6", manager: "Polly Randall" },
  { name: "Polly Randall", title: "Client Services Director", level: "L3", manager: "Chris Hacking" },
  { name: "Rachel Rowe", title: "Account Manager", level: "L7", manager: "Aerin Vaughan" },
  { name: "Rebecca Dale", title: "People Manager", level: "L4", manager: "Louise French" },
  { name: "Rhianna Parker-Yates", title: "Senior Designer", level: "L6", manager: "Fiona Hurst" },
  { name: "Rian Crabtree", title: "Design Director", level: "L4", manager: "Fiona Hurst" },
  { name: "Rich Ashton", title: "Creative Lead", level: "L5", manager: "Cristian Castellon" },
  { name: "Rinelle Villareal", title: "Account Director", level: "L4", manager: "Polly Randall" },
  { name: "Rosie Hardwick", title: "Creative Lead", level: "L5", manager: "Cristian Castellon" },
  { name: "Santa Kupca", title: "Designer", level: "L7", manager: "Sven Zijderveld" },
  { name: "Sarah Vick", title: "Non-Executive Director", level: "L0", manager: null },
  { name: "Shannon Greer", title: "Strategist", level: "L7", manager: "Nathalie Robins" },
  { name: "Silke Spinner", title: "Amsterdam Business Director", level: "L2", manager: "Sarah Vick" },
  { name: "Simon Daniel", title: "Creative Director", level: "L3", manager: "Patrick Niall McGoldrick" },
  { name: "Simon Gittus", title: "Design Director", level: "L4", manager: "Matt Garwood" },
  { name: "SoYoung Kim", title: "Designer", level: "L7", manager: "Fiona Hurst" },
  { name: "Stelios Mechael", title: "IT Support Engineer", level: "L5", manager: "Philip Knibb" },
  { name: "Sven Zijderveld", title: "Creative Lead", level: "L5", manager: "Jack Merrell" },
  { name: "Theo de Monchy", title: "Senior Account Manager", level: "L6", manager: "Silke Spinner" },
  { name: "Tim Blackburn", title: "Associate Director", level: "L4", manager: "Simon Daniel" },
  { name: "Tobey Liang", title: "Junior Designer", level: "L7", manager: "Will Clempson" },
  { name: "Will Clempson", title: "Creative Lead", level: "L5", manager: "Tim Blackburn" },
  { name: "Yi-Chun Liu", title: "Senior Designer", level: "L6", manager: "Anna Sangha" },
  { name: "Zane Miller", title: "Finance Assistant", level: "L7", manager: "Natalie Hilliard" },
  { name: "Zara Anderson", title: "Account Director", level: "L4", manager: "Polly Randall" },
  { name: "Zofia Sobota", title: "Junior Designer", level: "L7", manager: "Rosie Hardwick" },
];

// ─── Constants ────────────────────────────────────────────────────────────────
const LEVEL_LABELS = { L0:"Board", L1:"Founders", L2:"Global Leadership", L3:"Senior Directors", L4:"Assoc. Directors", L5:"Leads", L6:"Seniors", L7:"Middleweights", L8:"Juniors" };
const LEVEL_ORDER = ["L0","L1","L2","L3","L4","L5","L6","L7","L8"];
const NODE_W = 140;
const NODE_H = 168;
const H_GAP = 22;
const V_GAP = 76; // vertical gap between level rows

const LEVEL_COLORS = {
  L0: { card:"#1a1a2e", border:"#3a3a5e", badge:"#e8c547", badgeText:"#1a1a2e", text:"#fff", sub:"rgba(255,255,255,0.55)", pill:"#2a2a4e", pillText:"#e8c547" },
  L1: { card:"#16213e", border:"#2a3a6e", badge:"#4db8ff", badgeText:"#16213e", text:"#fff", sub:"rgba(255,255,255,0.55)", pill:"#1e2f5e", pillText:"#4db8ff" },
  L2: { card:"#fff", border:"#bfdbfe", badge:"#2563eb", badgeText:"#fff", text:"#1e3a8a", sub:"#6b7280", pill:"#dbeafe", pillText:"#1e40af" },
  L3: { card:"#fff", border:"#bbf7d0", badge:"#16a34a", badgeText:"#fff", text:"#14532d", sub:"#6b7280", pill:"#dcfce7", pillText:"#166534" },
  L4: { card:"#fff", border:"#fde68a", badge:"#d97706", badgeText:"#fff", text:"#78350f", sub:"#6b7280", pill:"#fef3c7", pillText:"#92400e" },
  L5: { card:"#fff", border:"#fed7aa", badge:"#ea580c", badgeText:"#fff", text:"#7c2d12", sub:"#6b7280", pill:"#ffedd5", pillText:"#9a3412" },
  L6: { card:"#fff", border:"#e9d5ff", badge:"#7c3aed", badgeText:"#fff", text:"#3b0764", sub:"#6b7280", pill:"#f3e8ff", pillText:"#5b21b6" },
  L7: { card:"#fff", border:"#e5e7eb", badge:"#64748b", badgeText:"#fff", text:"#1f2937", sub:"#9ca3af", pill:"#f1f5f9", pillText:"#475569" },
  L8: { card:"#fafafa", border:"#e5e7eb", badge:"#94a3b8", badgeText:"#fff", text:"#374151", sub:"#9ca3af", pill:"#f8fafc", pillText:"#64748b" },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getInitials(name) {
  const p = name.split(" ");
  return (p[0][0] + (p[p.length-1][0]||"")).toUpperCase();
}
function nameToHue(name) {
  let h=0; for(let i=0;i<name.length;i++) h=(h*31+name.charCodeAt(i))%360; return h;
}

// ─── Tree Layout (pyramid / family-tree) ─────────────────────────────────────
// X is determined by recursive subtree width (family-tree style).
// Y is determined strictly by the employee's level (so all L0 on row 0, all L1 on row 1, etc.)
// This gives the pyramidal shape while keeping levels aligned.
function buildTreeLayout(employees) {
  const byName = {};
  employees.forEach(e => byName[e.name] = e);

  const childrenOf = {};
  employees.forEach(e => {
    if (!childrenOf[e.name]) childrenOf[e.name] = [];
    if (e.manager && byName[e.manager]) {
      if (!childrenOf[e.manager]) childrenOf[e.manager] = [];
      if (!childrenOf[e.manager].includes(e.name))
        childrenOf[e.manager].push(e.name);
    }
  });

  // Sort children by their own subtree size desc (wider subtrees on outside)
  function sortChildren(name, depth=0) {
    if (depth > 20) return;
    const ch = childrenOf[name] || [];
    ch.sort((a,b) => subtreeWidth(b) - subtreeWidth(a));
    ch.forEach(c => sortChildren(c, depth+1));
  }

  // Subtree width: total horizontal space this node's whole lineage needs
  const widthCache = {};
  function subtreeWidth(name) {
    if (widthCache[name] !== undefined) return widthCache[name];
    const ch = childrenOf[name] || [];
    if (ch.length === 0) { widthCache[name] = NODE_W; return NODE_W; }
    const total = ch.reduce((s,c) => s + subtreeWidth(c), 0) + H_GAP * (ch.length - 1);
    widthCache[name] = Math.max(NODE_W, total);
    return widthCache[name];
  }

  // Y position: fixed by level
  const levelY = {};
  LEVEL_ORDER.forEach((lvl, i) => { levelY[lvl] = i * (NODE_H + V_GAP); });

  // Roots: employees with no manager, or whose manager isn't in the dataset
  const roots = employees
    .filter(e => !e.manager || !byName[e.manager])
    .map(e => e.name);

  roots.forEach(r => sortChildren(r));

  const positions = {};

  function layout(name, centerX) {
    const emp = byName[name];
    if (!emp) return;
    const y = levelY[emp.level] || 0;
    positions[name] = { x: centerX - NODE_W/2, y };

    const ch = childrenOf[name] || [];
    if (ch.length === 0) return;

    const widths = ch.map(c => subtreeWidth(c));
    const totalW = widths.reduce((s,w) => s+w, 0) + H_GAP * (ch.length-1);
    let x = centerX - totalW/2;
    ch.forEach((child, i) => {
      layout(child, x + widths[i]/2);
      x += widths[i] + H_GAP;
    });
  }

  // Space roots horizontally
  const rootWidths = roots.map(r => subtreeWidth(r));
  const totalRootsW = rootWidths.reduce((s,w)=>s+w,0) + H_GAP*6*(roots.length-1);
  let rx = totalRootsW/2 > 0 ? -totalRootsW/2 + rootWidths[0]/2 : 0;
  // Actually start at 0 and offset
  let rxAcc = 0;
  roots.forEach((r, i) => {
    layout(r, rxAcc + rootWidths[i]/2);
    rxAcc += rootWidths[i] + H_GAP*6;
  });

  return { positions, childrenOf, byName, levelY };
}

// ─── SVG Connector ────────────────────────────────────────────────────────────
function Connector({ from, to, highlighted, dimmed }) {
  if (!from || !to) return null;
  const x1 = from.x + NODE_W/2, y1 = from.y + NODE_H;
  const x2 = to.x + NODE_W/2,   y2 = to.y;
  const my = y1 + (y2-y1)*0.45;
  return (
    <path
      d={`M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`}
      fill="none"
      stroke={highlighted ? "#2563eb" : "#d1d5db"}
      strokeWidth={highlighted ? 2.5 : 1.2}
      opacity={dimmed ? 0.07 : highlighted ? 1 : 0.75}
      style={{ transition:"opacity 0.2s, stroke 0.2s" }}
    />
  );
}

// ─── Employee Card Node ───────────────────────────────────────────────────────
function EmployeeNode({ employee, pos, directReports, isSelected, isHighlighted, isDimmed, isDragTarget, onSelect, onDragStart, onDrop }) {
  const c = LEVEL_COLORS[employee.level] || LEVEL_COLORS.L8;
  const hue = nameToHue(employee.name);
  const initials = getInitials(employee.name);
  const isDark = employee.level === "L0" || employee.level === "L1";

  const nameParts = employee.name.split(" ");
  const line1 = nameParts[0];
  const line2 = nameParts.slice(1).join(" ");

  const ring = isSelected ? "#2563eb" : isDragTarget ? "#10b981" : isHighlighted ? "#93c5fd" : c.border;
  const ringW = (isSelected || isDragTarget) ? 2.5 : isHighlighted ? 2 : 1;

  return (
    <g
      transform={`translate(${pos.x},${pos.y})`}
      style={{ cursor:"grab", opacity: isDimmed ? 0.2 : 1, transition:"opacity 0.2s" }}
      onMouseDown={e => { e.stopPropagation(); onDragStart(employee.name, e, pos); }}
      onClick={e => { e.stopPropagation(); onSelect(employee.name); }}
      onDragOver={e => { e.preventDefault(); e.stopPropagation(); }}
      onDrop={e => { e.preventDefault(); e.stopPropagation(); onDrop(employee.name); }}
    >
      {isDragTarget && (
        <rect x={-5} y={-5} width={NODE_W+10} height={NODE_H+10} rx={17}
          fill="none" stroke="#10b981" strokeWidth={2} strokeDasharray="5 3" opacity={0.8} />
      )}
      <rect x={0} y={0} width={NODE_W} height={NODE_H} rx={13}
        fill={c.card} stroke={ring} strokeWidth={ringW}
        style={{
          filter: isSelected
            ? "drop-shadow(0 0 8px rgba(37,99,235,0.3)) drop-shadow(0 4px 16px rgba(37,99,235,0.15))"
            : isDragTarget
            ? "drop-shadow(0 0 8px rgba(16,185,129,0.3))"
            : "drop-shadow(0 1px 3px rgba(0,0,0,0.07)) drop-shadow(0 2px 10px rgba(0,0,0,0.05))",
          transition:"filter 0.2s, stroke 0.2s"
        }}
      />
      {/* Avatar */}
      <circle cx={NODE_W/2} cy={52} r={28}
        fill={isDark ? c.badge : `hsl(${hue},52%,58%)`} />
      <text x={NODE_W/2} y={57} textAnchor="middle" fontSize={13} fontWeight="800" fill="#fff"
        style={{ fontFamily:"'DM Sans',sans-serif", pointerEvents:"none", userSelect:"none" }}>{initials}</text>
      {/* Reports badge */}
      {directReports > 0 && <>
        <circle cx={NODE_W/2+20} cy={26} r={12} fill={c.badge} />
        <text x={NODE_W/2+20} y={30} textAnchor="middle" fontSize={9} fontWeight="800" fill={c.badgeText}
          style={{ fontFamily:"'DM Sans',sans-serif", pointerEvents:"none", userSelect:"none" }}>{directReports}</text>
      </>}
      {/* Name */}
      <text x={NODE_W/2} y={94} textAnchor="middle" fontSize={10.5} fontWeight="700" fill={c.text}
        style={{ fontFamily:"'DM Sans',sans-serif", pointerEvents:"none", userSelect:"none" }}>
        {line1.length > 14 ? line1.slice(0,13)+"…" : line1}
      </text>
      <text x={NODE_W/2} y={108} textAnchor="middle" fontSize={10.5} fontWeight="700" fill={c.text}
        style={{ fontFamily:"'DM Sans',sans-serif", pointerEvents:"none", userSelect:"none" }}>
        {line2.length > 15 ? line2.slice(0,14)+"…" : line2}
      </text>
      {/* Title */}
      <text x={NODE_W/2} y={123} textAnchor="middle" fontSize={8.5} fill={c.sub}
        style={{ fontFamily:"'DM Sans',sans-serif", pointerEvents:"none", userSelect:"none" }}>
        {employee.title.length > 20 ? employee.title.slice(0,19)+"…" : employee.title}
      </text>
      {/* Level pill */}
      <rect x={NODE_W/2-19} y={135} width={38} height={18} rx={9} fill={c.pill} />
      <text x={NODE_W/2} y={148} textAnchor="middle" fontSize={9} fontWeight="800" fill={c.pillText}
        style={{ fontFamily:"'DM Sans',sans-serif", pointerEvents:"none", userSelect:"none" }}>{employee.level}</text>
    </g>
  );
}

// ─── Board Tab ────────────────────────────────────────────────────────────────
function BoardTab({ board, isActive, onClick, onRename, onSave, onLoad, hasUnsaved }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(board.name);
  const inputRef = useRef(null);

  useEffect(() => { if (editing && inputRef.current) inputRef.current.focus(); }, [editing]);

  return (
    <div
      onClick={onClick}
      style={{
        display:"flex", alignItems:"center", gap:6,
        padding:"7px 14px",
        borderRadius:"10px 10px 0 0",
        background: isActive ? "#fff" : "#f0f2f5",
        border: isActive ? "1px solid #e5e7eb" : "1px solid transparent",
        borderBottom: isActive ? "1px solid #fff" : "1px solid #e5e7eb",
        cursor:"pointer",
        marginBottom: isActive ? -1 : 0,
        position:"relative",
        transition:"background 0.15s",
        minWidth:120,
        userSelect:"none",
      }}
    >
      {/* Saved indicator */}
      <div style={{ width:7, height:7, borderRadius:"50%", flexShrink:0,
        background: board.saved ? "#22c55e" : "#f59e0b",
        boxShadow: board.saved ? "0 0 0 2px rgba(34,197,94,0.2)" : "0 0 0 2px rgba(245,158,11,0.2)"
      }} title={board.saved ? "Saved" : "Unsaved changes"} />

      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onBlur={() => { onRename(draft||board.name); setEditing(false); }}
          onKeyDown={e => { if(e.key==="Enter"){ onRename(draft||board.name); setEditing(false); } e.stopPropagation(); }}
          onClick={e => e.stopPropagation()}
          style={{ fontSize:12, fontWeight:600, border:"none", outline:"none", background:"transparent", width:90, fontFamily:"'DM Sans',sans-serif", color:"#111827" }}
        />
      ) : (
        <span
          onDoubleClick={e => { e.stopPropagation(); setDraft(board.name); setEditing(true); }}
          style={{ fontSize:12, fontWeight: isActive ? 700 : 500, color: isActive ? "#111827" : "#6b7280", whiteSpace:"nowrap" }}
        >{board.name}</span>
      )}

      {isActive && (
        <div style={{ display:"flex", gap:3, marginLeft:2 }} onClick={e=>e.stopPropagation()}>
          <button
            onClick={onSave}
            title="Save current state to this board"
            style={{ fontSize:9, fontWeight:700, padding:"2px 6px", border:`1px solid ${board.saved?"#d1fae5":"#fde68a"}`, borderRadius:5, background:board.saved?"#f0fdf4":"#fffbeb", color:board.saved?"#16a34a":"#d97706", cursor:"pointer", whiteSpace:"nowrap" }}
          >
            {board.saved ? "✓ Saved" : "Save"}
          </button>
          <button
            onClick={onLoad}
            title="Load this board's saved state"
            disabled={!board.savedState}
            style={{ fontSize:9, fontWeight:700, padding:"2px 6px", border:"1px solid #e5e7eb", borderRadius:5, background:board.savedState?"#f9fafb":"#f3f4f6", color:board.savedState?"#374151":"#d1d5db", cursor:board.savedState?"pointer":"not-allowed" }}
          >↩ Load</button>
        </div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
const INITIAL_BOARDS = [
  { id:1, name:"Board 1", employees: RAW_DATA.map(d=>({...d})), savedState: null, saved:true },
  { id:2, name:"Board 2", employees: RAW_DATA.map(d=>({...d})), savedState: null, saved:true },
  { id:3, name:"Board 3", employees: RAW_DATA.map(d=>({...d})), savedState: null, saved:true },
  { id:4, name:"Board 4", employees: RAW_DATA.map(d=>({...d})), savedState: null, saved:true },
];

export default function OrgChart() {
  const [boards, setBoards] = useState(INITIAL_BOARDS);
  const [activeBoard, setActiveBoard] = useState(1);
  const [undoStacks, setUndoStacks] = useState({ 1:[], 2:[], 3:[], 4:[] });

  const [selectedName, setSelectedName] = useState(null);
  const [transform, setTransform] = useState({ x:100, y:60, scale:0.6 });
  const [dragging, setDragging] = useState(null);
  const [dragPos, setDragPos] = useState(null);
  const [dragTarget, setDragTarget] = useState(null);
  const [managerSearch, setManagerSearch] = useState("");
  const [showManagerSearch, setShowManagerSearch] = useState(false);
  const [dragHoverLevel, setDragHoverLevel] = useState(null); // level row being hovered during drag
  const [globalSearch, setGlobalSearch] = useState("");
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [globalSearchHighlight, setGlobalSearchHighlight] = useState(null); // name being highlighted in results
  const globalSearchRef = useRef(null);

  const svgRef = useRef(null);
  const isPanning = useRef(false);
  const panStart = useRef({x:0,y:0,tx:0,ty:0});
  const isDraggingNode = useRef(false);

  // Active board employees
  const employees = useMemo(() => boards.find(b=>b.id===activeBoard)?.employees || [], [boards, activeBoard]);
  const undoStack = undoStacks[activeBoard] || [];

  const setEmployees = useCallback((updaterOrValue) => {
    setBoards(prev => prev.map(b => {
      if (b.id !== activeBoard) return b;
      const next = typeof updaterOrValue === "function" ? updaterOrValue(b.employees) : updaterOrValue;
      return { ...b, employees: next, saved: false };
    }));
  }, [activeBoard]);

  const commitChange = useCallback((newEmployees) => {
    setUndoStacks(prev => ({
      ...prev,
      [activeBoard]: [...(prev[activeBoard]||[]).slice(-9), employees]
    }));
    // Update employees and immediately auto-save to this board's savedState
    setBoards(prev => prev.map(b => {
      if (b.id !== activeBoard) return b;
      return { ...b, employees: newEmployees, savedState: newEmployees.map(e=>({...e})), saved: true };
    }));
  }, [activeBoard, employees]);

  const undo = useCallback(() => {
    if (undoStack.length === 0) return;
    const prev = undoStack[undoStack.length-1];
    setUndoStacks(s => ({ ...s, [activeBoard]: s[activeBoard].slice(0,-1) }));
    setEmployees(prev);
    setBoards(b => b.map(board => board.id===activeBoard ? {...board, saved:false} : board));
  }, [activeBoard, undoStack, setEmployees]);

  // Board operations
  const saveBoard = useCallback((boardId) => {
    setBoards(prev => prev.map(b => {
      if (b.id !== boardId) return b;
      return { ...b, savedState: b.employees.map(e=>({...e})), saved: true };
    }));
  }, []);

  const loadBoard = useCallback((boardId) => {
    setBoards(prev => prev.map(b => {
      if (b.id !== boardId || !b.savedState) return b;
      // push current to undo before loading
      return { ...b, employees: b.savedState.map(e=>({...e})), saved: true };
    }));
    setUndoStacks(s => ({...s, [boardId]: []}));
    setSelectedName(null);
  }, []);

  const renameBoard = useCallback((boardId, name) => {
    setBoards(prev => prev.map(b => b.id===boardId ? {...b, name} : b));
  }, []);

  const switchBoard = useCallback((boardId) => {
    setActiveBoard(boardId);
    setSelectedName(null);
    setShowManagerSearch(false);
    setManagerSearch("");
  }, []);

  // Layout
  const { positions, childrenOf, byName, levelY } = useMemo(() => buildTreeLayout(employees), [employees]);

  const reportCounts = useMemo(() => {
    const c = {};
    employees.forEach(e => { c[e.name] = (childrenOf[e.name]||[]).length; });
    return c;
  }, [employees, childrenOf]);

  // Canvas bounds
  const allPos = Object.values(positions);
  const minX = allPos.length ? Math.min(...allPos.map(p=>p.x)) - 80 : 0;
  const minY = allPos.length ? Math.min(...allPos.map(p=>p.y)) - 60 : 0;
  const maxX = allPos.length ? Math.max(...allPos.map(p=>p.x)) + NODE_W + 80 : 2000;
  const maxY = allPos.length ? Math.max(...allPos.map(p=>p.y)) + NODE_H + 80 : 1200;

  // Highlight
  const highlightSet = useMemo(() => {
    if (!selectedName) return new Set();
    const s = new Set([selectedName]);
    const emp = byName[selectedName];
    if (emp?.manager) s.add(emp.manager);
    (childrenOf[selectedName]||[]).forEach(c => s.add(c));
    return s;
  }, [selectedName, byName, childrenOf]);

  const connections = useMemo(() => {
    const lines = [];
    employees.forEach(e => {
      if (e.manager && positions[e.name] && positions[e.manager])
        lines.push({ from:e.manager, to:e.name });
    });
    return lines;
  }, [employees, positions]);

  // Wheel zoom
  const handleWheel = useCallback(e => {
    e.preventDefault();
    const sf = e.deltaY < 0 ? 1.1 : 0.91;
    setTransform(t => {
      const ns = Math.min(3, Math.max(0.15, t.scale*sf));
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return {...t, scale:ns};
      const mx = e.clientX-rect.left, my = e.clientY-rect.top;
      return { x: mx-(mx-t.x)*(ns/t.scale), y: my-(my-t.y)*(ns/t.scale), scale:ns };
    });
  }, []);
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.addEventListener("wheel", handleWheel, {passive:false});
    return () => svg.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  const handleSvgMouseDown = useCallback(e => {
    if (e.button!==0 || isDraggingNode.current) return;
    isPanning.current = true;
    panStart.current = { x:e.clientX, y:e.clientY, tx:transform.x, ty:transform.y };
  }, [transform]);

  useEffect(() => {
    const onMove = e => {
      if (isPanning.current && !isDraggingNode.current) {
        setTransform(t => ({ ...t, x:panStart.current.tx+(e.clientX-panStart.current.x), y:panStart.current.ty+(e.clientY-panStart.current.y) }));
      }
      if (isDraggingNode.current && dragging) setDragPos({x:e.clientX, y:e.clientY});
    };
    const onUp = (e) => {
      isPanning.current = false;
      if (isDraggingNode.current && dragging) {
        isDraggingNode.current = false;

        // Case 1: dropped onto another node → manager reassignment (existing behaviour)
        if (dragTarget && dragTarget !== dragging.name) {
          const de = byName[dragging.name], te = byName[dragTarget];
          if (de && te && LEVEL_ORDER.indexOf(te.level) < LEVEL_ORDER.indexOf(de.level)) {
            commitChange(employees.map(emp => emp.name===dragging.name ? {...emp, manager:dragTarget} : emp));
          }
        }
        // Case 2: dropped onto empty row space → update level
        else if (!dragTarget && dragHoverLevel) {
          const de = byName[dragging.name];
          if (de && dragHoverLevel !== de.level) {
            commitChange(employees.map(emp => emp.name===dragging.name ? {...emp, level:dragHoverLevel} : emp));
          }
        }

        setDragging(null); setDragPos(null); setDragTarget(null); setDragHoverLevel(null);
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
  }, [dragging, dragTarget, dragHoverLevel, byName, employees, commitChange]);

  // Drag target detection + level row hover detection
  useEffect(() => {
    if (!dragPos || !dragging) { setDragTarget(null); setDragHoverLevel(null); return; }
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const svgX = (dragPos.x-rect.left-transform.x)/transform.scale + minX;
    const svgY = (dragPos.y-rect.top-transform.y)/transform.scale + minY;

    // Detect which level row the cursor is in
    let hoverLvl = null;
    LEVEL_ORDER.forEach(lvl => {
      const rowTop = (levelY[lvl] ?? 0) - 14;
      const rowBot = rowTop + NODE_H + 28;
      if (svgY >= rowTop && svgY <= rowBot) hoverLvl = lvl;
    });
    setDragHoverLevel(hoverLvl);

    // Detect node target (for manager reassignment)
    let closest=null, closestD=130;
    Object.entries(positions).forEach(([name, pos]) => {
      if (name===dragging.name) return;
      const d = Math.hypot(svgX-(pos.x+NODE_W/2), svgY-(pos.y+NODE_H/2));
      if (d < closestD) { closestD=d; closest=name; }
    });
    setDragTarget(closest);
  }, [dragPos, dragging, positions, transform, minX, minY, levelY]);

  const handleNodeDragStart = useCallback((name, e, pos) => {
    e.preventDefault();
    isDraggingNode.current = true;
    setDragging({name, startClient:{x:e.clientX,y:e.clientY}, startPos:pos});
    setDragPos({x:e.clientX, y:e.clientY});
    setSelectedName(null);
  }, []);

  const handleSelect = useCallback(name => {
    setSelectedName(p => p===name ? null : name);
    setShowManagerSearch(false); setManagerSearch("");
  }, []);

  const handleDrop = useCallback(targetName => {
    if (!dragging || targetName===dragging.name) return;
    const de=byName[dragging.name], te=byName[targetName];
    if (!de||!te) return;
    if (LEVEL_ORDER.indexOf(te.level) < LEVEL_ORDER.indexOf(de.level)) {
      commitChange(employees.map(emp => emp.name===dragging.name ? {...emp, manager:targetName} : emp));
    }
  }, [dragging, byName, employees, commitChange]);

  const handleAssignManager = useCallback(newMgr => {
    if (!selectedName||!newMgr) return;
    const emp=byName[selectedName], mgr=byName[newMgr];
    if (!emp||!mgr) return;
    if (LEVEL_ORDER.indexOf(mgr.level) < LEVEL_ORDER.indexOf(emp.level)) {
      commitChange(employees.map(e => e.name===selectedName ? {...e, manager:newMgr} : e));
      setShowManagerSearch(false); setManagerSearch("");
    }
  }, [selectedName, byName, employees, commitChange]);

  const managerSearchResults = useMemo(() => {
    if (!selectedName||!managerSearch.trim()) return [];
    const emp = byName[selectedName]; if (!emp) return [];
    const empLvlIdx = LEVEL_ORDER.indexOf(emp.level);
    const q = managerSearch.toLowerCase();
    return employees.filter(e =>
      e.name!==selectedName &&
      LEVEL_ORDER.indexOf(e.level) < empLvlIdx &&
      (e.name.toLowerCase().includes(q) || e.title.toLowerCase().includes(q))
    ).slice(0,8);
  }, [selectedName, managerSearch, employees, byName]);

  // ── CSV Export ──────────────────────────────────────────────────────────────
  const downloadCSV = useCallback(() => {
    const header = ["Name","Job Title","Role Level","Level Label","Line Manager"];
    const rows = employees.map(e => [
      `"${e.name}"`,
      `"${e.title}"`,
      e.level,
      `"${LEVEL_LABELS[e.level]||""}"`,
      `"${e.manager||""}"`
    ]);
    const csv = [header.join(","), ...rows.map(r=>r.join(","))].join("\n");
    const blob = new Blob([csv], {type:"text/csv;charset=utf-8;"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `org-chart-${boards.find(b=>b.id===activeBoard)?.name||"board"}.csv`;
    a.click(); URL.revokeObjectURL(url);
  }, [employees, activeBoard, boards]);

  // ── PDF Export (SVG → canvas → PDF via print) ───────────────────────────────
  const downloadPDF = useCallback(() => {
    // Render a standalone HTML page with the full SVG and trigger print-to-PDF
    const bandW = maxX - minX + 160;
    const svgW = bandW + 40;
    const svgH = maxY - minY + 40;

    // Build SVG markup
    const levelColors = LEVEL_COLORS;

    // Row bands
    const bandsMarkup = LEVEL_ORDER.map(lvl => {
      const c = levelColors[lvl];
      const isDark = lvl==="L0"||lvl==="L1";
      const y = levelY[lvl] ?? 0;
      const count = employees.filter(e=>e.level===lvl).length;
      const fill = isDark ? c.card : c.pill;
      return `
        <rect x="${minX-80}" y="${y-14}" width="${bandW}" height="${NODE_H+28}" fill="${fill}" opacity="0.35"/>
        <line x1="${minX-80}" y1="${y-14}" x2="${minX-80+bandW}" y2="${y-14}" stroke="${c.badge}" stroke-width="1" opacity="0.4"/>
        <line x1="${minX-80}" y1="${y+NODE_H+14}" x2="${minX-80+bandW}" y2="${y+NODE_H+14}" stroke="${c.badge}" stroke-width="1" opacity="0.4"/>
        <rect x="${minX-80}" y="${y-14}" width="5" height="${NODE_H+28}" fill="${c.badge}" opacity="0.5" rx="2"/>
        <text x="${minX-68}" y="${y+NODE_H/2+4}" font-size="11" font-weight="700" fill="${c.badge}" opacity="0.8" font-family="sans-serif">${lvl} · ${LEVEL_LABELS[lvl]} (${count})</text>
      `;
    }).join("");

    // Connections
    const connsMarkup = connections.map(conn => {
      const from = positions[conn.from], to = positions[conn.to];
      if (!from||!to) return "";
      const x1=from.x+NODE_W/2, y1=from.y+NODE_H, x2=to.x+NODE_W/2, y2=to.y;
      const my=y1+(y2-y1)*0.45;
      return `<path d="M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}" fill="none" stroke="#d1d5db" stroke-width="1.2" opacity="0.8"/>`;
    }).join("");

    // Nodes
    const nodesMarkup = employees.map(emp => {
      const pos = positions[emp.name]; if(!pos) return "";
      const c = levelColors[emp.level]||levelColors.L8;
      const isDark = emp.level==="L0"||emp.level==="L1";
      const hue = nameToHue(emp.name);
      const initials = getInitials(emp.name);
      const avatarFill = isDark ? c.badge : `hsl(${hue},52%,58%)`;
      const nameParts = emp.name.split(" ");
      const line1 = nameParts[0].length>14 ? nameParts[0].slice(0,13)+"…" : nameParts[0];
      const line2rest = nameParts.slice(1).join(" ");
      const line2 = line2rest.length>15 ? line2rest.slice(0,14)+"…" : line2rest;
      const titleTxt = emp.title.length>20 ? emp.title.slice(0,19)+"…" : emp.title;
      const rCount = reportCounts[emp.name]||0;
      return `
        <g transform="translate(${pos.x},${pos.y})">
          <rect x="0" y="0" width="${NODE_W}" height="${NODE_H}" rx="13" fill="${c.card}" stroke="${c.border}" stroke-width="1"/>
          <circle cx="${NODE_W/2}" cy="52" r="28" fill="${avatarFill}"/>
          <text x="${NODE_W/2}" y="57" text-anchor="middle" font-size="13" font-weight="800" fill="white" font-family="sans-serif">${initials}</text>
          ${rCount>0 ? `<circle cx="${NODE_W/2+20}" cy="26" r="12" fill="${c.badge}"/><text x="${NODE_W/2+20}" y="30" text-anchor="middle" font-size="9" font-weight="800" fill="${c.badgeText}" font-family="sans-serif">${rCount}</text>` : ""}
          <text x="${NODE_W/2}" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="${c.text}" font-family="sans-serif">${line1}</text>
          <text x="${NODE_W/2}" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="${c.text}" font-family="sans-serif">${line2}</text>
          <text x="${NODE_W/2}" y="123" text-anchor="middle" font-size="8.5" fill="${c.sub}" font-family="sans-serif">${titleTxt}</text>
          <rect x="${NODE_W/2-19}" y="135" width="38" height="18" rx="9" fill="${c.pill}"/>
          <text x="${NODE_W/2}" y="148" text-anchor="middle" font-size="9" font-weight="800" fill="${c.pillText}" font-family="sans-serif">${emp.level}</text>
        </g>`;
    }).join("");

    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="${svgW}" height="${svgH}" viewBox="${minX-20} ${minY-20} ${svgW} ${svgH}" style="background:#f8f9fb">
      ${bandsMarkup}${connsMarkup}${nodesMarkup}
    </svg>`;

    const boardName = boards.find(b=>b.id===activeBoard)?.name||"Board";
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Org Chart – ${boardName}</title>
    <style>@page{size:landscape;margin:10mm} body{margin:0;padding:0} svg{max-width:100%;height:auto}</style>
    </head><body>${svgContent}<script>window.onload=function(){window.print()}<\/script></body></html>`;

    const blob = new Blob([html], {type:"text/html"});
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank");
    if (win) setTimeout(()=>URL.revokeObjectURL(url), 5000);
  }, [employees, positions, connections, reportCounts, levelY, minX, minY, maxX, maxY, activeBoard, boards]);

  const selectedEmp = selectedName ? byName[selectedName] : null;
  const selectedReports = selectedName ? (childrenOf[selectedName]||[]) : [];
  const draggedEmp = dragging ? byName[dragging.name] : null;

  // Row labels — derive y positions from levelY
  // ── Global search ────────────────────────────────────────────────────────────
  const globalSearchResults = useMemo(() => {
    if (!globalSearch.trim()) return [];
    const q = globalSearch.toLowerCase();
    return employees.filter(e =>
      e.name.toLowerCase().includes(q) || e.title.toLowerCase().includes(q)
    ).slice(0, 10);
  }, [globalSearch, employees]);

  const centerOnEmployee = useCallback((name) => {
    const pos = positions[name];
    if (!pos) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const viewW = rect.width;
    const viewH = rect.height;
    const targetScale = 1.1;
    const nodeCenterX = pos.x + NODE_W / 2;
    const nodeCenterY = pos.y + NODE_H / 2;
    const newX = viewW / 2 - (nodeCenterX - minX) * targetScale;
    const newY = viewH / 2 - (nodeCenterY - minY) * targetScale;
    setTransform({ x: newX, y: newY, scale: targetScale });
    setSelectedName(name);
    setGlobalSearch("");
    setGlobalSearchOpen(false);
    setGlobalSearchHighlight(null);
    setShowManagerSearch(false);
    setManagerSearch("");
  }, [positions, minX, minY]);

  // Close global search on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { setGlobalSearchOpen(false); setGlobalSearch(""); setGlobalSearchHighlight(null); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const [showSummary, setShowSummary] = useState(false);
  const [summaryText, setSummaryText] = useState("");

  const generateSummary = useCallback(() => {
    const original = RAW_DATA.reduce((m,e) => { m[e.name]=e; return m; }, {});
    const managerChanges = [];
    const levelChanges = [];
    employees.forEach(emp => {
      const orig = original[emp.name];
      if (!orig) return;
      if (emp.manager !== orig.manager) {
        managerChanges.push(
          `• ${emp.name} (${emp.level}): ${orig.manager||"no manager"} → ${emp.manager||"no manager"}`
        );
      }
      if (emp.level !== orig.level) {
        levelChanges.push(
          `• ${emp.name}: ${orig.level} (${LEVEL_LABELS[orig.level]}) → ${emp.level} (${LEVEL_LABELS[emp.level]})`
        );
      }
    });
    const boardName = boards.find(b=>b.id===activeBoard)?.name||"this board";
    let text = `Changes on "${boardName}"\n`;
    text += `${"─".repeat(40)}\n`;
    if (managerChanges.length === 0 && levelChanges.length === 0) {
      text += "No changes from the original structure.";
    } else {
      if (managerChanges.length > 0) {
        text += `\nLine management reassignments (${managerChanges.length}):\n${managerChanges.join("\n")}`;
      }
      if (levelChanges.length > 0) {
        text += `\n\nRole level changes (${levelChanges.length}):\n${levelChanges.join("\n")}`;
      }
    }
    setSummaryText(text);
    setShowSummary(true);
  }, [employees, boards, activeBoard]);

  const applyToAllBoards = useCallback(() => {
    const snapshot = employees.map(e=>({...e}));
    setBoards(prev => prev.map(b =>
      b.id === activeBoard ? b : { ...b, employees: snapshot, savedState: snapshot.map(e=>({...e})), saved: true }
    ));
    setUndoStacks(prev => {
      const next = {...prev};
      boards.forEach(b => { if (b.id !== activeBoard) next[b.id] = []; });
      return next;
    });
  }, [employees, activeBoard, boards]);

  const rowBands = LEVEL_ORDER.map(lvl => ({
    lvl, y: levelY[lvl] ?? 0,
    label: `${lvl} · ${LEVEL_LABELS[lvl]}`,
    count: employees.filter(e=>e.level===lvl).length
  }));

  return (
    <div style={{ width:"100vw", height:"100vh", background:"#f0f2f5", display:"flex", flexDirection:"column", fontFamily:"'DM Sans',sans-serif", overflow:"hidden", userSelect:"none" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=DM+Serif+Display&display=swap');
        * { box-sizing:border-box; }
        ::-webkit-scrollbar { width:4px; } ::-webkit-scrollbar-thumb { background:#d1d5db; border-radius:4px; }
        .mgr-result:hover { background:#f0f4ff !important; }
        .panel-row:hover { background:#f3f4f6 !important; }
        .board-tab:hover { background:#e8eaed !important; }
      `}</style>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div style={{ background:"#fff", borderBottom:"1px solid #e5e7eb", zIndex:20, flexShrink:0 }}>
        {/* Top bar */}
        <div style={{ padding:"11px 24px", display:"flex", alignItems:"center", gap:12, borderBottom:"1px solid #f3f4f6" }}>
          <div style={{ flexShrink:0 }}>
            <div style={{ fontSize:17, fontWeight:700, color:"#111827", fontFamily:"'DM Serif Display',serif", letterSpacing:"-0.3px" }}>Organisation Chart</div>
            <div style={{ fontSize:11, color:"#9ca3af", marginTop:1 }}>{employees.length} people · drag to reassign · click to inspect</div>
          </div>

          {/* ── Global search ── */}
          <div style={{ position:"relative", flexShrink:0 }} ref={globalSearchRef}>
            <div style={{ display:"flex", alignItems:"center", gap:8, padding:"0 12px", height:34, border:`1.5px solid ${globalSearchOpen?"#2563eb":"#e5e7eb"}`, borderRadius:10, background: globalSearchOpen?"#f0f7ff":"#f9fafb", transition:"border-color 0.15s, background 0.15s", minWidth:220 }}>
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none" style={{ flexShrink:0, opacity:0.4 }}>
                <circle cx="9" cy="9" r="6" stroke="#374151" strokeWidth="2"/>
                <path d="M13.5 13.5L17 17" stroke="#374151" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                value={globalSearch}
                onChange={e => { setGlobalSearch(e.target.value); setGlobalSearchOpen(true); setGlobalSearchHighlight(null); }}
                onFocus={() => setGlobalSearchOpen(true)}
                onBlur={() => setTimeout(() => { setGlobalSearchOpen(false); setGlobalSearch(""); setGlobalSearchHighlight(null); }, 150)}
                placeholder="Search people…"
                style={{ border:"none", outline:"none", background:"transparent", fontSize:12, fontWeight:500, color:"#111827", fontFamily:"'DM Sans',sans-serif", width:"100%", cursor:"text" }}
              />
              {globalSearch && (
                <button onClick={() => { setGlobalSearch(""); setGlobalSearchHighlight(null); }}
                  style={{ border:"none", background:"none", cursor:"pointer", color:"#9ca3af", fontSize:16, padding:0, lineHeight:1, flexShrink:0 }}>×</button>
              )}
            </div>
            {globalSearchOpen && globalSearch.trim() && (
              <div style={{ position:"absolute", top:"calc(100% + 6px)", left:0, width:320, background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, boxShadow:"0 8px 32px rgba(0,0,0,0.12)", zIndex:500, overflow:"hidden" }}>
                {globalSearchResults.length === 0 && (
                  <div style={{ padding:"12px 14px", fontSize:12, color:"#9ca3af" }}>No results found</div>
                )}
                {globalSearchResults.map((emp, i) => {
                  const c = LEVEL_COLORS[emp.level]||LEVEL_COLORS.L8;
                  const isHovered = globalSearchHighlight === emp.name;
                  return (
                    <div key={emp.name}
                      onMouseEnter={() => setGlobalSearchHighlight(emp.name)}
                      onMouseLeave={() => setGlobalSearchHighlight(null)}
                      onMouseDown={() => centerOnEmployee(emp.name)}
                      style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 14px", cursor:"pointer", background: isHovered ? "#f0f4ff" : "#fff", borderBottom: i < globalSearchResults.length-1 ? "1px solid #f3f4f6" : "none", transition:"background 0.1s" }}
                    >
                      <div style={{ width:32, height:32, borderRadius:"50%", background:`hsl(${nameToHue(emp.name)},52%,58%)`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                        <span style={{ color:"#fff", fontWeight:800, fontSize:11 }}>{getInitials(emp.name)}</span>
                      </div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ fontSize:12, fontWeight:700, color:"#111827" }}>{emp.name}</div>
                        <div style={{ fontSize:10, color:"#9ca3af", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{emp.title}</div>
                      </div>
                      <span style={{ fontSize:9, fontWeight:700, padding:"2px 7px", borderRadius:8, background:c.pill, color:c.pillText, flexShrink:0 }}>{emp.level}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ── Compact level legend — dots only ── */}
          <div style={{ display:"flex", alignItems:"center", gap:3, padding:"5px 10px", background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:10, flexShrink:0 }}>
            {LEVEL_ORDER.map(lvl => {
              const c = LEVEL_COLORS[lvl];
              return (
                <div key={lvl} title={`${lvl} · ${LEVEL_LABELS[lvl]}`}
                  style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:3, cursor:"default" }}>
                  <div style={{ width:12, height:12, borderRadius:"50%", background:c.badge, boxShadow:`0 0 0 2px ${c.border}` }} />
                  <span style={{ fontSize:8, fontWeight:800, color:"#9ca3af", letterSpacing:"0.2px" }}>{lvl}</span>
                </div>
              );
            })}
          </div>

          {/* spacer */}
          <div style={{ flex:1 }} />

          {/* ── Controls ── */}
          <div style={{ display:"flex", gap:5, alignItems:"center", flexShrink:0 }}>
            <button onClick={undo} disabled={undoStack.length===0}
              title={`Undo (${undoStack.length} steps)`}
              style={{ height:30, padding:"0 11px", border:"1px solid #e5e7eb", borderRadius:8, background:undoStack.length>0?"#fff":"#f9fafb", cursor:undoStack.length>0?"pointer":"not-allowed", fontSize:12, fontWeight:700, color:undoStack.length>0?"#374151":"#d1d5db", display:"flex", alignItems:"center", gap:5 }}>
              <span style={{ fontSize:13 }}>↩</span> Undo {undoStack.length>0 && <span style={{ background:"#f3f4f6",borderRadius:8,padding:"1px 5px",fontSize:10 }}>{undoStack.length}</span>}
            </button>
            <div style={{ width:1, height:20, background:"#e5e7eb", margin:"0 2px" }} />
            <button onClick={generateSummary}
              title="Generate a text summary of changes from the original structure"
              style={{ height:30, padding:"0 11px", border:"1px solid #e5e7eb", borderRadius:8, background:"#fff", cursor:"pointer", fontSize:11, fontWeight:700, color:"#374151", display:"flex", alignItems:"center", gap:5 }}>
              ≡ Summary
            </button>
            <button onClick={applyToAllBoards}
              title="Copy this board's structure to all other boards"
              style={{ height:30, padding:"0 11px", border:"1px solid #e5e7eb", borderRadius:8, background:"#fff", cursor:"pointer", fontSize:11, fontWeight:700, color:"#374151", display:"flex", alignItems:"center", gap:5 }}>
              ⇒ Apply to all
            </button>
            <div style={{ width:1, height:20, background:"#e5e7eb", margin:"0 2px" }} />
            <button onClick={downloadCSV}
              title="Download as CSV"
              style={{ height:30, padding:"0 11px", border:"1px solid #e5e7eb", borderRadius:8, background:"#fff", cursor:"pointer", fontSize:11, fontWeight:700, color:"#374151", display:"flex", alignItems:"center", gap:5 }}>
              ↓ CSV
            </button>
            <button onClick={downloadPDF}
              title="Download as PDF (opens print dialog)"
              style={{ height:30, padding:"0 11px", border:"1px solid #e5e7eb", borderRadius:8, background:"#fff", cursor:"pointer", fontSize:11, fontWeight:700, color:"#374151", display:"flex", alignItems:"center", gap:5 }}>
              ↓ PDF
            </button>
            <div style={{ width:1, height:20, background:"#e5e7eb", margin:"0 2px" }} />
            <button onClick={()=>setTransform(t=>({...t,scale:Math.min(3,t.scale*1.2)}))} style={{ width:28,height:28,border:"1px solid #e5e7eb",borderRadius:7,background:"#fff",cursor:"pointer",fontSize:17,color:"#374151",display:"flex",alignItems:"center",justifyContent:"center" }}>+</button>
            <button onClick={()=>setTransform(t=>({...t,scale:Math.max(0.1,t.scale*0.83)}))} style={{ width:28,height:28,border:"1px solid #e5e7eb",borderRadius:7,background:"#fff",cursor:"pointer",fontSize:17,color:"#374151",display:"flex",alignItems:"center",justifyContent:"center" }}>−</button>
            <button onClick={()=>setTransform({x:100,y:60,scale:0.6})} style={{ height:28,padding:"0 10px",border:"1px solid #e5e7eb",borderRadius:7,background:"#fff",cursor:"pointer",fontSize:11,fontWeight:600,color:"#374151" }}>Reset</button>
            <span style={{ fontSize:11,color:"#9ca3af",fontWeight:600,minWidth:34 }}>{Math.round(transform.scale*100)}%</span>
          </div>
        </div>

        {/* Board tabs */}
        <div style={{ display:"flex", alignItems:"flex-end", padding:"0 24px", gap:4, background:"#f8f9fb" }}>
          {boards.map(board => (
            <BoardTab
              key={board.id}
              board={board}
              isActive={board.id===activeBoard}
              onClick={() => switchBoard(board.id)}
              onRename={name => renameBoard(board.id, name)}
              onSave={() => saveBoard(board.id)}
              onLoad={() => loadBoard(board.id)}
            />
          ))}
          <div style={{ flex:1, borderBottom:"1px solid #e5e7eb", alignSelf:"flex-end", height:1 }} />
          <div style={{ fontSize:10, color:"#9ca3af", paddingBottom:8, paddingLeft:8, whiteSpace:"nowrap" }}>
            Double-click tab to rename · Save to snapshot · Load to restore
          </div>
        </div>
      </div>

      {/* ── Canvas ──────────────────────────────────────────────────────────── */}
      <div style={{ flex:1, position:"relative", overflow:"hidden" }}>
        <svg ref={svgRef} width="100%" height="100%"
          style={{ display:"block", cursor:"grab" }}
          onMouseDown={handleSvgMouseDown}
          onClick={() => { setSelectedName(null); setShowManagerSearch(false); }}>
          <g transform={`translate(${transform.x},${transform.y}) scale(${transform.scale})`}>
            <g transform={`translate(${-minX},${-minY})`}>

              {/* Row bands — fills + border lines */}
              {rowBands.map(({ lvl, y, label, count }) => {
                const c = LEVEL_COLORS[lvl];
                const isDark = lvl==="L0"||lvl==="L1";
                const bandW = maxX - minX + 160;
                const isHovered = dragging && dragHoverLevel===lvl && !dragTarget;
                return (
                  <g key={lvl}>
                    {/* Background fill */}
                    <rect x={minX-80} y={y-14} width={bandW} height={NODE_H+28}
                      fill={isDark ? c.card : c.pill}
                      opacity={isHovered ? 0.55 : 0.28}
                      style={{ transition:"opacity 0.15s" }}
                    />
                    {/* Top border line */}
                    <line x1={minX-80} y1={y-14} x2={minX-80+bandW} y2={y-14}
                      stroke={c.badge} strokeWidth={1} opacity={0.35} />
                    {/* Bottom border line */}
                    <line x1={minX-80} y1={y+NODE_H+14} x2={minX-80+bandW} y2={y+NODE_H+14}
                      stroke={c.badge} strokeWidth={1} opacity={0.35} />
                    {/* Left accent bar */}
                    <rect x={minX-80} y={y-14} width={5} height={NODE_H+28}
                      fill={c.badge} opacity={isHovered ? 0.8 : 0.45} rx={2}
                      style={{ transition:"opacity 0.15s" }} />
                    {/* Label */}
                    <text x={minX-68} y={y+NODE_H/2+4} fontSize={11} fontWeight={700}
                      fill={c.badge} opacity={isHovered ? 1 : 0.7}
                      style={{ fontFamily:"'DM Sans',sans-serif", userSelect:"none", transition:"opacity 0.15s" }}>
                      {label} ({count})
                    </text>
                    {/* Drag-to-row hint */}
                    {isHovered && (
                      <text x={minX-68} y={y+NODE_H/2+20} fontSize={9.5} fontWeight={600}
                        fill={c.badge} opacity={0.8}
                        style={{ fontFamily:"'DM Sans',sans-serif", userSelect:"none" }}>
                        Drop to set {lvl}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Connections */}
              {connections.map(conn => {
                const highlighted = !!selectedName && (conn.from===selectedName||conn.to===selectedName);
                const dimmed = !!selectedName && !highlighted;
                return (
                  <Connector key={`${conn.from}-${conn.to}`}
                    from={positions[conn.from]} to={positions[conn.to]}
                    highlighted={highlighted} dimmed={dimmed} />
                );
              })}

              {/* Nodes */}
              {employees.map(emp => {
                const pos = positions[emp.name];
                if (!pos) return null;
                return (
                  <EmployeeNode key={emp.name} employee={emp} pos={pos}
                    directReports={reportCounts[emp.name]||0}
                    isSelected={selectedName===emp.name}
                    isHighlighted={!!selectedName && selectedName!==emp.name && highlightSet.has(emp.name)}
                    isDimmed={!!selectedName && !highlightSet.has(emp.name)}
                    isDragTarget={dragTarget===emp.name}
                    onSelect={handleSelect}
                    onDragStart={handleNodeDragStart}
                    onDrop={handleDrop}
                  />
                );
              })}
            </g>
          </g>
        </svg>

        {/* Drag ghost */}
        {dragging && dragPos && draggedEmp && (() => {
          const c = LEVEL_COLORS[draggedEmp.level]||LEVEL_COLORS.L8;
          return (
            <div style={{ position:"fixed", left:dragPos.x-NODE_W/2, top:dragPos.y-NODE_H/2, width:NODE_W, height:NODE_H, background:c.card, border:`2px solid ${c.badge}`, borderRadius:13, boxShadow:"0 16px 48px rgba(0,0,0,0.22)", pointerEvents:"none", zIndex:9999, transform:"rotate(2deg) scale(1.07)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:5, opacity:0.93 }}>
              <div style={{ width:42,height:42,borderRadius:"50%",background:`hsl(${nameToHue(draggedEmp.name)},52%,58%)`,display:"flex",alignItems:"center",justifyContent:"center" }}>
                <span style={{ color:"#fff",fontWeight:800,fontSize:14 }}>{getInitials(draggedEmp.name)}</span>
              </div>
              <div style={{ fontSize:11,fontWeight:700,color:c.text,textAlign:"center",lineHeight:1.3,padding:"0 8px" }}>{draggedEmp.name}</div>
            </div>
          );
        })()}

        {/* Drop hint */}
        {dragging && (dragTarget || (!dragTarget && dragHoverLevel)) && (() => {
          if (dragTarget) {
            const de=byName[dragging.name], te=byName[dragTarget];
            const valid = de&&te && LEVEL_ORDER.indexOf(te.level)<LEVEL_ORDER.indexOf(de.level);
            return (
              <div style={{ position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)", background:"#fff", border:`1.5px solid ${valid?"#10b981":"#ef4444"}`, color:valid?"#059669":"#dc2626", borderRadius:20, padding:"7px 18px", fontSize:12, fontWeight:700, boxShadow:`0 4px 16px ${valid?"rgba(16,185,129,0.18)":"rgba(239,68,68,0.15)"}`, pointerEvents:"none", zIndex:9999 }}>
                {valid ? `→ Set ${dragTarget.split(" ")[0]} as manager` : `✕ ${te?.level} is not senior enough`}
              </div>
            );
          }
          if (dragHoverLevel) {
            const de = byName[dragging.name];
            const c = LEVEL_COLORS[dragHoverLevel] || LEVEL_COLORS.L8;
            const sameLevel = de?.level === dragHoverLevel;
            return (
              <div style={{ position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)", background:"#fff", border:`1.5px solid ${sameLevel?"#d1d5db":c.badge}`, color:sameLevel?"#9ca3af":c.badge, borderRadius:20, padding:"7px 18px", fontSize:12, fontWeight:700, boxShadow:"0 4px 16px rgba(0,0,0,0.1)", pointerEvents:"none", zIndex:9999 }}>
                {sameLevel ? `Already ${dragHoverLevel}` : `→ Change to ${dragHoverLevel} · ${LEVEL_LABELS[dragHoverLevel]}`}
              </div>
            );
          }
          return null;
        })()}

        {/* ── Summary modal ─────────────────────────────────────────────── */}
        {showSummary && (
          <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.35)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center" }}
            onClick={() => setShowSummary(false)}>
            <div style={{ background:"#fff", borderRadius:16, boxShadow:"0 20px 60px rgba(0,0,0,0.2)", width:520, maxWidth:"90vw", maxHeight:"80vh", display:"flex", flexDirection:"column", overflow:"hidden" }}
              onClick={e => e.stopPropagation()}>
              <div style={{ padding:"18px 22px 14px", borderBottom:"1px solid #e5e7eb", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div>
                  <div style={{ fontSize:15, fontWeight:700, color:"#111827", fontFamily:"'DM Serif Display',serif" }}>Changes Summary</div>
                  <div style={{ fontSize:11, color:"#9ca3af", marginTop:2 }}>Compared to the original structure</div>
                </div>
                <button onClick={() => setShowSummary(false)} style={{ width:28,height:28,border:"none",background:"#f3f4f6",borderRadius:"50%",cursor:"pointer",fontSize:15,color:"#9ca3af",display:"flex",alignItems:"center",justifyContent:"center" }}>×</button>
              </div>
              <div style={{ padding:"16px 22px", overflowY:"auto", flex:1 }}>
                <pre style={{ margin:0, fontSize:12, lineHeight:1.7, fontFamily:"'DM Sans',monospace,sans-serif", color:"#374151", whiteSpace:"pre-wrap", wordBreak:"break-word" }}>
                  {summaryText}
                </pre>
              </div>
              <div style={{ padding:"12px 22px", borderTop:"1px solid #f3f4f6", display:"flex", gap:8, justifyContent:"flex-end" }}>
                <button
                  onClick={() => { navigator.clipboard?.writeText(summaryText); }}
                  style={{ height:30, padding:"0 14px", border:"1px solid #e5e7eb", borderRadius:8, background:"#fff", cursor:"pointer", fontSize:11, fontWeight:700, color:"#374151" }}>
                  Copy text
                </button>
                <button onClick={() => setShowSummary(false)} style={{ height:30, padding:"0 14px", border:"none", borderRadius:8, background:"#111827", cursor:"pointer", fontSize:11, fontWeight:700, color:"#fff" }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
        {selectedEmp && (
          <div style={{ position:"absolute", top:16, right:16, width:282, background:"#fff", border:"1px solid #e5e7eb", borderRadius:16, boxShadow:"0 8px 40px rgba(0,0,0,0.11)", padding:20, zIndex:100, maxHeight:"calc(100vh - 130px)", overflowY:"auto" }}
            onClick={e=>e.stopPropagation()}>
            {(() => {
              const c=LEVEL_COLORS[selectedEmp.level]||LEVEL_COLORS.L8;
              return (
                <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:16 }}>
                  <div style={{ width:48,height:48,borderRadius:"50%",background:`hsl(${nameToHue(selectedEmp.name)},52%,58%)`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                    <span style={{ color:"#fff",fontWeight:800,fontSize:16 }}>{getInitials(selectedEmp.name)}</span>
                  </div>
                  <div style={{ flex:1,minWidth:0 }}>
                    <div style={{ fontSize:14,fontWeight:700,color:"#111827",lineHeight:1.3 }}>{selectedEmp.name}</div>
                    <div style={{ fontSize:11,color:"#6b7280",marginTop:2 }}>{selectedEmp.title}</div>
                    <div style={{ display:"inline-flex",alignItems:"center",marginTop:4,padding:"2px 9px",borderRadius:10,background:c.pill,fontSize:10,fontWeight:700,color:c.pillText }}>{selectedEmp.level} · {LEVEL_LABELS[selectedEmp.level]}</div>
                  </div>
                  <button onClick={()=>{setSelectedName(null);setShowManagerSearch(false);}} style={{ width:26,height:26,border:"none",background:"#f3f4f6",borderRadius:"50%",cursor:"pointer",fontSize:14,color:"#9ca3af",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>×</button>
                </div>
              );
            })()}

            {/* Manager section */}
            <div style={{ marginBottom:14 }}>
              <div style={{ fontSize:10,fontWeight:700,color:"#9ca3af",textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:6,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
                Line Manager
                <button onClick={()=>setShowManagerSearch(v=>!v)}
                  style={{ fontSize:10,fontWeight:700,color:"#2563eb",background:"none",border:"1px solid #bfdbfe",borderRadius:6,padding:"2px 8px",cursor:"pointer" }}>
                  {showManagerSearch?"Cancel":"Change"}
                </button>
              </div>
              {selectedEmp.manager ? (
                <div className="panel-row" onClick={()=>setSelectedName(selectedEmp.manager)}
                  style={{ display:"flex",alignItems:"center",gap:8,padding:"7px 10px",background:"#f9fafb",borderRadius:8,cursor:"pointer",transition:"background 0.12s" }}>
                  <div style={{ width:28,height:28,borderRadius:"50%",background:`hsl(${nameToHue(selectedEmp.manager)},52%,58%)`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                    <span style={{ color:"#fff",fontWeight:800,fontSize:10 }}>{getInitials(selectedEmp.manager)}</span>
                  </div>
                  <div>
                    <div style={{ fontSize:12,fontWeight:600,color:"#111827" }}>{selectedEmp.manager}</div>
                    <div style={{ fontSize:10,color:"#9ca3af" }}>{byName[selectedEmp.manager]?.title}</div>
                  </div>
                </div>
              ) : (
                <div style={{ fontSize:12,color:"#9ca3af",fontStyle:"italic",padding:"6px 0" }}>No manager assigned</div>
              )}
              {showManagerSearch && (
                <div style={{ marginTop:8 }}>
                  <input autoFocus value={managerSearch} onChange={e=>setManagerSearch(e.target.value)}
                    placeholder="Search by name or title…"
                    style={{ width:"100%",padding:"8px 10px",border:"1.5px solid #bfdbfe",borderRadius:8,fontSize:12,outline:"none",fontFamily:"'DM Sans',sans-serif",color:"#111827",background:"#f0f7ff" }} />
                  {managerSearch.trim() && (
                    <div style={{ marginTop:4,border:"1px solid #e5e7eb",borderRadius:8,overflow:"hidden",maxHeight:200,overflowY:"auto" }}>
                      {managerSearchResults.length===0 && <div style={{ padding:"10px 12px",fontSize:11,color:"#9ca3af" }}>No eligible managers found</div>}
                      {managerSearchResults.map(m => {
                        const mc=LEVEL_COLORS[m.level]||LEVEL_COLORS.L8;
                        return (
                          <div key={m.name} className="mgr-result" onClick={()=>handleAssignManager(m.name)}
                            style={{ display:"flex",alignItems:"center",gap:8,padding:"8px 10px",cursor:"pointer",borderBottom:"1px solid #f3f4f6",background:"#fff",transition:"background 0.12s" }}>
                            <div style={{ width:26,height:26,borderRadius:"50%",background:`hsl(${nameToHue(m.name)},52%,58%)`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                              <span style={{ color:"#fff",fontWeight:800,fontSize:9 }}>{getInitials(m.name)}</span>
                            </div>
                            <div style={{ flex:1,minWidth:0 }}>
                              <div style={{ fontSize:12,fontWeight:600,color:"#111827" }}>{m.name}</div>
                              <div style={{ fontSize:10,color:"#9ca3af" }}>{m.title}</div>
                            </div>
                            <span style={{ fontSize:9,fontWeight:700,padding:"2px 6px",borderRadius:7,background:mc.pill,color:mc.pillText,flexShrink:0 }}>{m.level}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Direct reports */}
            <div>
              <div style={{ fontSize:10,fontWeight:700,color:"#9ca3af",textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:6 }}>
                Direct Reports ({selectedReports.length})
              </div>
              <div style={{ display:"flex",flexDirection:"column",gap:3 }}>
                {selectedReports.length===0 && <div style={{ fontSize:12,color:"#9ca3af",fontStyle:"italic" }}>No direct reports</div>}
                {selectedReports.map(rName => {
                  const r=byName[rName]; if(!r) return null;
                  const rc=LEVEL_COLORS[r.level]||LEVEL_COLORS.L8;
                  return (
                    <div key={rName} className="panel-row" onClick={()=>setSelectedName(rName)}
                      style={{ display:"flex",alignItems:"center",gap:8,padding:"6px 8px",background:"#f9fafb",borderRadius:7,cursor:"pointer",transition:"background 0.12s" }}>
                      <div style={{ width:22,height:22,borderRadius:"50%",background:`hsl(${nameToHue(rName)},52%,58%)`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                        <span style={{ color:"#fff",fontWeight:800,fontSize:8 }}>{getInitials(rName)}</span>
                      </div>
                      <div style={{ flex:1,minWidth:0 }}>
                        <div style={{ fontSize:11,fontWeight:600,color:"#111827",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>{rName}</div>
                        <div style={{ fontSize:9,color:"#9ca3af" }}>{r.title}</div>
                      </div>
                      <span style={{ fontSize:8,fontWeight:700,padding:"1px 5px",borderRadius:6,background:rc.pill,color:rc.pillText,flexShrink:0 }}>{r.level}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
