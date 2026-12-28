(function(root){
  function drawing(D){
    const paths=D.ef.map(([r,z])=>'<ellipse rx="'+r/4.5+'" ry="'+r/23+'" cy="'+(-z/4.5)+'"/>').join('');
    const line=D.tf.line.map(([r,z])=>[r/4.5,-z/4.5].join(',')).join(' ');
    return '<g class="bands">'+paths+'</g><g class="stack"><polygon points="'+line+'"/><polygon transform="scale(-1 1)" points="'+line+'"/><path d="M-15 -76V76 M15 -76V76"/></g>';
  }
  root.MACHINE={
    scale:{unit:'m',cmPerUnit:1,line:3.3,floorZ:-790,floorR:802,dist:6400,zMax:150},
    home:{az:-112,el:21},start:{cut:true},
    tones:{plasma:'#9367e5',body:'#a0b0c2',case:'#ce7544',ef:'#438e94',shield:'#96bdc3'},
    matte:['graphite','body','case'],fine:['bolt'],ghost:{},
    legend:[['steel','Steel'],['case','TF cases'],['ef','Equilibrium coils'],['graphite','Carbon armour'],['plasma','Plasma']],
    draft:'JT-60SA · NAKA · 2026',say:'Inspect central solenoid',drawing,
    plasma:(THREE,D)=>D.shape.glow({edge:[.46,.21,1],core:[.88,.63,1],pull:.8,gain:1.24})(THREE)
  };
})(globalThis);
