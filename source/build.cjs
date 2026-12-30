const palette=["e84c9b","ffe487","3c265c","94faff"]
const fs=require('fs'),path=require('path'),dir=path.resolve(__dirname,'..'),m=require('../theme.json')
const black='192036',ink='0b1124',white='fff7ed',gold='ffb532',red='ec4952',pink='fa8cb4',blue='4189fa',mint='48edcb',steel='96a6c5',purple='9756e4',green='36ab68',orange='ff822c',brown='663932',ice='a8f5ff'

function make(t,i,name,helper,clips){
let d={asset:{version:'2.0',generator:'Crewdeck Companions'},scene:0,scenes:[{nodes:[0]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[],animations:[]},chunks=[],len=0,cache={},mat={},shapes={}
function acc(a,n,idx=false){
let b=Buffer.from(idx?new Uint16Array(a).buffer:new Float32Array(a).buffer),v=d.bufferViews.push({buffer:0,byteOffset:len,byteLength:b.length})-1
chunks.push(b);len+=b.length;if(len%4){chunks.push(Buffer.alloc(4-len%4));len+=4-len%4}
let min=Array(n).fill(Infinity),max=min.map(()=>-Infinity)
a.forEach((x,j)=>{x=Math.fround(x);min[j%n]=Math.min(min[j%n],x);max[j%n]=Math.max(max[j%n],x)})
return d.accessors.push({bufferView:v,componentType:idx?5123:5126,count:a.length/n,type:['','SCALAR','','VEC3','VEC4'][n],min,max})-1}
function shape(k){
if(shapes[k])return shapes[k]
let p=[],no=[],ix=[],N=k===1?6:4
// Six oriented patches of a rounded cube or sphere
for(let f=0;f<6;f++){
let axis=f%3,s=f<3?1:-1,start=p.length/3
for(let a=0;a<=N;a++)for(let b=0;b<=N;b++){
let q=[];q[axis]=s;q[(axis+1)%3]=(2*b/N-1)*s;q[(axis+2)%3]=2*a/N-1
let core=q.map(x=>Math.max(k-1,Math.min(1-k,x))),v=q.map((x,h)=>x-core[h]),norm=v.map(x=>x/Math.hypot(...v))
p.push(...core.map((x,h)=>x+k*norm[h]));no.push(...norm)
let u=start+a*(N+1)+b;if(a<N&&b<N)ix.push(u,u+1,u+N+1,u+1,u+N+2,u+N+1)
}}
return shapes[k]={attributes:{POSITION:acc(p,3),NORMAL:acc(no,3)},indices:acc(ix,1,true)}}
function mesh(k,c,detail){let label=c==="accent"?(helper?"TypeColor":"StatusColor"):(detail?"NoOutline_":"Paint_")+c;c=c==="accent"?mint:c;
let key=k+label;if(cache[key]!=null)return cache[key]
if(mat[label]==null){let rgb=c.match(/../g).map(x=>(parseInt(x,16)/255)**2.2)
mat[label]=d.materials.push({name:label,pbrMetallicRoughness:{baseColorFactor:[...rgb,1],roughnessFactor:.64,metallicFactor:.04},emissiveFactor:[mint,ice].includes(c)?rgb.map(x=>x*.45):[0,0,0]})-1}
return cache[key]=d.meshes.push({primitives:[{...shape(k),material:mat[label]}]})-1}
let parent=null
function node(name,x,y,z,opt={}){let id=d.nodes.push({name,translation:[x,y,z],...opt})-1;if(parent!==null){let a=d.nodes[parent];(a.children||(a.children=[])).push(id)}return id}
const quat=(r,axis=2)=>[0,1,2,3].map(x=>x===3?Math.cos(r/2):x===axis?Math.sin(r/2):0)
function part(k,c,x,y,z,w,h=w,l=w,r=0){return node('Part '+d.nodes.length,x,y,z,{mesh:mesh(k,c,Math.min(w,h)<.094||c===ink||c===pink&&t===3),scale:[w,h,l],rotation:quat(r)})}
const ball=(...args)=>part(1,...args),box=(...args)=>part(.44,...args),both=fn=>[-1,1].forEach(fn)
const [c,a,shade,light]=palette
const suit=helper?shade:c,trim=helper?c:a
parent=node(name,0,1.13,0);let pivot=parent;parent=node("Torso",0,-1.13,0);let body=parent
box(shade,0,.62,0,.392,.33,.26)
both(s=>{box(shade,s*.215,.3,0,.174,.207,.197);box(trim,s*.213,.156,.055,.196,.14,.271);box(ink,s*.216,.061,.053,.205,.058,.278)})
box(suit,0,.878,0,.456,.32,.327)
box(ink,0,.554,0,.418,.067,.29)
box(trim,0,.554,.301,.116,.068,.045)
both(s=>box(trim,.24*s,1.01,.321,.25,.076,.051,.37*s))
box(ink,0,.864,.355,.161,.161,.039,.785);box('accent',0,.864,.403,.113,.113,.04,.785)
if(!helper&&[0,3,4].includes(t)){box(shade,0,.727,-.278,.574,.514,.099);both(s=>box(a,s*.506,.674,-.262,.058,.468,.106,.103*s))}
const arms=[]
both(s=>{parent=body;arms.push(node(s>0?'Right arm':'Left arm',s*.48,1,0));parent=arms.at(-1)
box(shade,.05*s,-.203,0,.161,.286,.167,s*.14);box(suit,0,-.033,0,.192,.159,.203)
box(trim,s*.083,-.347,0,.189,.085,.19);ball(suit,s*.092,-.513,.024,.216,.219,.228);ball(trim,s*.098,-.505,.219,.099,.086,.037)})
parent=body;const head=node('Head',0,1.18,0);parent=head
const gaze=(z,clr=light,y=.56,angle=.18)=>both(s=>{box(clr,s*.246,y,z,.145,.084,.046,s*angle)})
const face=(skin,hair)=>{ball(hair,0,.73,-.085,.748,.754,.631);ball(skin,0,.588,.055,.671,.632,.59)
both(s=>{ball(skin,s*.646,.541,.027,.123,.169,.129);ball(ink,s*.229,.539,.616,.082,.108,.06);ball(white,s*.225-.015,.578,.675,.019);ball(hair,s*.234,.706,.616,.131,.034,.047,.16*s);ball(ink,s*.045,.358,.619,.059,.019,.023,.22*s)})}
if(helper){
box(trim,0,.585,0,.71,.56,.532);box(ink,0,.525,.44,.639,.414,.18)
both(s=>box(a,s*.713,.556,0,.117,.223,.226))
gaze(.628,light,.545,[.24,0,-.24,0,.13][t])
if(t===0)both(s=>box(c,s*.451,1.17,0,.081,.25,.116,-s*.61))
if(t===1){box(shade,0,1.24,0,.046,.218,.055);ball(a,0,1.419,0,.136)}
if(t===2)both(s=>ball(a,s*.269,1.157,0,.336,.278,.256))
if(t===3){box(a,0,1.081,0,.812,.099,.59);box(shade,0,1.24,0,.485,.169,.422)}
if(t===4)both(s=>box(shade,s*.622,1.067,0,.186,.28,.192,-s*.27))
}else if(t===0){
// Solar crest and swept cheek guards
ball(c,0,.644,0,.764,.697,.602);box(shade,0,.583,.42,.699,.411,.228);gaze(.645)
both(s=>{box(a,s*.664,.895,.092,.121,.434,.207,-s*.505);box(c,s*.514,.306,.545,.137,.266,.117,-s*.55);box(a,s*.31,.969,.54,.359,.084,.093,.31*s)})
box(a,0,1.195,.27,.122,.314,.197);box(light,0,1.04,.586,.115,.115,.069,.785)
}else if(t===1){
// Kinetic courier with a swept electric quiff
face('995034',shade);box(c,0,.579,.541,.675,.211,.112)
gaze(.66,light,.561,.125)
for(let j=-2;j<3;j++)ball(j===-1?a:shade,j*.236,1.108-.037*j*j,.25,.217,.41,.285,-.54)
both(s=>{box(a,s*.696,.552,.087,.121,.219,.218);box(c,s*.789,.647,.106,.095,.248,.116,-s*.325)})
ball(a,0,.039,.019,.55,.147,.454)
}else if(t===2){
// Bioluminescent reef guardian
ball(c,0,.632,.018,.72,.707,.578);ball(shade,0,.483,.274,.675,.483,.408)
gaze(.656,light,.536,.33)
both(s=>{for(let j=0;j<3;j++)ball(j===1?a:c,s*(.683+.031*j),.59+.204*j,.036,.113,.305,.211,-s*(1.036-j*.28))
box(a,s*.29,.222,.526,.074,.189,.061,-s*.36)})
box(a,0,1.069,.433,.176,.176,.097,.786);box(light,0,1.064,.527,.089,.089,.053,.786)
}else if(t===3){
// Dune navigator with layered cloth hood and tinted goggles
ball(c,0,.684,-.048,.814,.796,.65);ball(shade,0,.593,.212,.693,.618,.493)
both(s=>{ball(a,s*.266,.642,.623,.266,.235,.109);ball(ink,s*.266,.642,.672,.217,.176,.107);ball(light,s*.246,.641,.768,.082,.108,.06)})
box(c,0,.319,.584,.558,.187,.167,.119);box(a,0,1.22,.369,.542,.072,.144,-.119)
ball(a,0,.067,0,.574,.178,.459)
}else{
// Comet cartographer with twin orbital braids
face('e39875',shade)
both(s=>{ball(c,s*.616,1.091,-.106,.31,.332,.327);ball(a,s*.662,1.12,.092,.184,.184,.144);ball(light,s*.69,1.144,.21,.077);ball(c,s*.486,.984,.351,.211,.413,.208,s*.64)
box(a,s*.352,.863,.526,.39,.059,.071,.32*s)})
box(a,0,.806,.633,.129,.129,.067,.786);box(light,0,.806,.705,.071,.071,.032,.786)
}
const eyesToBlink=d.nodes.map((o,j)=>o.scale&&(o.scale[0]===.082||o.scale[0]===.145&&o.scale[1]===.084||o.scale[0]===.077&&o.scale[1]===.145||o.scale[0]===.019)?j:-1).filter(x=>x>=0)
const props={}
function prop(action,x,y,z,fn){
 if(!clips.some(c=>c.replace(/[2-9]$/,'')===action))return
 parent=body;let id=node(action+' prop',x,y,z,{scale:[.001,.001,.001]});props[action]=id;parent=id;fn()
}
prop('Wave',.93,1.54,.61,()=>{box(black,0,.01,0,.046,.51,.058);box(red,.18,.302,0,.235,.158,.082);box(white,.18,.3,.09,.055,.102,.02)})
prop('Work',0,.688,.72,()=>{box(black,0,0,0,.693,.375,.074);box(steel,0,-.37,.03,.76,.055,.121);box(mint,0,0,.087,.116,.115,.022,.785)})
prop('Type',0,.55,.707,()=>{box(black,0,0,0,.729,.115,.18);for(let k=-3;k<=3;k++)box(white,.18*k,.065,.136,.07,.06,.055)})
prop('Plan',-.793,1.184,.624,()=>{box(brown,0,0,0,.34,.475,.079,.1);box(white,0,0,.074,.281,.402,.041,.1);box(gold,-.04,.407,.09,.134,.064,.04);for(let k=-1;k<=1;k++)box(black,0,k*.16,.124,.18,.028,.017,.1)})
prop('Hammer',.925,1.469,.59,()=>{box(brown,0,0,0,.075,.454,.067);box(steel,0,.39,0,.34,.17,.105);box(black,0,.39,.11,.081,.14,.023)})
prop('Search',.875,1.525,.736,()=>{box(brown,0,-.18,0,.068,.285,.073);ball(black,0,.186,0,.37,.369,.073);ball(ice,0,.186,.05,.271,.272,.066);ball(white,-.085,.275,.106,.074)})
prop('Wait',-.956,1.314,.562,()=>{box(black,0,0,0,.171,.287,.12);box(black,-.107,.35,0,.046,.202,.05);box(ice,0,.114,.125,.121,.075,.022);box(gold,0,-.104,.132,.085,.045,.02)})
prop('Think',-.927,1.835,.33,()=>{ball(gold,0,0,0,.22,.23,.218);box(black,0,-.219,0,.102,.07,.09);ball(white,-.061,.075,.195,.052)})
const pose={
Idle:[.12,.12,0,0],Think:[.22,2.65,-.17,.04],Work:[.93,.93,0,.23],Wait:[2.13,.34,.19,0],
Wave:[.29,2.16,.108,0],Done:[2.08,2.08,0,-.1],Fail:[1.5,1.5,0,.23],Doze:[-.46,-.46,.31,.32],Rest:[.44,.44,0,.14],
Plan:[1.67,.48,-.099,.075],Type:[.38,.38,0,.15],Hammer:[.55,2.05,.13,0],Search:[1.22,2.35,-.143,.04]}
const waves={1:[0,0,.93,-.31,.72,0,0,0],2:[0,.55,-.35,.55,-.35,.4,0,0],3:[0,.3,.6,.9,.6,.3,0,0],4:[0,0,0,.95,-.5,.3,-.1,0],5:[0,.8,.8,0,-.6,-.6,0,0]}
const lengths={1:3.8,2:4.6,3:5.4,4:3.4,5:6.2}
for(let action of clips){
 const base=action.replace(/[2-9]$/,''),vn=Number(action.slice(base.length)||1)
 const channels=[],samplers=[],once=['Fail','Rest'].includes(base),sec=once?1.38*(1+.12*(vn-1)):lengths[vn]+(base==='Idle'?1.8:0)
 function track(id,path,values,times){let a=values.map(v=>Array.isArray(v)?v:quat(v)),n=a[0].length
 if(!once&&a[0].some((x,i)=>x!==a.at(-1)[i]))throw Error('loop '+action)
 channels.push({sampler:samplers.length,target:{node:id,path}})
 samplers.push({input:acc((times||a.map((_,k)=>k/(a.length-1))).map(x=>x*sec),1),output:acc(a.flat(),n),interpolation:'LINEAR'})}
 const [left,right,lean,nod]=pose[base],beat=[0,.22,.31,.39,.47,.59,.77,1],wave=waves[vn],is=s=>base===s,look=[0,0,1,1,-1,-1,0,0]
 function motion(id,path,fn){track(id,path,wave.map(fn),beat)}
 motion(pivot,'translation',(v,j)=>[0,1.13+(once?-[0,0,.05,.155,.12,.13,.13,.13][j]:is('Done')?.195*v:vn===4?.16*Math.max(0,v):is('Idle')?.06*v:.031*v),0])
 if(once)track(pivot,'scale',[[1,1,1],[1,1,1],[1.08,.61,1],[1,.73,1],[1,.69,1]],[0,.15,.4,.54,1])
 if(is('Fail'))track(pivot,'rotation',[0,0,-.99,-.71,-.82].map(r=>vn%2?r:-r),[0,.19,.46,.59,1])
 if(vn===5&&!once)motion(body,'rotation',v=>.11*v)
 if(is('Idle'))motion(body,'scale',v=>[1,1+.03*Math.abs(v),1]) // breathing
 if(is('Doze'))motion(pivot,'rotation',v=>.24+.074*v)
 motion(head,'rotation',(v,j)=>once?quat([0,0,.25,.48,.43,.43,.43,.43][j],vn%2?0:2):vn===3?quat(.38*look[j],1):is('Idle')?quat([0,0,.28,.22,.22,0,0,0][j],1):lean?lean+.11*v:quat(nod+.135*v,0))
 for(let id of eyesToBlink){
 let [x,y,z]=d.nodes[id].scale
 track(id,'scale',(is('Doze')?[.12,.12,.12,.12,.12,.12]:once?[1,1,.12,.12,.12,.12]:[1,1,.09,1,1,1]).map(h=>[x,y*h,z]),[0,.29,.312,.344,.6,1])}
 for(let [k,id] of arms.entries()){
 let sign=k?1:-1,init=k?right:left
 motion(id,'rotation',(v,j)=>sign*(init+(once?(j<2?-init+.14:0):v*(is('Wave')&&k?.42:is('Done')?.145:is('Hammer')&&k?-.76:is('Type')||is('Work')?sign*.29:.11))))
 motion(id,'translation',(v,j)=>[sign*(is('Done')?.563:is('Type')?.21:is('Think')&&k?.22:is('Wave')&&k?.57:.474),1+(is('Work')||is('Type')?.112*v*sign:is('Think')&&k?-.2:0),is('Type')?.686:is('Work')?.49:init>1.5?.577:.123])}
 if(props[base]!=null){
 let id=props[base];track(id,'scale',[[1,1,1],[1,1,1]])
 motion(id,'rotation',v=>is('Hammer')?-.61*v:is('Wave')?.21*v:.056*v)
 if(is('Search')||is('Think')){let [x,y,z]=d.nodes[id].translation;motion(id,'translation',v=>[x-(is('Search')?.343*v:0),y+.099*v,z])}}
 d.animations.push({name:action,channels,samplers})
}
d.buffers=[{byteLength:len}]
let b=Buffer.from(JSON.stringify(d));b=Buffer.concat([b,Buffer.alloc((4-b.length%4)%4,32)])
const u=x=>Buffer.from(new Uint32Array([x]).buffer)
return Buffer.concat([Buffer.from('glTF'),u(2),u(28+b.length+len),u(b.length),Buffer.from('JSON'),b,u(len),Buffer.from('BIN\0'),...chunks])}

for(const [role,name,helper,clips] of [['captain','Iri',false,m.animations],['helper','Spool',true,m.helperAnimations]])fs.writeFileSync(path.join(dir,role+'.glb'),make(4,0,name,helper,Object.values(clips).flat()))
