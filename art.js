// Original vector scenes. Shapes are narrative illustrations, never photographs.
// The 130 seats in the New Zealand scene are actual counted seats.
(() => {
  const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const line = (x1, y1, x2, y2, color, width = 2, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const circle = (x, y, radius, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" ${extra}/>`;
  const paper = '#F7F3EB', gold = '#EBC56C', night = '#0E1E32', ink = '#161616';
  const skyWindows = (x, y, columns, rows) => Array.from({length: columns * rows}, (_, i) => rect(x + (i % columns) * 8, y + Math.floor(i / columns) * 10, 3, 4, '#E8D39A')).join('');
  const wave = (y, color) => path(`M0 ${y} Q20 ${y-3} 40 ${y} T80 ${y} T120 ${y} T160 ${y} T200 ${y} T240 ${y} T280 ${y} T320 ${y}`, 'none', `stroke="${color}" stroke-width="1"`);
  const plane = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${path('M-20 0 L-4 -3 L4 -16 L8 -15 L5 -3 L24 0 L5 3 L8 12 L4 13 L-4 3 Z', '#DFE6E4')}</g>`;
  const flag = (x, y, colors, w = 34, h = 18) => colors.map((c, i) => rect(x, y + h*i/colors.length, w, h/colors.length, c)).join('') + line(x, y-2, x, y+h+9, paper, 1);
  const scenes = {};

  scenes.ship = () => {
    let s = rect(0,0,320,140,'#E9C592') + rect(0,82,320,58,'#245365');
    s += path('M0 69 L40 53 L74 62 L111 47 L143 59 L180 42 L218 53 L258 43 L292 59 L320 47 L320 83 L0 83Z', '#C5A47F');
    s += rect(20,77,191,13,'#39484C') + path('M12 87 H237 L218 111 H36Z', '#162C3B');
    s += rect(19,54,24,29,paper) + rect(24,60,13,7,'#366374') + rect(29,43,10,14,'#F2E4C9');
    for (let i = 0; i < 8; i++) s += rect(49+i*19,65,18,16,['#A34435','#D5AD56','#406A79','#717D58'][i%4]);
    s += line(22,83,228,83,gold,2) + line(35,113,213,113,'#A6CAC7',2);
    s += circle(28,93,6,'#E8C26E') + circle(28,93,2,'#6E322B');
    s += path('M26 86 C8 70 37 69 24 53 C4 33 40 28 30 10 C65 19 38 34 51 49 C67 69 37 68 43 85Z', '#5B5245', 'opacity=".65"');
    s += plane(254,46,.63) + line(242,59,213,87,'#8C4A35',1,'stroke-dasharray="3 4"');
    return s + wave(124,'#71A0A4') + wave(134,'#71A0A4');
  };

  scenes.market = () => {
    let s = rect(0,0,320,140,night);
    s += path('M7 125 V92 H18 V63 H25 V88 H40 V78 H49 V112 H62 V57 H70 V38 H75 V57 H82 V120 H98 V90 H109 V120 H123 V70 H132 V106 H145 V125Z','#29465B');
    s += line(72,39,72,15,gold,2) + circle(72,62,10,'#526B7B') + circle(72,29,6,'#526B7B');
    for(let y=25;y<132;y+=25) s += line(150,y,312,y,'#2B4053',1);
    const heights = [10,17,13,21,29,18,28,25,39,45,38,59];
    heights.forEach((h,i) => {
      let x=153+i*13, bottom=124-i*3;
      s += line(x+3,bottom-h-5,x+3,bottom+5,'#B3CEAA',1);
      s += rect(x,bottom-h,7,h,i===5||i===7?'#BD6959':'#89B991');
    });
    s += path('M151 120 C187 112 210 100 236 83 S279 44 307 22','none','stroke="#EBC56C" stroke-width="4"');
    return s + path('M294 21 L314 15 L307 35Z',gold);
  };

  scenes.seats = () => {
    let s=rect(0,0,320,140,'#E8E9DF');
    s += path('M15 123 L19 119 L21 74 L32 47 L50 47 L63 74 L65 119 L72 123Z','#7B9B9B');
    s += rect(17,77,49,5,'#D1DBCA') + rect(14,93,56,5,'#D1DBCA') + rect(10,110,65,6,'#D1DBCA');
    s += line(42,47,42,27,'#354E5F',2) + path('M43 28 L66 35 L43 41Z','#234F77');
    const categories = [65,58,7], colors=['#C2A052','#526F87','#6F895A'];
    let n=0;
    for(let row=0;row<10;row++) for(let col=0;col<13;col++) {
      let cat=0, end=categories[0];
      while(n>=end) end+=categories[++cat];
      s += circle(85+col*7.1,17+row*11.5,2.8,colors[cat]);
      n++;
    }
    return s;
  };

  scenes.drones = () => {
    let s=rect(0,0,320,140,night);
    s += circle(283,24,14,'#E8D5A5');
    for(let i=0;i<13;i++) {
      const x=i*26, h=[35,54,45,63,38,50,67,42,54,38,61,50,35][i];
      s += rect(x,140-h,23,h,i%2?'#28394A':'#344454') + skyWindows(x+5,146-h,2,Math.floor((h-10)/10));
    }
    s += plane(58,33,.65)+plane(147,54,.5)+plane(225,30,.5);
    s += line(18,99,82,49,'#DBC275',2,'stroke-dasharray="3 4"') + line(268,105,185,46,'#DBC275',2,'stroke-dasharray="3 4"');
    s += path('M117 114 L114 98 L122 104 L126 85 L134 106 L143 97 L140 117Z','#EAB95B');
    return s;
  };

  scenes.hunger = () => {
    let s=rect(0,0,320,140,'#4A1216');
    s += circle(250,48,34,'#823D3C');
    for(let i=0;i<3;i++) {
      const x=35+i*27;
      s += line(x,114,x,45-i*6,'#DDBB71',2);
      for(let y=52-i*6;y<95;y+=11) s += path(`M${x} ${y+8} Q${x-13} ${y+1} ${x-8} ${y-5} Q${x+2} ${y-1} ${x} ${y+8} M${x} ${y+8} Q${x+13} ${y+1} ${x+8} ${y-5} Q${x-2} ${y-1} ${x} ${y+8}`,gold);
    }
    s += path('M134 92 Q202 73 275 92 L263 112 Q205 145 145 113Z','#C8A47D');
    s += path('M134 92 Q204 75 275 92 Q204 113 134 92Z','#6A3C32');
    s += path('M149 93 Q204 84 260 93 Q206 100 149 93Z','#351D21');
    s += line(291,51,260,95,'#CEB487',6) + circle(294,45,8,'#CEB487');
    return s;
  };

  scenes.court = () => {
    let s=rect(0,0,320,140,'#0B3B2E');
    s += path('M19 57 L108 20 L196 57Z','#DBD0AC') + rect(19,60,177,9,'#BBA77E');
    for(let x=34;x<185;x+=32) s+=rect(x,69,15,53,'#C8BEA0')+rect(x-3,119,21,6,'#E3D9BA');
    s += rect(12,126,193,7,'#DBCDA7');
    s += `<g transform="translate(257 73) rotate(-34)">${rect(-4,0,9,53,'#D5AC6B')}${rect(-27,-4,54,22,'#E8C78C')}${rect(-31,-7,9,28,'#B78953')}${rect(22,-7,9,28,'#B78953')}</g>`;
    s += rect(226,124,66,10,'#D7BB8A');
    return s;
  };

  const parliament = (ground, country) => {
    let s=rect(0,0,320,140,ground);
    s += path('M55 70 L159 36 L267 70Z','#D9D2B9')+rect(54,71,214,10,'#ECE2C4');
    for(let x=67;x<262;x+=27) s+=rect(x,82,14,45,'#CDC4A6')+line(x+4,84,x+4,124,'#A69F8D',1);
    s += rect(44,128,235,7,'#E5DCC3')+rect(36,136,251,4,'#BBAE8E');
    s += rect(129,22,61,22,'#C0C6BD')+path('M128 23 Q158 -9 191 23Z','#AAC0BE');
    s += line(160,6,160,0,paper,1);
    if(country==='de') s+=flag(160,0,['#161616','#AB3C32','#D7B452'],27,13);
    if(country==='in') s+=flag(160,0,['#DC9850',paper,'#638057'],27,13);
    return s;
  };
  scenes.budget = () => {
    let s=rect(0,0,320,140,'#1C252E');
    s += rect(14,75,46,57,'#4E6570')+rect(65,98,40,34,'#4E6570');
    s += line(47,22,47,109,'#9BADA6',3)+line(20,26,151,26,'#9BADA6',3)+line(47,12,128,26,'#9BADA6',2)+line(119,27,119,72,'#9BADA6',1);
    s += path('M115 72 Q119 82 123 72','none','stroke="#EBC56C" stroke-width="2"');
    s += path('M103 48 L207 35 L222 120 L118 133Z','#AD9E7E');
    s += path('M97 43 L201 30 L215 115 L111 128Z','#D9CEAA');
    s += path('M91 38 L195 25 L209 110 L105 123Z','#F5ECD0');
    for(let y=58;y<106;y+=11) s+=line(113,y,179,y-8,'#A59F8A',2);
    s += rect(93,35,8,84,'#B99653','transform="rotate(-8 93 35)"');
    s += flag(247,20,['#161616','#B84B40','#EBC56C'],46,24);
    for(let i=0;i<4;i++) s+=rect(225,111-i*7,55,6,'#D4BA77')+line(232,112-i*7,232,116-i*7,'#968254',1)+line(272,112-i*7,272,116-i*7,'#968254',1);
    return s;
  };
  scenes.india = () => {
    let s=rect(0,0,320,140,'#DCC8A1');
    s += path('M30 0 H291 V46 Q160 95 30 46Z','#A06C48');
    s += rect(132,19,56,30,'#ECE1BD')+rect(146,8,28,12,'#3A4F43');
    s += flag(204,8,['#C77F37',paper,'#4C7555'],37,18);
    for(let row=0;row<4;row++) for(let col=0;col<12;col++) {
      const angle=(205+col*12)*Math.PI/180, radius=55+row*20;
      const x=160+Math.cos(angle)*radius,y=26-Math.sin(angle)*radius*.65;
      s += rect(x-6,y,12,9,col<4?'#EBC56C':'#527565','rx="2"')+rect(x-6,y+8,12,4,col<4?'#B18C46':'#365947');
    }
    s += path('M145 51 L133 140 H189 L176 51Z','#D2B88C','opacity=".8"');
    return s;
  };

  scenes.canada = () => {
    let s=rect(0,0,320,140,'#344F51');
    s += path('M166 21 H262 L279 39 V131 H166Z','#EEE5CA')+path('M262 21 V39 H279Z','#C7B997');
    for(let y=63;y<122;y+=12) s+=line(183,y,259,y,'#A39E89',2);
    s += rect(186,33,15,19,'#B04C43')+rect(201,33,21,19,paper)+rect(222,33,15,19,'#B04C43');
    s += path('M210 35 L213 41 L217 39 L215 46 L212 47 L212 50 L210 50 L210 47 L205 45 L204 39 L208 41Z','#B04C43');
    s += line(82,23,82,119,gold,4)+line(34,45,131,35,gold,3);
    s += circle(82,26,5,gold)+rect(57,121,53,7,'#D9B66B');
    s += line(38,45,24,82,'#E1C98E',1)+line(38,45,53,82,'#E1C98E',1)+path('M20 82 Q38 107 58 82Z',gold);
    s += line(125,36,111,73,'#E1C98E',1)+line(125,36,140,73,'#E1C98E',1)+path('M107 73 Q125 98 145 73Z',gold);
    return s;
  };

  scenes.skater = () => {
    let s=rect(0,0,320,140,'#DCE9E6');
    s += path('M0 110 Q155 77 320 107 V140 H0Z','#F4F5EB');
    s += path('M42 125 Q155 89 273 122','none','stroke="#8BA8B3" stroke-width="2"');
    s += path('M171 57 L186 91 L155 116 M184 88 L215 113','none','stroke="#182C45" stroke-width="7" stroke-linecap="round"');
    s += path('M169 61 L137 39 L108 38 M171 59 L192 40 L221 25','none','stroke="#2A4D6D" stroke-width="6" stroke-linecap="round"');
    s += circle(169,44,9,'#D2AA88')+path('M159 40 Q164 26 176 38Z','#59433B');
    s += path('M151 119 L168 119 M211 117 L230 117','none','stroke="#657983" stroke-width="3"');
    s += path('M163 52 L175 51 L184 77 L171 82Z','#385E82');
    return s;
  };

  scenes.mexico = () => {
    let s=rect(0,0,320,140,'#E1D5BD');
    s += rect(30,29,22,88,'#58765E')+rect(52,29,22,88,paper)+rect(74,29,22,88,'#AC5147');
    s += circle(63,72,5,'#8A7E4A');
    s += rect(226,29,67,44,paper);
    for(let i=0;i<7;i++) s+=rect(226,29+i*6.28,67,3.14,'#AF5149');
    s += rect(226,29,29,25,'#3A5573');
    for(let i=0;i<12;i++) s+=circle(231+(i%4)*6,34+Math.floor(i/4)*7,1,paper);
    s += path('M130 39 H199 V121 H121 V49Z','#FBF9EE','stroke="#9B947E" stroke-width="1"');
    s += path('M121 49 H132 V39Z','#C4BBA6');
    for(let y=64;y<102;y+=10) s+=line(138,y,185,y,'#8B8B78',2);
    s += circle(188,112,11,'#924A40')+line(188,101,188,123,paper,2)+line(177,112,199,112,paper,2);
    return s;
  };

  window.drawScene = story => `<svg class="scene" viewBox="0 0 320 140" preserveAspectRatio="none" role="img" aria-label="${story.place}: original illustration of ${story.art}" xmlns="http://www.w3.org/2000/svg">${scenes[story.art]()}</svg>`;
})();
