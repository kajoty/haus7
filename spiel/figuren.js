// figuren.js – die drei Protagonisten für Haus Nr. 7.
// Bruno: Erfinder mit weißem Kittel, wirren Haaren, Brille und sichtbaren Gelenken.
// Ottilie: heimliche Erfinderin in Kleid und Schürze, mit Brille und Haarsträhnen.
// W1SCH: runder Wischroboter wie ein moderner Saugroboter (runde Scheibe).
// Wird von index.html (Küche 1985) und game.js (drei Zeiten) genutzt.
// Der Host liefert die Primitiven, damit jedes Spiel seinen eigenen Look behält.
//
// H = { box(w,h,d,color,x,y,z,parent,emissive), cyl(r1,r2,h,seg,color,x,y,z,parent,emissive),
//       ball(r,color,x,y,z,parent,emissive), group(x,y,z,parent) }
function MAKE_FIGURES(H){
  const {box,cyl,ball,group}=H;

  // Gelenk: dunkle Kugel plus Ring, damit Ellbogen und Knie klar zu sehen sind.
  function joint(parent,c,x,y,z,r){
    ball(r,c,x,y,z,parent);
    const ring=cyl(r*1.2,r*1.2,r*.55,8,c,x,y,z,parent);ring.rotation.x=1.57;ring.rotation.z=.4;
    ball(r*.7,c,x,y,z,parent);return ring;
  }
  // Arm: Schultergelenk -> Oberarm -> Ellbogen -> Unterarm -> Hand
  function arm(parent,side,o){
    const sh=group(side*o.sx,o.sy,0,parent);
    box(o.tw,o.ul,o.tw*o.d,o.c,0,-o.ul/2,0,sh);
    const elbow=group(0,-o.ul,0,sh);
    joint(sh,o.jc,0,-o.ul,0,o.tw*.7);
    box(o.tw*.88,o.fl,o.tw*.88*o.d,o.c,0,-o.fl/2,0,elbow);
    box(o.tw*1.3,o.hh,o.tw*o.d*1.15,o.hc,0,-o.fl-o.hh/2,0,elbow); // Hand/Handschuh
    sh.rotation.x=-.12;elbow.rotation.x=.18;      // leichte Grundhaltung: Ellbogen sichtbar
    return{shoulder:sh,elbow,rest:{s:-.12,e:.18}};
  }
  // Bein: Hüftgelenk -> Oberschenkel -> Knie -> Unterschenkel -> Stiefel
  function leg(parent,side,o){
    const hip=group(side*o.lx,o.hy,0,parent);
    box(o.lw,o.ul,o.lw*o.d,o.c,0,-o.ul/2,0,hip);
    const knee=group(0,-o.ul,0,hip);
    joint(hip,o.jc,0,-o.ul,0,o.lw*.72);
    box(o.lw*.88,o.ll,o.lw*.88*o.d,o.c,0,-o.ll/2,0,knee);
    box(o.lw*1.35,o.fh,o.lw*o.d*1.7,o.fc,0,-o.ll-o.fh/2,o.lw*.25,knee); // Stiefel
    knee.rotation.x=.12;                          // Knie leicht gebeugt
    return{hip,knee,rest:{h:0,k:.12}};
  }
  // Wirres Haar: viele dünne Büschel, teils schräg
  function hair(parent,haar,list){
    for(const[x,y,z,w,h,d,rz,ry]of list){
      const m=box(w,h,d,haar,x,y,z,parent);
      m.rotation.z=rz||0;m.rotation.y=ry||0}
  }
  function brille(parent,lens,band,x,y,z,r){
    [-1,1].forEach(s=>{cyl(r,r,r*.4,10,lens,s*x,y,z+ .14,parent).rotation.x=1.57;
      cyl(r*1.15,r*1.15,r*.28,8,band,s*x,y,z+.13,parent).rotation.x=1.57});
    box(x*2+r*1.6,r*.5,r*.5,band,0,y,z+.14,parent);      // Steg
    [-1,1].forEach(s=>box(r*.5,r*.5,x,band,s*x*1.7,y,z,parent)); // Bügel
  }

  // ---------------- Bruno (1985, Erfinder) ----------------
  function bruno(parent){
    const COAT='#f6f1e2',LAP='#e2dabf',COAT2='#e6dfc9',PANT='#7a5430',
          BOOT='#3a2a1a',SOLE='#221812',SKIN='#e6ab78',NOSE='#c98a60',
          HAIR='#fbfaf4',BROW='#e8e4d8',BAND='#5a4a2a',LENS='#a8e4ff',GLOVE='#d8ad25',
          JC='#2f2a3f',PEN1='#c4501f',PEN2='#3f7f8f',BUT='#6a5a3a';
    // Beine mit sichtbaren Knien, Hosenaufschlag und Stiefelsohlen
    const legL=leg(parent,-1,{lx:.14,hy:.72,ul:.34,ll:.34,lw:.17,d:1.1,c:PANT,jc:JC,fc:BOOT,fh:.12});
    const legR=leg(parent, 1,{lx:.14,hy:.72,ul:.34,ll:.34,lw:.17,d:1.1,c:PANT,jc:JC,fc:BOOT,fh:.12});
    [-1,1].forEach(s=>box(.19,.05,.36,SOLE,s*.14,.03,0,parent));      // Sohlen
    [-1,1].forEach(s=>box(.18,.05,.19,COAT2,s*.14,.44,0,parent));     // Hosenaufschlag
    // Mantel: Schoß, Torso, Revers, Knopfleiste, Kragen, Gürtel, Taschen
    box(.54,.44,.36,COAT,0,.7,0,parent);
    box(.5,.58,.34,COAT,0,1.12,0,parent);
    box(.1,.58,.36,LAP,0,1.12,0,parent);
    box(.5,.1,.38,COAT,0,1.43,0,parent);
    [-1,1].forEach(s=>{const l=box(.15,.32,.04,LAP,s*.12,1.28,.17,parent);l.rotation.z=s*.08});
    [1.06,.9,.74].forEach(y=>ball(.035,BUT,.1,y,.18,parent))
    ;box(.54,.07,.37,COAT2,0,.88,0,parent);                           // Gürtel
    box(.08,.06,.05,'#7a6a3a',.02,.88,.19,parent);                    // Schnalle
    [-1,1].forEach(s=>box(.16,.14,.03,LAP,s*.16,.66,.18,parent));     // Taschen
    // Taschenschutz mit Stiften
    box(.2,.16,.03,'#e8e2d0',-.14,1.16,.19,parent);
    box(.02,.14,.02,PEN1,-.19,1.18,.21,parent);box(.02,.14,.02,PEN2,-.15,1.18,.21,parent);
    box(.02,.13,.02,'#d9a21b',-.11,1.18,.21,parent);
    // Arme mit Ellbogen, Hände in Gummihandschuhen
    const armL=arm(parent,-1,{sx:.34,sy:1.36,ul:.28,fl:.28,tw:.15,d:1.05,c:COAT,jc:JC,hc:GLOVE,hh:.16});
    const armR=arm(parent, 1,{sx:.34,sy:1.36,ul:.28,fl:.28,tw:.15,d:1.05,c:COAT,jc:JC,hc:GLOVE,hh:.16});
    [-1,1].forEach(s=>box(.17,.06,.19,LAP,s*.34,1.08,0,parent));      // Manschetten
    [-1,1].forEach(s=>box(.16,.05,.19,SKIN,s*.31,1.0,0,parent));      // Handgelenk
    // Hals, Kopf, Ohren, Gesicht
    box(.15,.1,.15,SKIN,0,1.46,0,parent);
    box(.32,.3,.3,SKIN,0,1.63,0,parent);
    [-1,1].forEach(s=>box(.05,.12,.1,SKIN,s*.18,1.63,0,parent));      // Ohren
    box(.34,.09,.31,'#cdbfaf',0,1.51,.01,parent);                     // Bartstoppeln
    box(.07,.1,.1,NOSE,0,1.61,.18,parent);                            // Nase
    ball(.035,'#2a2438',-.08,1.68,.16,parent);ball(.035,'#2a2438',.08,1.68,.16,parent);
    [-1,1].forEach(s=>{const b=box(.09,.03,.04,BROW,s*.08,1.73,.17,parent);b.rotation.z=-s*.25});
    box(.12,.03,.05,'#d8d0c0',0,1.53,.17,parent);                     // Schnauzer
    brille(parent,LENS,BAND,.1,1.76,0,.085);
    // wirre Haare
    hair(parent,HAIR,[
      [0,1.86,0,.34,.12,.32,0,0],[-.07,1.95,-.05,.15,.13,.17,.2,.3],[.08,1.96,.02,.13,.15,.15,-.25,-.3],
      [-.16,1.91,.03,.13,.17,.18,.35,.1],[.17,1.89,0,.12,.15,.18,-.35,-.1],[0,1.89,-.16,.24,.13,.12,0,0],
      [-.2,1.79,-.02,.1,.18,.15,.5,0],[.21,1.79,0,.1,.18,.15,-.5,0],
      [-.1,2.01,-.07,.08,.11,.09,.3,.4],[.04,2.02,.05,.08,.12,.09,-.3,-.4],[.13,2.01,-.02,.07,.13,.08,-.5,.2]]
    );
    return{armL,armR,legL,legR};
  }

  // ---------------- Ottilie (1900, heimliche Erfinderin) ----------------
  function ottilie(parent){
    const DRESS='#6a4a7a',DRESS2='#5a3d68',APRON='#e8e0cf',TRIM='#c9a0d8',LACE='#f0e8dc',
          SKIN='#e8b88c',HAIR='#b8a48c',HAIR2='#8f7c66',BAND='#4a3a2a',LENS='#bfe0ff',
          JC='#3a2a3a',SHOE='#3a2a22',BUT='#e8e0cf';
    // Beine und Schuhe (Knie sichtbar)
    const legL=leg(parent,-1,{lx:.12,hy:.68,ul:.32,ll:.32,lw:.13,d:1,c:DRESS,jc:JC,fc:SHOE,fh:.1});
    const legR=leg(parent, 1,{lx:.12,hy:.68,ul:.32,ll:.32,lw:.13,d:1,c:DRESS,jc:JC,fc:SHOE,fh:.1});
    // Rock in zwei Stufen mit Saum und Borte
    cyl(.32,.52,.6,12,DRESS,0,.74,0,parent);
    cyl(.5,.5,.06,12,DRESS2,0,.44,0,parent);
    cyl(.52,.52,.03,12,TRIM,0,.41,0,parent);
    // Mieder, Schürze, Brusttuch, Kragen
    box(.4,.5,.28,DRESS,0,1.14,0,parent);
    box(.5,.36,.32,DRESS2,0,.98,0,parent);
    box(.34,.46,.05,APRON,0,1.12,.15,parent);
    box(.3,.5,.3,APRON,0,.72,.06,parent);            // Schürzenrock vorn
    box(.46,.08,.34,LACE,0,1.42,0,parent);           // Spitzenkragen
    box(.12,.14,.03,LACE,0,1.34,.16,parent);         // Brusttuch
    [1.02,.86].forEach(y=>ball(.028,BUT,.07,y,.17,parent));
    box(.06,.06,.03,TRIM,0,.94,.18,parent);          // Brosche
    // Ärmel und Arme mit Ellbogen
    const armL=arm(parent,-1,{sx:.26,sy:1.34,ul:.26,fl:.26,tw:.13,d:1,c:DRESS,jc:JC,hc:SKIN,hh:.13});
    const armR=arm(parent, 1,{sx:.26,sy:1.34,ul:.26,fl:.26,tw:.13,d:1,c:DRESS,jc:JC,hc:SKIN,hh:.13});
    [-1,1].forEach(s=>{const pf=cyl(.09,.09,.1,8,LACE,s*.26,1.09,0,parent);pf.rotation.z=1.57}); // Puffärmel
    [-1,1].forEach(s=>box(.13,.05,.14,LACE,s*.26,1.0,0,parent));  // Spitzenmanschetten
    // Kopf, Gesicht, Haar
    box(.14,.09,.14,SKIN,0,1.45,0,parent);
    box(.3,.29,.29,SKIN,0,1.61,0,parent);
    [-1,1].forEach(s=>ball(.04,SKIN,s*.16,1.61,0,parent));        // Ohrringe tragende Ohrläppchen
    [-1,1].forEach(s=>ball(.022,TRIM,s*.16,1.55,0,parent));       // Ohrringe
    box(.07,.08,.08,'#d8a07a',0,1.58,.16,parent);                 // Nase
    ball(.028,'#2a2438',-.07,1.64,.15,parent);ball(.028,'#2a2438',.07,1.64,.15,parent);
    [-1,1].forEach(s=>{const b=box(.07,.02,.03,HAIR2,s*.07,1.69,.16,parent);b.rotation.z=-s*.15});
    box(.06,.02,.04,'#b06a5a',0,1.53,.16,parent);                 // Lippen
    brille(parent,LENS,BAND,.075,1.65,0,.07);
    // Haar: Mittelscheitel, Strähnen, Knoten, Schleife
    hair(parent,HAIR,[
      [0,1.82,0,.32,.14,.3,0,0],[-.14,1.8,.02,.12,.18,.16,.15,0],[.14,1.8,.02,.12,.18,.16,-.15,0],
      [-.16,1.72,.02,.08,.2,.12,.25,0],[.16,1.72,.02,.08,.2,.12,-.25,0],
      [0,1.8,-.15,.26,.16,.12,0,0],[0,1.9,.06,.2,.08,.14,0,0]]);
    ball(.14,HAIR,0,1.74,-.17,parent);            // Knoten
    ball(.09,TRIM,0,1.84,-.18,parent);            // Schleife
    [-1,1].forEach(s=>box(.05,.14,.05,TRIM,s*.09,1.8,-.18,parent).rotation.z=s*.5);
    return{armL,armR,legL,legR};
  }

  // ---------------- W1SCH (2200, Putzroboter) ----------------
  // Runder Wischroboter wie ein moderner Saugroboter: flache Scheibe mit Sensorturm.
  function w1sch(parent){
    const SHELL='#e8eef4',SHELL2='#c9d6e2',DARK='#33404d',RING='#1f2a34',TRIM='#c9d6e2',
          EYE='#6dffd5',EYE2='#1a8a70',ACC='#ffb45c',BRUSH='#8fa3b5',BRUSH2='#6a7a8a';
    // Grundscheibe: Stoßstange außen, Deckel, Oberplatte
    cyl(.56,.58,.16,24,DARK,0,.16,0,parent);        // Stoßstange
    cyl(.54,.55,.06,24,RING,0,.24,0,parent);
    cyl(.52,.53,.14,24,SHELL,0,.34,0,parent);       // Deckel
    cyl(.42,.44,.05,24,SHELL2,0,.42,0,parent);      // Oberplatte
    // Fugen und Lüftungsring
    const ring=cyl(.5,.5,.02,24,RING,0,.41,0,parent);
    for(let i=0;i<8;i++){const a=i/8*6.283;box(.06,.03,.1,DARK,Math.cos(a)*.33,.45,Math.sin(a)*.33,parent).rotation.y=-a}
    // Sensorturm mit Lidar, dreht sich
    const turret=group(0,.44,0,parent);
    cyl(.13,.15,.1,12,SHELL2,0,.05,0,turret);
    cyl(.09,.09,.12,12,DARK,0,.15,0,turret);
    const lidar=group(0,.26,0,turret);
    cyl(.11,.11,.1,12,RING,0,0,0,lidar);
    cyl(.1,.1,.03,12,EYE,0,.06,0,lidar,'#1a8a70');
    // Anzeigefeld mit zwei Augen und Mundbalken, deutlich auf dem Deckel vorn
    const face=group(0,.47,.26,parent);
    box(.36,.14,.06,DARK,0,0,0,face);
    box(.32,.1,.02,'#0f1620',0,0,.04,face);
    [-1,1].forEach(s=>ball(.045,EYE,s*.1,.01,.05,face,'#3ad0a0'));
    box(.16,.025,.02,EYE,0,-.05,.05,face,'#1a8a70');
    [-1,1].forEach(s=>box(.05,.05,.02,TRIM,s*.17,.0,.04,face));
    // Seitliche Rotationsbürsten
    const brushL=group(-.44,.05,.34,parent),brushR=group(0,.05,.32,parent);
    [[brushL,-1,0],[brushR,1,0]].forEach(([bg,s])=>{
      cyl(.02,.02,.16,6,BRUSH2,0,.06,0,bg);
      const head=group(0,0,0,bg);
      for(let i=0;i<3;i++){const a=i/3*6.283;const f=box(.05,.05,.2,BRUSH,Math.cos(a)*.09,0,Math.sin(a)*.09,head);f.rotation.y=a}
      bg.userData.head=head});
    parent.userData.brushL=brushL;parent.userData.brushR=brushR;
    // Hintere Antriebsräder und Ladeanschluss
    [-1,1].forEach(s=>{const w=cyl(.09,.09,.05,10,RING,s*.4,.05,-.34,parent);w.rotation.z=1.57});
    box(.16,.06,.03,ACC,0,.16,.58,parent);          // Ladekontakt
    // Peilsender/Antenne auf dem Turm
    cyl(.012,.012,.22,4,RING,0,.42,0,turret);
    ball(.04,EYE,0,.54,0,turret,'#2a8a70');
    // Keine menschlichen Gliedmaßen: Posen steuern Turm und Bürsten.
    return{armL:null,armR:null,legL:null,legR:null,turret,lidar,brushes:[brushL.userData.head,brushR.userData.head],hover:0};
  }

  const BAU={bruno,ottilie,w1sch};
  // Figur zusammenbauen: liefert eine Gruppe mit .parts für die Laufanimation.
  function make(name,x,z,parent){
    const g=group(x,0,z,parent);
    const parts=BAU[name]?BAU[name](g):null;
    g.parts=parts;
    return g;
  }
  // Laufpose: Arme und Beine schwingen, Knie und Ellbogen beugen sich sichtbar.
  // Der Roboter hat keine Gliedmaßen: Turm dreht, Bürsten kreisen, Scheibe wippt.
  function walkPose(g,ph){
    const p=g.parts;if(!p)return;
    const s=Math.sin(ph);
    if(p.armL){p.armL.shoulder.rotation.x=-.12-s*.7;p.armL.elbow.rotation.x=.18+Math.max(0,s)*.7}
    if(p.armR){p.armR.shoulder.rotation.x=-.12+s*.7;p.armR.elbow.rotation.x=.18+Math.max(0,-s)*.7}
    if(p.legL){p.legL.hip.rotation.x=-s*.6;p.legL.knee.rotation.x=.12+Math.max(0,s)*.9}
    if(p.legR){p.legR.hip.rotation.x=s*.6;p.legR.knee.rotation.x=.12+Math.max(0,-s)*.9}
    if(p.turret){p.turret.rotation.y=Math.sin(ph*.5)*.5;p.lidar.rotation.y=ph*1.4}
    if(p.brushes)p.brushes.forEach((b,i)=>{if(b)b.rotation.y=ph*(i?2.4:-2.4)});
    if(p.lidar!==undefined)g.position.y=Math.abs(s)*.02;      // leichtes Wippen
  }
  function idlePose(g){
    const p=g.parts;if(!p)return;
    if(p.armL){p.armL.shoulder.rotation.x=p.armL.rest.s;p.armL.elbow.rotation.x=p.armL.rest.e}
    if(p.armR){p.armR.shoulder.rotation.x=p.armR.rest.s;p.armR.elbow.rotation.x=p.armR.rest.e}
    if(p.legL){p.legL.hip.rotation.x=0;p.legL.knee.rotation.x=p.legL.rest.k}
    if(p.legR){p.legR.hip.rotation.x=0;p.legR.knee.rotation.x=p.legR.rest.k}
    if(p.turret)p.turret.rotation.y=0;
    if(p.lidar!==undefined)g.position.y=0;
  }
  return{make,walkPose,idlePose,bruno,ottilie,w1sch};
}
