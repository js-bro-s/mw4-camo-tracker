const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const base=process.cwd();
const old=[{id:'old-m4',name:'M4',category:'Assault Rifles',done:Array(18).fill(false),counts:{8:12},notes:'Keep this note',pin:true},{id:'old-knife',name:'Combat Knife',category:'Melee',done:Array(18).fill(false),counts:{},notes:'Knife progress',pin:false}];
old[0].done[8]=true;old[1].done[11]=true;
old.push({id:'saved-jak',name:'JAK 12',category:'Shotguns',done:Array(18).fill(false),counts:{10:17},notes:'Keep JAK notes',pin:true},{id:'saved-talon',name:'ZLR Talonhawk',category:'Melee',done:Array(18).fill(false),counts:{9:9},notes:'Keep axe notes',pin:false});
old[2].done[8]=true;old[3].done[9]=true;old[3].done[0]=true;old[3].done[7]=true;
old.push({id:'saved-gs',name:'.50 GS',category:'Pistols',done:Array(18).fill(false),counts:{8:11},notes:'Keep pistol notes',pin:true});old[4].done[0]=true;old[4].done[7]=true;
const storage=new Map([['mw4-camo-operations-v1',JSON.stringify(old)]]),elements=new Map();
const element=id=>{if(!elements.has(id))elements.set(id,{value:id==='#status'?'all':'',innerHTML:'',textContent:'',style:{},addEventListener(){},removeEventListener(){},reset(){},showModal(){},close(){}});return elements.get(id);};
const ctx=vm.createContext({crypto,console,window:{},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},document:{querySelector:element,querySelectorAll:()=>[],addEventListener(){},createElement:()=>({click(){},style:{}})},setTimeout,clearTimeout,URL,Blob,confirm:()=>true});
for(const file of ['catalog.js','app.js','catalog-update.js'])vm.runInContext(fs.readFileSync(base+'/dist/'+file,'utf8'),ctx,{filename:file});
const state=JSON.parse(vm.runInContext('JSON.stringify(weapons)',ctx));
assert.equal(state.length,37);assert.equal(new Set(state.map(w=>w.name)).size,37);
assert.equal(state.find(w=>w.name==='M4').id,'old-m4');assert.equal(state.find(w=>w.name==='M4').done[8],true);assert.equal(state.find(w=>w.name==='M4').counts[8],12);assert.equal(state.find(w=>w.name==='M4').notes,'Keep this note');assert.equal(state.find(w=>w.name==='M4').pin,true);
assert.equal(state.find(w=>w.name==='FSS Carbon Edge 1095').id,'old-knife');assert.equal(state.find(w=>w.name==='FSS Carbon Edge 1095').done[11],true);
assert.equal(vm.runInContext('CATALOG.filter(d=>!d.upcoming).length',ctx),37);
assert.equal(vm.runInContext('CATALOG.filter(d=>!d.upcoming).flatMap(d=>d.special).filter(s=>!s.objective||s.objective.includes("???")).length',ctx),0);
assert.equal(vm.runInContext('CATALOG.filter(d=>d.upcoming).length',ctx),0);
for(const [name,id,note] of [['JAK 12','saved-jak','Keep JAK notes'],['ZLR Talonhawk','saved-talon','Keep axe notes']]){const w=state.find(w=>w.name===name);assert.equal(w.id,id);assert.equal(w.notes,note);}
assert.equal(state.find(w=>w.name==='JAK 12').done[8],true);assert.equal(state.find(w=>w.name==='JAK 12').counts[10],17);assert.equal(state.find(w=>w.name==='JAK 12').pin,true);
assert.equal(state.find(w=>w.name==='ZLR Talonhawk').done[9],true);assert.equal(state.find(w=>w.name==='ZLR Talonhawk').counts[9],9);
const gs=state.find(w=>w.name==='.50 GS');assert.equal(gs.id,'saved-gs');assert.equal(gs.done[0],true);assert.equal(gs.done[7],true);assert.equal(gs.counts[8],11);assert.equal(gs.notes,'Keep pistol notes');assert.equal(gs.pin,true);
const gsData=JSON.parse(vm.runInContext('JSON.stringify(CATALOG.find(d=>d.name===".50 GS"))',ctx));
assert.deepEqual(gsData.military,[7,10,13,16,20,24,28,32]);assert.equal(gsData.max,'37');assert.equal(gsData.militaryIssue,undefined);
for(let i=0;i<8;i++)assert.equal(vm.runInContext('description(weapons.find(w=>w.name===".50 GS"),'+i+')',ctx),'Reach weapon level '+gsData.military[i]+'. Community-reported milestone.');
const gsNotes=vm.runInContext('sourceNotes(weapons.find(w=>w.name===".50 GS"))',ctx);assert.match(gsNotes,/ggranked.com/);assert.match(gsNotes,/Other trackers list conflicting/);assert.doesNotMatch(gsNotes,/withheld/);
const eventCamos=JSON.parse(vm.runInContext('JSON.stringify(CATALOG.filter(d=>d.officialSource))',ctx));
assert.deepEqual(eventCamos.map(d=>d.special.map(s=>s.name)),[['Landfall','High Woods','Lowtac'],['Chemical Remix','Peat','Reef Wash']]);
assert.match(eventCamos[0].special[2].objective,/50 player kills while sliding/);
assert.match(eventCamos[1].special[1].objective,/30 player kills using the Heavy Melee Finisher/);
const talon=state.find(w=>w.name==='ZLR Talonhawk');assert.equal(talon.done[0],true);assert.equal(talon.done[7],true);
const talonData=JSON.parse(vm.runInContext('JSON.stringify(CATALOG.find(d=>d.name==="ZLR Talonhawk"))',ctx));assert.deepEqual(talonData.military,[6,11,16,21,26,31,36,41]);assert.equal(talonData.militaryIssue,undefined);
for(let i=0;i<8;i++)assert.equal(vm.runInContext('description(weapons.find(w=>w.name==="ZLR Talonhawk"),'+i+')',ctx),'Reach weapon level '+talonData.military[i]+'. Community-reported milestone.');
const talonNotes=vm.runInContext('sourceNotes(weapons.find(w=>w.name==="ZLR Talonhawk"))',ctx);assert.match(talonNotes,/topfrobots.com/);assert.match(talonNotes,/community-reported milestones/);
assert.doesNotMatch(vm.runInContext('sourceNotes(weapons.find(w=>w.name==="JAK 12"))',ctx),/Not published|upcoming|November 9/);
assert.match(vm.runInContext('description(weapons.find(w=>w.name==="JOKR"),10)',ctx),/Destroy 30 Killstreaks or Vehicles/);
assert.match(vm.runInContext('description(weapons.find(w=>w.name==="M4"),8)',ctx),/20 Point Blank/);
assert.equal(JSON.parse(storage.get('mw4-camo-operations-v1')).length,37);
vm.runInContext('weapons=mergeCatalog(weapons)',ctx);assert.equal(vm.runInContext('weapons.length',ctx),37);
const catalog=JSON.parse(vm.runInContext('JSON.stringify(CATALOG)',ctx));
const missing=[];
for(const d of catalog){
 assert.ok(Number.isInteger(Number(d.max))&&Number(d.max)>0,d.name+' max');
 assert.equal(d.military.length,8,d.name+' military count');
 d.military.forEach((level,i)=>{assert.ok(Number.isInteger(level)&&level>0&&level<=Number(d.max),d.name+' military bounds');if(i)assert.ok(level>d.military[i-1],d.name+' military order');});
 assert.equal(d.special.length,3,d.name+' special count');
 for(const s of d.special){assert.ok(s.name&&s.objective&&!/\?\?\?|TBD|not published/i.test(s.objective),d.name+' objective');if(s.level===null){missing.push(d.name+': '+s.name);assert.ok(s.levelIssue);}else assert.ok(Number.isInteger(s.level)&&s.level>0&&s.level<=Number(d.max),d.name+' special bounds');}
 for(const tier of ['Gold','Platinum','Harmonic Break'])assert.ok(d.completion[tier]?.objective&&d.completion[tier]?.gate,d.name+' '+tier);
 for(let i=0;i<18;i++){const rendered=vm.runInContext('description(weapons.find(w=>w.name==='+JSON.stringify(d.name)+'),'+i+')',ctx);assert.ok(rendered&&!/undefined|NaN/.test(rendered),d.name+' rendered requirement '+i);}
}
assert.deepEqual(missing,['JAK 12: Landfall','JAK 12: High Woods','JAK 12: Lowtac']);
assert.equal(catalog.filter(d=>d.maxSource).length,33);
assert.equal(catalog.find(d=>d.name==='Han 86').max,'72');assert.equal(catalog.find(d=>d.name==='M4').max,'72');assert.equal(catalog.find(d=>d.name==='Sang 9mm').max,'38');
assert.match(vm.runInContext('description(weapons.find(w=>w.name==="JAK 12"),8)',ctx),/Unlock level not published/);
console.log('Passed: all 37 weapons audited, 296 Military milestones, 111 Special objectives, 108 sourced or estimated Special levels, 3 explicitly unpublished levels, completionist gates, rendered requirements, and saved-progress migration.');
