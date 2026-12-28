await settle();
const D=MachineGeometry.D,of=id=>A.piecesOf.get(id);
for(const p of A.docs.PARTS)ok(of(p.id).length===p.count,p.name+' · '+p.count+' pieces');
ok(of('cs').length+of('ef').length+of('tf').length===28,'28 superconducting coils');
ok(D.vv.spans.reduce((a,b)=>a+b)===360&&D.vv.spans.filter(x=>x===40).length===7,'ten sections close the vessel');
function enclosed([r,z],line){
  let inside=false;
  for(let i=0,j=line.length-1;i<line.length;j=i++){
    const [x,y]=line[i],[a,b]=line[j];
    if((y>z)!==(b>z)&&r<x+(a-x)*(z-y)/(b-y))inside=!inside;
  }
  return inside;
}
ok([...D.shape.line,...D.plasma.legs.flat()].every(p=>enclosed(p,D.inner)),'plasma and both exhaust legs fit inside vessel');
ok(D.vv.line.every(p=>enclosed(p,D.tfInside)),'vessel fits inside TF loop');
const P=D.port;
ok(P.length>P.flange+P.cover+P.seal+P.nut&&P.hole>P.bolt,'port bolt reach and hole clearance');
ok(of('ports').every(p=>p.children.filter(m=>m.isInstancedMesh&&m.count===16).length===2),'16 matched bolts and nuts per cover');
ok(of('divertor').every(p=>p.children.filter(m=>m.isInstancedMesh&&m.count===8).length===2),'two banks of recessed bolts per cassette');
const travel=(id,sub)=>of(id)[0].children.find(m=>m.userData.sub===sub).userData.ex.x;
const maxInward=2.5*travel('divertor','Inner bolts');
ok(2*maxInward<D.div.outer-D.div.inner,'inner and outer fastener sets stay ordered at maximum spread');
ok(P.end-P.flange-P.nut+2.5*travel('ports','Hex nuts')>623,'nuts stay clear of rear collar at maximum spread');
return out;
