// JT-60SA • source ledger. S1–S13 in declaration order. Angles locate model pieces only.
(function(root) {
  const K=MachineData(), {part,sheet}=K, a='assumed', u='awaiting', d='derived';
  const F='https://fusionforenergy.europa.eu/news/', N='https://www.jt60sa.org/wp/wp-content/uploads/';
  const SOURCES=K.sources([
    ['Research plan','JT-60SA Research Plan, version 4.0','JT-60SA Research Unit',N+'2021/02/JT-60SA_Res_Plan-5.pdf','2018','Table 1-1, scenario 2 and Fig. 1-3 for the plasma. Sections on cryogenics and magnets on pp. 131–132. Appendices A and B cover heating and the lower divertor.'],
    ['Assembly log','JT-60SA construction','QST','https://www.qst.go.jp/site/jt60-english/6599.html','2014–2016','May 2014 gives the vessel section, steel and ten installation sectors. January 2015 describes the welding and insertion gap. February 2016 covers shielding.'],
    ['2026 upgrade','Europe and Japan restart JT-60SA','Fusion for Energy',F+'europe-and-japan-restart-jt-60sa','13 March 2026','Naka site, first operations, carbon armour, two fast control rings and additional equipment for integrated commissioning.'],
    ['PF dimensions','Energization Result of JT-60SA Poloidal Field Coil','H. Murakami et al., TEION KOGAKU 59(5), 304','https://www.jstage.jst.go.jp/article/jcsj/59/5/59_304/_pdf/-char/ja','2024','Fig. 1 and Table 1 show coil diameters, winding sections and turns. Fig. 3 shows the seven winding blocks in each solenoid module.'],
    ['Magnet design','Design and construction of JT-60SA superconducting magnet system','K. Yoshida et al.','https://www.jspf.or.jp/JPFRS/PDF/Vol9/jpfrs2010_09-214.pdf','2010','Tables 5–6 and accompanying text give EF radii and supports, TF cable, pancakes and current. Later dimensions take precedence.'],
    ['TF delivery','The last JT-60SA Toroidal Field coils have arrived in Japan','Fusion for Energy',F+'the-last-jt-60sa-toroidal-field-coils-have-arrived-in-japan/','20 February 2018','Shipment account gives individual coil dimensions separately from the transport frame.'],
    ['TF assembly','JT-60SA assembly of the Toroidal Field coils has started','Fusion for Energy',F+'jt-60sa-assembly-of-the-toroidal-field-coils-has-started/','24 January 2017','An earlier assembly account gives larger rounded coil dimensions.'],
    ['Cryostat','JT-60SA Newsletter 100','JT-60SA Project',N+'2021/01/JT-60SA_Newsletter_No.100.pdf','2018','Spanish contribution covers the base, shell, ribs and flange joints. Assembly account records the closure lift.'],
    ['Vessel design','JT-60SA Newsletter 7','JT-60SA Project',N+'2020/12/JT-60SA_Newsletter_No.7.pdf','2010','Opening vessel and magnet articles describe cooling water, access functions and gravity supports. Early fabrication counts differ from the later installation log.'],
    ['Visible light','JT-60SA integrated commissioning results, slide 13','QST','https://www.qst.go.jp/uploaded/attachment/46290.pdf','2025','Camera view P15, E100998, 27 November 2023 and experimental current. The colour in this model is illustrative.'],
    ['Plasma edge','Utilizing a visible camera in the first operation phase(s) of a fusion device, Fig. 2a','T. Szepesi et al., IAEA FEC','https://conferences.iaea.org/event/392/papers/35895/files/13448-Szepesi_FEC2025_Manuscript_v3.pdf','2025','Discussion of visible edge emission around a transparent core in the first JT-60SA plasma.'],
    ['Lawson data','Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria','S. E. Wurzel and S. C. Hsu','https://arxiv.org/pdf/2505.03834','2025','Table I, pp. 6–7, supplies the comparison discharges.'],
    ['Machine envelope','JT-60SA fact sheet','Fusion for Energy','https://fusionforenergy.europa.eu/wp-content/uploads/2026/09/JT60SA_fact_sheet_light.pdf','2026','Page 2 gives the overall envelope, hydrogen isotopes, magnet count and rounded performance goals.']
  ],'2026-12-28');

  const IDENTITY={name:'JT-60SA',model:'2026',kind:'Superconducting tokamak',place:'Naka, Japan',
    intro:'The EU and Japan built JT-60SA to study long pulses. This view pairs the March 2026 carbon wall upgrade with a planned full-current plasma. In the cutaway, trace the two paths from the plasma edge to the lower divertor.',
    tags:['S3','S1'], drawing:'-146 -113 292 226',
    line:'JT-60SA at Naka, March 2026 hardware reference with research scenario 2.',
    schematic:'Port locations, supports, hardware details, separation steps and the plasma outline are illustrative.'};
  const VESSEL_VIEW={label:'Cryostat',parts:['body','lid']};
  const GROUPS=[{id:'core',name:'Plasma and wall'},{id:'field',name:'Superconducting magnets'},{id:'boundary',name:'Vacuum and shielding'},{id:'outside',name:'Cryostat and supports'}];

  part('plasma','Plasma','core',1,'#9867ea','Magnetic fields confine hot gas in a ring. At the bottom, two branches of the edge lead heat and particles to separate targets.',[
    ['Major radius','2.96 m','S1'],['Minor radius','1.18 m','S1'],['Design current','5.5 MA','S1'],['Toroidal field','2.25 T','S1'],['Design volume','131 m³','S1'],['Elongation at X-point','1.87','S1'],['Triangularity at X-point','0.50','S1'],['Working gas family','Hydrogen isotopes','S13'],['Commissioning current','About 1.2 MA in 2023','S10'],['Glow','Illustrative violet edge and pale core',a]],
    'The headline values describe research scenario 2. QST’s camera saw an earlier discharge. The drawing does not reproduce a measured magnetic surface.');
  K.PARTS[0].sources=['S1','S10','S11','S12','S13'];
  sheet('plasma','Plasma boundary',[['Scenario','Full current, inductive, No. 2','S1'],['Edge light','Cooler emitting layer around a transparent core','S11'],['Colour cue','P15 camera, pulse E100998','S10'],['X-point in drawing','R 2.37 m, Z −2.11 m',a]],'The lower glow marks the two exhaust paths. Brightness does not measure temperature.');

  part('wall','First wall','core',18,'#596576','Carbon armour protects the steel vessel. Look between the dark panels for the row of openings at the midplane.',[
    ['Upgrade','Carbon-based armour','S3'],['Panel groups drawn','18',a],['Tile grade and fixings',null,u]],'The panel seams show curvature. Their pitch is illustrative.');
  sheet('wall','Armour panels',[['Surface','Carbon based','S3'],['Panel grid','Simplified around the ports',a]],'These panels follow the inside of the double wall.');

  part('divertor','Lower divertor','core',36,'#a07452','The two rows of targets intercept the plasma exhaust. A raised dome separates the strike regions. Inspect a cassette to follow the heat path from tile to metal.',[
    ['Cassette span','10°','S1'],['Cassettes drawn','36 = 360° ÷ 10°',d],['Installed armour family','Carbon based','S3'],['Target design','Bolted carbon composite on cooled copper alloy','S1'],['As-built tile pattern',null,u]],
    'The exploded detail follows the bolted design in Appendix B. It illustrates the interface without assigning a maintenance sequence.');
  sheet('divertor','Cassette frame',[['Span','10°','S1'],['Material grade',null,u]],'Supports both target banks and the dome.');
  sheet('divertor','Dome',[['Location','Between inner and outer targets','S1'],['Attachment',null,u]],'The two strike regions sit on opposite sides.');
  for(const side of ['Inner','Outer']){
    sheet('divertor',side+' tiles',[['Design material','Carbon fibre composite','S1'],['Rows drawn','4',a]],'The plasma-facing surface stands in front of the cooled backing.');
    sheet('divertor',side+' bolts',[['Joint','Bolted tile design','S1'],['Pattern drawn','Two per tile, recessed heads',a],['Thread and torque',null,u]],'Shown engaged in the backing. Hardware dimensions are illustrative.');
  }
  sheet('divertor','Heat sinks',[['Design','Water-cooled copper alloy','S1'],['Channel layout',null,u]],'The channels inside the backing blocks are omitted.');

  part('fast','Fast position coils','core',2,'#d78940','This pair acts close to the plasma to correct its vertical position quickly.',[['Rings','2','S3'],['Diameter','8 m','S3'],['Vertical offsets drawn','±1.45 m',a]],'The two rings were wound inside the chamber. Their exact centre lines are schematic.');
  sheet('fast','Control winding',[['Location','Inside the vessel','S3'],['Conductor section',null,u]],'Compare their position with the larger equilibrium field coils outside.');

  part('tf','Toroidal field coils','field',18,'#c67342','Each D-shaped coil surrounds the vessel cross-section. Together they create a magnetic field along the long way around the plasma.',[
    ['Coils','18','S1'],['Conductor','Niobium–titanium','S1'],['Envelope used','7.5 × 4.5 m','S6'],['Earlier rounded figure','8 × 5 m','S7'],['Design current per coil','25.7 kA','S5'],['Winding build','6 double pancakes','S5'],['Cooling supply','4.4 K','S1']],
    'The shipping account gives the smaller dimensions. The cutaway exposes the windings in the two cases at its edges. Model angles are independent of factory serial numbers.');
  sheet('tf','Coil case',[['Function','Supports the EF coils through flexible plates','S5'],['Section profile',null,u]],'The side section reveals the pack inside the case.');
  sheet('tf','Winding pack',[['Cable','NbTi cable in conduit','S1'],['Double pancakes','6','S5']], 'Six bands stand for the paired windings. Insulation and individual strands are omitted.');

  part('cs','Central solenoid','field',4,'#ce7639','A changing magnetic flux through the centre of the torus induces current in the plasma. Four independently stacked modules share this column.',[
    ['Modules','4','S1'],['Conductor','Niobium–tin','S1'],['Module diameter','2.0 m','S4'],['Module height','1.6 m','S4'],['Turns per module','549','S4']],'Each module has three eight-layer blocks above and below a four-layer block. End hardware is schematic.','spec');
  sheet('cs','Octa-pancakes',[['Blocks per module','6','S4'],['Layers per block','8','S4']], 'These make up the upper and lower halves of a module.');
  sheet('cs','Quad-pancake',[['Layers','4','S4']], 'A shorter block at the centre of each module.');

  part('ef','Equilibrium field coils','field',6,'#40878b','Six horizontal rings shape and position the plasma. EF1 is the widest. Compare EF3 and EF4 for two coils of equal diameter with different winding heights.',[
    ['Coils','6','S1'],['Conductor','Niobium–titanium','S1'],['Diameter range','4.4–12.0 m','S4'],['Vertical centres','Estimated for clearance',a]],'The 2024 coil table gives EF5 as 8.1 m. QST’s delivery log lists 8.2 m. The drawing uses the later winding dimensions and published design radii.');
  const ef=[[12,33,33,142],[9.6,33,36,154],[4.4,43,54,247],[4.4,61,54,353],[8.1,39,30,152],[10.5,39,36,180]];
  K.PARTS.at(-1).pieces=Object.fromEntries(ef.map(([dia,h,w,n],i)=>['EF'+(i+1)+(i<3?' · upper':' · lower'),[['Diameter',dia.toFixed(1)+' m','S4'],['Height × width',h+' × '+w+' cm','S4'],['Turns',String(n),'S4'],...(i===4?[['Delivery figure','8.2 m','S2']]:[])]]));
  sheet('ef','Equilibrium winding',[['Winding radii, EF1 to EF6','5.819, 4.621, 1.919, 1.919, 3.914, 5.054 m','S5'],['Insulation','Common ground wrap','S5']], 'See the component record for turns and size by coil.');
  sheet('ef','Mounting bands',[['Attachment','Flexible plates at TF cases','S5'],['Band geometry','Simplified collar',a]],'The drawing omits the detailed flexures.');

  part('vessel','Vacuum vessel','boundary',10,'#a9b9c9','Two steel walls enclose a water space around the plasma chamber. The last narrow sector closed the gap used to insert the magnets.',[
    ['Assembly sectors','7 × 40°, 2 × 30°, 1 × 20°','S2'],['Outer diameter','10 m','S2'],['D section','3.5 m wide × 6.5 m high','S2'],['Plate thickness','18 mm','S2'],['Material','316L stainless steel','S2'],['Drawing order','Illustrative azimuths',a]],
    'The construction log counts ten welded installation sections. The earlier procurement account refers to eighteen fabrication sectors. Explode shows the installation boundaries.','spec');
  for(const name of ['Inner skin','Outer skin'])sheet('vessel',name,[['Plate','316L stainless steel, 18 mm','S2'],['Between skins','Cooling water','S9'],['Gap drawn','9 cm',a]],'The edges indicate welded construction. Neither skin detaches.');
  part('shield','Thermal shield','boundary',18,'#92b9be','A cold barrier intercepts heat radiated from the warm vessel toward the superconducting magnets.',[['Supply temperature','80 K','S1'],['Panels drawn','18',a],['Support detail',null,u]],'The segmentation follows the coil pitch for clarity.');
  sheet('shield','Shield panel',[['Role','Reduce radiative heat transfer','S2'],['Thickness drawn','2 cm',a]],'This layer sits between the outer vessel skin and each magnet.');
  part('ports','Equatorial ports','boundary',18,'#8e9ba8','Ducts reach through the magnet array for heating, diagnostics and pumping. Each sample has an illustrative blanking cover.',[
    ['Openings drawn','18 representative bays',a],['Access roles','Heating, diagnostics and exhaust','S9'],['Bore drawn','0.96 × 1.80 m',a],['Actual port allocation',null,u]],'One regular opening per bay shows the route through both shells. Actual sizes and port contents vary. The illustrated joint is a teaching example.');
  sheet('ports','Port duct',[['Bore in drawing','96 × 180 cm',a],['Flange thickness drawn','7 cm',a]],'The hollow extension and drilled rim stay together.');
  sheet('ports','Seal',[['Profile drawn','Flat rectangular ring',a],['Material and reuse',null,u]],'A sample seal sits inside the bolt pattern.');
  sheet('ports','Blanking plate',[['Drawing thickness','6 cm',a],['Actual closure design',null,u]],'The through holes align with the fixed flange.');
  sheet('ports','Through bolts',[['Pattern drawn','16 through bolts',a],['Drawn shank length','19 cm',a],['Thread, grade and torque',null,u]],'Each shank passes through both faces and its nut.');
  sheet('ports','Hex nuts',[['Pattern drawn','16 bored nuts',a],['Actual locking method',null,u]],'In this example the nuts sit on the back of the duct rim.');

  part('body','Cryostat body','outside',6,'#a0afc3','A second vacuum surrounds the cold magnets. Stiffened cylindrical sections and tapered shoulders carry the access openings.',[
    ['Maximum body diameter','13.47 m','S8'],['Body height','10.95 m','S8'],['Wall','34 mm, type 304 steel','S8'],['Ribs','20 mm thick','S8'],['Display sections','6',a]],'Body dimensions exclude the base and lid. Only the rear sections remain in the cutaway.');
  sheet('body','Insulating shell',[['Shell','Type 304 stainless steel','S8'],['Sector joints','Bolted flanges with seal welds','S8']], 'Real joints remain sealed. The radial split is a display aid.');
  sheet('body','Stiffeners',[['Rib thickness','20 mm','S8'],['Spacing','Schematic',a]],'Radial webs and horizontal hoops stiffen the shell.');
  part('lid','Cryostat lid','outside',1,'#b3c1cd','The top closure completes the vacuum enclosure above the magnets.',[['Overall machine height','15.4 m','S13'],['Lid contour','Stepped profile for illustration',a],['Lid fastening',null,u]],'Cutaway removes the lid to reveal the upper rings.');
  sheet('lid','Top closure',[['Scope','Top of the cryostat','S8'],['Penetrations',null,u]],'The crown and ribs show the outline only.');
  part('base','Cryostat base','outside',1,'#8494a8','A heavy annular structure supports the machine and surrounds the lower part of the central column.',[
    ['Outer diameter','12 m','S8'],['Height','2.9 m','S8'],['Mass','253 t','S8'],['Fabricated pieces','7','S8']],'The two rings and the inner cylinder are shown together. Web positions are schematic.','spec');
  sheet('base','Double ring',[['Construction','Three sectors per ring assembly','S8'],['Stiffener pattern','Illustrative',a]],'The lower structure carries the ring above it.');
  sheet('base','Inner cylinder',[['Construction','Single shell assembly','S8']], 'The cylinder bounds the central opening.');
  part('supports','Coil gravity supports','outside',18,'#64798b','One foot beneath each toroidal field magnet carries its weight down to the base.',[['Design count','18','S9'],['Foot geometry','Simplified plate and web',a],['Anchor pattern',null,u]],'The separation view follows the position of each magnet.');
  sheet('supports','Support foot',[['Association','One per TF coil','S9'],['Load rating',null,u]],'The bearing and attachment hardware are omitted.');

  const JOINS=K.joins([
    ['plasma','divertor','The two exhaust branches end at the inner and outer targets.',a],
    ['plasma','wall','Carbon armour faces the plasma.','S3'],['plasma','tf','The toroidal field threads the plasma ring.','S1'],
    ['plasma','cs','Changing flux links the column to the plasma without contact.',a],
    ['fast','plasma','The in-vessel windings act on plasma position.','S3'],
    ['fast','wall','The drawing places the two rings inside the outer armour.',a],
    ['tf','ef','Flexible plates carry the equilibrium coils on the toroidal coil cases.','S5'],
    ['tf','shield','The shield intercepts radiation before it reaches the cold coils.','S2'],
    ['vessel','shield','The shield follows the warm side of the magnet opening.','S2'],
    ['wall','vessel','The panel rows follow the inner skin with openings for access.',a],
    ['divertor','vessel','The cassette sits in the lower pocket of the vessel.','S1'],
    ['ports','vessel','Ports give access to the plasma chamber.','S9'],
    ['ports','body','Each sample duct passes through the insulating shell.',a],
    ['body','lid','The top closure caps the cylindrical body.','S8'],
    ['body','base','The lower shoulder meets the base ring.',a],
    ['supports','base','The feet bear on the upper base ring in the drawing.',a],
    ['supports','tf','Gravity supports sit beneath the toroidal coils.','S9']
  ]);
  const ORDER={
    ports:{tag:a,steps:[
      {subs:['Hex nuts'],say:'Move the nuts behind the flange'},
      {subs:['Through bolts'],say:'Draw the bolts out along their axes'},
      {subs:['Blanking plate'],say:'Separate the blanking plate'},
      {subs:['Seal'],say:'Draw the seal away from the rim'}]},
    divertor:{tag:a,steps:[
      {subs:['Dome'],say:'Raise the dome between the targets'},
      {subs:['Inner bolts','Outer bolts'],say:'Withdraw both sets of tile bolts'},
      {subs:['Inner tiles','Outer tiles'],say:'Separate the armour from the heat sinks'}]}
  };
  const EXAMPLE={part:'divertor',button:'Take a divertor cassette apart'};
  const HEADLINE=K.headline([['plasma','Major radius'],['plasma','Design current'],['plasma','Toroidal field'],['tf','Coils','TF coils']]);
  const RUN_LEAD='Follow the fields and heat through a planned pulse. This is a study guide, not an operating sequence.';
  const RUN=[
    ['Cool the magnets','The thermal shield intercepts heat before it reaches the colder windings.','shield','S1'],
    ['Follow the torus','Look through a D-shaped magnet. The plasma ring runs through this opening in every coil.','tf','S1'],
    ['Induce current','Changing the central solenoid field drives current around the ring.','cs','S1'],
    ['Shape the plasma','Compare the upper and lower equilibrium windings. Their fields set the cross-section.','ef','S5'],
    ['Correct the position','The two internal rings respond quickly to vertical motion.','fast','S3'],
    ['Trace the exhaust','The edge divides below the X-point. The two paths meet separate banks of carbon tiles.','plasma',a],
    ['Read a target','Separate the armour and compare the two copper alloy backing blocks.','divertor','S1']
  ].map(([title,text,id,tags])=>({title,text,tags:[tags],go:id==='divertor'?'example':'part',part:id}));
  const HISTORY=[['2014','Vessel installation began at Naka.',['S2']],['2018','The final TF coil and the vessel closure entered the remaining gap.',['S8']],['2023','The machine produced its first plasma.',['S3']],['2026','The commissioning upgrade included carbon armour and fast position coils.',['S3']]];
  const GLOSSARY=K.glossary(['Divertor','Toroidal','Poloidal','X-point','Strike point','Flange','D-T'],[
    ['Cryostat','A vacuum enclosure that limits heat flow to cold components.'],['Solenoid','A stack of windings on the vertical axis.'],
    ['Pancake','A flat spiral of conductor. Several layers make up a winding pack.'],['Armour','The protective surface exposed to plasma.'],
    ['TF','Toroidal field.'],['EF','Equilibrium field.'],['Cassette','A carrier for a set of divertor components.']]);
  const NOT_DRAWN=[['Beam lines and microwave launchers','The access paths stop at the model port covers.',a],['Cryopumps, services and sensors','The study concentrates on the chamber and magnet stack.',a],['Bellows, cryostat seals and other ports','No complete as-built port map is assumed.',a],['Detailed supports, piping and feeders','The drawing shows the principal envelopes.',a]];
  const LAWSON=K.lawson({source:'S12',refs:['JET 1991','TFTR','W7-X','EAST'],none:'JT-60SA has no measured triple product in the cited comparison. The planned plasma here is a design scenario. JT-60U is a different machine.',notes:[['Reference discharges come from Table I.',['S12']]]});
  const INSTALL={machine:IDENTITY.name,status:'Reference only',rev:'Study R1',date:'2026-12-28',config:'March 2026 · carbon wall',
    note:'Quantities describe the drawing. Port joints and separation steps are illustrative. No fastening or service procedure is implied.',
    gaps:{any:[['Interface','As-built drawings, tolerances and hardware'],['Handling','Approved procedure and acceptance limits']],ports:[['Seal','Type, material and replacement rule'],['Fasteners','Thread, grade, torque and pattern'],['Acceptance','Leak test and limit']],divertor:[['Armour','As-installed bolt pattern, preload and tile grade'],['Cooling','Channel routing and test limits']]}};
  const HELP=[['See the magnets','Use H to hide the cryostat body and lid. Select a coil to see its complete shape.'],['Compare the targets','Take a divertor cassette apart and step through the dome, bolts and tiles.'],['Find the closure','Inspect the vacuum vessel and browse to the 20° sector. Angles locate pieces only within this drawing.']];
  root.MACHINE_DOCS={IDENTITY,VESSEL_VIEW,GROUPS,PARTS:K.PARTS,SUBMAP:K.SUBMAP,SUBDOCS:K.SUBDOCS,SOURCES,JOINS,ORDER,EXAMPLE,HEADLINE,RUN_LEAD,RUN,HISTORY,RUN_NOTES:[],GLOSSARY,NOT_DRAWN,LAWSON,INSTALL,HELP};
})(globalThis);
