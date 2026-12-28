// Centimetres, z up. S-numbers refer to data.js. Dimensions without a citation are
// drawing choices, including azimuth, clearances, plate outlines and all fastening details.
(function(root) {
  const D={
    cut:[160,280],
    // S1, Table 1-1, full current. The lower branches are a sketch, not a reconstruction.
    plasma:{R:296,a:118,Z0:10,kU:1.87,kL:1.87,dU:.5,dL:.5,z0:.68,zx:1,
      legs:[[[237,-210.66],[207,-262]],[[237,-210.66],[277,-262]]],w:3},
    // S2 diameter, section, plate and angular spans. The midplane is locally cylindrical.
    vv:{skin:1.8,gap:9,spans:[40,40,40,40,40,40,40,30,20,30],
      line:[[150,-175],[157,-244],[193,-302],[256,-325],[326,-302],[409,-240],[466,-164],[494,-90],[500,0],
            [494,90],[465,158],[403,241],[318,304],[247,325],[188,302],[156,244],[150,180],[150,90],[150,0],[150,-90]]},
    // S1, S5 and S6. The winding centre follows an offset D, ±17 cm to the case edges.
    tf:{n:18,depth:17,half:16.5,line:[[122,-175],[124,-245],[143,-309],[189,-350],[252,-358],[341,-333],[437,-267],[509,-167],[538,-33],[535,68],[494,193],[419,281],[331,337],[250,358],[184,346],[136,298],[122,226],[122,110],[122,0],[122,-110]]},
    // EF winding radii from S5, sections from S4, heights of centres illustrative.
    ef:[[581.9,166,33,33],[462.1,310,36,33],[191.9,399,54,43],[191.9,-415,54,61],[391.4,-359,30,39],[505.4,-266,36,39]],
    cs:{ri:35,ro:100,h:160,layers:[8,8,8,4,8,8,8]}, // S4
    fast:{r:400,z:145}, // S3 diameter
    port:{x:473,end:722,y:48,z:90,wall:5,flange:7,cover:6,seal:1.5,bolt:1.65,hole:1.85,length:19,nut:3.2},
    div:{n:36,inner:207,outer:277,bottom:-289,top:-231}, // S1 Fig. B-1 and 10° pitch
    base:{r:600,z:-785,h:290},body:{r:673.5,h:1095,t:3.4,rib:2},top:755 // S8 and S13 overall height
  };
  D.shape=MachinePlasma.dshape(D.plasma);
  function build(THREE,paint){
    const K=MachineSolids(THREE,paint,{cut:D.cut});
    const {piece,add,inst,box,seq,spin,shift,rect,arc,merge,hoop,parted,smooth,offset,shell,flange,duct,drum,zone}=K;
    const ring=(r,R,z,Z,b=0)=>arc(rect(r,R,z,Z,b));
    const bay=(id,q,dx,dz=0,more={})=>piece(id,'Bay at '+q+'°',q,{dx,dz,out:55,front:zone(q),...more});
    const rad=Math.PI/180;
    K.plasma(D.shape);

    // Every aperture uses the same bay centre. Include the two edges in the angular mesh
    // even where a construction seam cuts through an opening.
    const apertures=(start,end,half,s)=>{
      const holes=seq(18,i=>({t:[20*i+10-half,20*i+10+half],s})).filter(h=>h.t[0]<end&&h.t[1]>start);
      const angles=[...new Set([start,end,...seq(end-start,i=>i+start).filter(v=>v%2===0),
        ...holes.flatMap(h=>h.t).filter(v=>v>start&&v<end)])].sort((a,b)=>a-b);
      return {angles,holes};
    };
    const V=D.vv, outer=smooth(V.line,128,true), at=t=>offset(outer,-t,true);
    const near=(z)=>outer.reduce((j,[r,h],i)=>Math.hypot(r-494,h-z)<Math.hypot(outer[j][0]-494,outer[j][1]-z)?i:j,0);
    const edge=[near(-90)-1,near(90)+2];
    const skin=(t,thick,start,end,half)=>{
      const {angles,holes}=apertures(start,end,half,edge);
      return shell(at(t+thick),at(t),angles,holes).rotateZ(-(start+end)*rad/2);
    };
    D.inner=at(2*V.skin+V.gap);
    let start=0;
    for(const span of V.spans){
      const q=start+span/2;
      const pc=piece('vessel',(span===20?'Closure':'Sector')+' · '+span+'° at '+q+'°',q,{dx:218,out:55,front:zone(q),best:span===20});
      add(pc,skin(0,V.skin,start,start+span,6.4),'steel','Outer skin');
      add(pc,skin(V.skin+V.gap,V.skin,start,start+span,6.4),'steel2','Inner skin');
      start+=span;
    }
    const shield=skin(-6,2,0,20,6.2);
    // Tile strips stop at the two divertor lips. Skip the cells facing an open port.
    const strip=[];
    for(let i=near(-90)-9;i<=near(90)+75;i+=3){
      const j=(i+128)%128;
      const pair=[at(18),at(13)].map(l=>seq(4,n=>l[(j+n)%128]));
      if(pair[0].some(([r,z])=>z<-225))continue;
      for(let k=0;k<6;k++){
        if(j<edge[1]&&j+3>edge[0]&&k>0&&k<5)continue;
        strip.push(K.plate(...pair,-10+20*k/6+.08,20/6-.16,2));
      }
    }
    const tiles=merge(strip);
    for(let i=0;i<18;i++){
      const q=10+20*i;
      add(bay('shield',q,370,60),shield,'shield','Shield panel');
      add(bay('wall',q,90),tiles,'graphite','Armour panels');
    }
    for(const sign of [-1,1]){
      const {r,z}=D.fast,h=sign*z;
      const pc=piece('fast',sign>0?'Upper ring':'Lower ring',0,{dz:sign*182,lift:40});
      parted(pc,rect(r-5,r+5,h-7,h+7,2),'copper','Control winding');
    }

    // Case cut through one side only in the opening. The pack remains captive.
    const T=D.tf,L=smooth(T.line,108,true);
    D.tfInside=offset(L,-T.depth,true);
    const band=(d0,d1,y0,y1)=>hoop(L,d0,d1,()=>y0,()=>y1);
    const rim=merge([band(-17,-11,-16.5,16.5),band(11,17,-16.5,16.5)]);
    const sideA=band(-11,11,-16.5,-12),sideB=band(-11,11,12,16.5);
    const pack=merge(seq(6,i=>band(-10.9,10.9,-12+4*i+.08,-8+4*i-.08)));
    for(let i=0;i<T.n;i++){
      const q=i*20,pc=piece('tf','D coil at '+q+'°',q,{dx:550,out:74,front:zone(q),best:q===160});
      add(pc,rim,'steel2','Coil case');
      add(pc,sideA,'case', 'Coil case',q===280?{mode:'front'}:{});
      add(pc,sideB,'case', 'Coil case',q===160?{mode:'front'}:{});
      add(pc,pack,'copper','Winding pack');
      const foot=piece('supports','Foot at '+q+'°',q,{dx:550,dz:-220,out:65,front:zone(q)});
      add(foot,merge([box(265,338,-24,24,-495,-487),box(275,321,-19,19,-375,-372),
        ...[-13,-5,3,11].map(y=>box(279,318,y,y+3,-487,-375))]),'iron','Support foot');
    }
    D.ef.forEach(([r,z,w,h],i)=>{
      const pc=piece('ef','EF'+(i+1)+(i<3?' · upper':' · lower'),0,{dz:[270,390,540,-540,-393,-260][i],lift:45});
      const [x,y,l,t]=[r-w/2,r+w/2,z-h/2,z+h/2];
      parted(pc,rect(x,y,l,t,3),'ef','Equilibrium winding');
      const collar=merge([arc(rect(x-3,y+3,l-3,l),-2,4),arc(rect(x-3,y+3,t,t+3),-2,4),
        arc(rect(x-3,x,l,t),-2,4),arc(rect(y,y+3,l,t),-2,4)]);
      K.partedAt(pc,collar,'steel2',seq(18,n=>n*20),'Mounting bands');
    });
    const C=D.cs;
    for(let i=0;i<4;i++){
      const z=(1.5-i)*164,pc=piece('cs','CS'+(i+1)+' · '+['top','upper middle','lower middle','bottom'][i],0,{dz:(1.5-i)*84,lift:40});
      let low=z-C.h/2;
      const blocks=[];
      C.layers.forEach(n=>{
        const hi=low+C.h*n/52,g=ring(C.ri,C.ro,low+.4,hi-.4,1.3);
        if(n===4)add(pc,g,'bronze','Quad-pancake');else blocks.push(g);
        low=hi;
      });
      add(pc,merge(blocks),'copper','Octa-pancakes');
    }

    // Bolted port sample. Holes clear the shanks. A nut is a bored hex extrusion,
    // with its rear face still inside the thread length when assembled.
    const P=D.port,x=P.end,face=x+P.seal+P.cover;
    const holes=[-1,1].flatMap(s=>[...[-98,-49,0,49,98].map(z=>[s*59,z,P.hole]),...[-30,0,30].map(y=>[y,s*101,P.hole])]);
    const positions=at=>holes.map(([y,z])=>shift(at,y,z));
    const stem=drum(P.bolt,P.length,16).rotateZ(-Math.PI/2).translate(-P.length/2,0,0);
    const bolt=merge([stem,drum(3.35,2.7,6).rotateZ(-Math.PI/2).translate(1.35,0,0)]);
    const hex=new THREE.Shape(seq(6,i=>new THREE.Vector2(3.45*Math.cos(i*Math.PI/3),3.45*Math.sin(i*Math.PI/3))));
    const bore=new THREE.Path();bore.absarc(0,0,1.72,0,2*Math.PI,true);hex.holes.push(bore);
    const nut=new THREE.ExtrudeGeometry(hex,{depth:P.nut,bevelEnabled:false,curveSegments:7}).rotateY(Math.PI/2);
    const ductwork=merge([duct([[P.x,P.y,P.z],[x-P.flange,P.y,P.z]],P.wall),
      flange(x-P.flange,P.flange,65,107,[P.y,P.z],holes),
      ...[534,620].map(r=>flange(r,3,56,98,[P.y+5,P.z+5]))]);
    const seal=flange(x,P.seal,54,96,[P.y,P.z]),cover=flange(x+P.seal,P.cover,65,107,null,holes);
    for(let n=0;n<18;n++){
      const q=10+20*n,pc=bay('ports',q,810,0,{best:q===190,front:q>=150&&q<=290});
      add(pc,ductwork,'steel','Port duct');
      add(pc,seal,'teal','Seal',{ex:[48,0,0]});
      add(pc,cover,'steel2','Blanking plate',{ex:[99,0,0]});
      inst(pc,bolt,'bolt',positions(face),'Through bolts',{ex:[169,0,0]});
      inst(pc,nut,'bronze',positions(x-P.flange-P.nut),'Hex nuts',{ex:[-22,0,0]});
    }

    // S1 Appendix B. Bolts point away from the dome into the backing blocks.
    const B=D.div,carriage=arc([[191,-281.4],[219,-297],[269,-305],[295,-289],[295,-281],[191,-281]],-4.9,9.8);
    const dome=merge([arc([[226,-281],[258,-281],[258,-269],[249,-258],[235,-258],[226,-269]],-4.65,9.3),
      ...seq(5,i=>arc([[224,-270],[234,-254],[250,-254],[260,-270],[258,-270],[249,-258],[235,-258],[226,-270]],-4.75+1.9*i,1.8))]);
    const targets=[1,-1].map(s=>{
      const r=s>0?B.inner:B.outer,side=s>0?'Inner':'Outer',w=r*.077;
      const bolts=[],tiles=[],sinks=[];
      for(let j=0;j<4;j++){
        const z=-274.75+12.5*j,holes=[[-w*.57,0,.92],[w*.57,0,.92]];
        const layer=(start,thick,h,cuts)=>flange(r+s*start-(s>0?0:thick),thick,w,h,null,cuts).translate(0,0,z);
        sinks.push(layer(-16,10,6.25,holes));
        tiles.push(layer(-6,4,6.11,holes),layer(-2,2,6.11,holes.map(([y])=>[y,0,1.83])));
        holes.forEach(([y])=>bolts.push(shift(r-2*s,y,z)));
      }
      const pin=merge([drum(.8,6.3,12).rotateZ(Math.PI/2).translate(-s*3.15,0,0),
        drum(1.54,1.75,6).rotateZ(Math.PI/2).translate(.875*s,0,0)]);
      return {s,side,bolts,tiles:merge(tiles),sinks:merge(sinks),pin};
    });
    const blocks=merge(targets.map(t=>t.sinks));
    for(let i=0;i<B.n;i++){
      const q=5+i*10,pc=bay('divertor',q,70,-370,{best:q===185,lift:35});
      add(pc,carriage,'steel2','Cassette frame');
      add(pc,dome,'graphite','Dome',{ex:[0,0,69]});
      add(pc,blocks,'copper','Heat sinks');
      for(const t of targets){
        add(pc,t.tiles,'graphite',t.side+' tiles',{ex:[t.s*7,0,0]});
        inst(pc,t.pin,'bolt',t.bolts,t.side+' bolts',{ex:[t.s*13.9,0,0]});
      }
    }

    // S8 base and cylindrical section. The large cut extends farther on the
    // cryostat than on the vacuum vessel to expose a complete magnet on each side.
    const A=D.base,H=D.body,low=A.z+A.h,high=low+H.h;
    const base=piece('base','Annular foundation',0,{dz:-475,lift:40});
    for(const section of [rect(105,A.r,A.z,A.z+18,3),rect(116,A.r,low-24,low,3),rect(552,565,A.z+18,low-24)]){
      parted(base,section,'steel2','Double ring');
    }
    parted(base,rect(105,116,A.z+18,low),'steel','Inner cylinder');
    const web=flange(-5,10,218,124,null,[[-115,0,59],[36,0,57],[156,0,37]]).rotateZ(-Math.PI/2).translate(334,0,A.z+142);
    K.partedAt(base,web,'steel',seq(36,i=>i*10),'Double ring');
    const profile=[[596,low],[596,-421],[640,-359],[667,-284],[667,-98],[667,98],[667,290],[631,393],[555,457],[555,high]];
    // Each shoulder is an open profile. Leave the space between the three
    // window posts clear rather than revolving a closed return wall across it.
    const shoulder=line=>arc([...line,...line.map(([r,z])=>[r-H.t,z]).reverse()],-30,60,30);
    const body=merge([shoulder(profile.slice(0,5)),shoulder(profile.slice(5)),
      ...[[-30,5.25],[-15.25,10.5],[4.75,10.5],[24.75,5.25]].map(([start,width])=>
        arc(rect(667-H.t,667,-98,98),start,width,Math.round(width/2)))]);
    const ribs=merge([...[[-468,596],[-421,596],[-284,667],[-205,667],[-111,667],[111,667],[215,667],[290,667],[457,555],[561,555],[596,555]].map(([z,r])=>arc(rect(r,H.r-667+r,z-H.rib/2,z+H.rib/2),-30,60)),
      ...seq(3,i=>box(667,H.r,-1,1,-284,290).rotateZ((-30+i*20)*rad)),
      ...seq(6,i=>box(555,561,-1,1,457,high).rotateZ((-30+i*10)*rad))]);
    for(let i=0;i<6;i++){
      const q=30+60*i,pc=bay('body',q,1130,40,{front:q>120&&q<300});
      add(pc,body,'body','Insulating shell');add(pc,ribs,'steel2','Stiffeners');
    }
    const lid=piece('lid','Upper cap',0,{dz:640,lift:70,front:true});
    add(lid,merge([arc([[0,D.top-10],[196,D.top-10],[360,696],[543,high],[565,high],[565,high+11],[365,709],[200,D.top],[0,D.top]]),
      ring(364,372,705,716),ring(546,570,high,high+8),
      ...seq(18,i=>merge([K.bar([202,0,754],[366,0,711],5,8),K.bar([366,0,711],[558,0,613],5,9)]).rotateZ(i*20*rad))]),'body','Top closure');
    return K.done();
  }
  root.MachineGeometry={build,D};
})(globalThis);
