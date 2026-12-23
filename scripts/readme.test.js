const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const Pixel = require('../docs/render.js');
const config = require('../docs/config.json');

test('GitHub image URLs use the selected owner, repository and branch', () => {
  assert.equal(Pixel.githubAssetsUrl('alice', 'alice', 'main'),
    'https://raw.githubusercontent.com/alice/alice/main/assets');
  assert.equal(Pixel.githubAssetsUrl('alice', 'profile', 'feature/layout'),
    'https://raw.githubusercontent.com/alice/profile/feature/layout/assets');
  assert.equal(Pixel.githubAssetsUrl(' alice ', ' profile ', ''),
    'https://raw.githubusercontent.com/alice/profile/main/assets');
});

test('published project links follow the Pages project instead of the profile name', () => {
  assert.deepEqual(Pixel.projectRepository('wiayouhi.github.io','/pixel-profile/'),
    {owner:'wiayouhi',repo:'pixel-profile'});
  assert.deepEqual(Pixel.projectRepository('alice.github.io','/studio/docs/index.html'),
    {owner:'alice',repo:'studio'});
  assert.deepEqual(Pixel.projectRepository('alice.github.io','/index.html'),
    {owner:'alice',repo:'alice.github.io'});
  assert.deepEqual(Pixel.projectRepository('localhost','/'),
    {owner:'wiayouhi',repo:'pixel-profile'});
});

test('README paths match the generated SVG files and row heights', () => {
  const c = { ...config, widgets: ['hero', 'mini_stats', 'radar'], rowPlan: [1, 2] };
  const data = { repos: 1, stars: 2, followers: 3, langs: [['Python', 1]], latest: [], weeks: [] };
  const base = Pixel.githubAssetsUrl('alice', 'alice', 'main');
  const markdown = Pixel.generateMarkdown(c, { baseUrl: base });
  const files = Pixel.generateAssets(c, data);
  assert.deepEqual(files.map(f => f.name), c.widgets);
  for (const file of files) {
    assert.ok(markdown.includes(`${base}/${file.name}.svg`));
    assert.match(file.svg, /^<svg/);
  }
  const height = svg => svg.match(/^<svg[^>]*viewBox="0 0 900 ([\d.]+)"/)[1];
  assert.equal(height(files[1].svg), height(files[2].svg));
});

test('ZIP contains the assets directory and a valid directory record', () => {
  const zip = Buffer.from(Pixel.createAssetsZip([{ name: 'hero', svg: '<svg>✓</svg>' }]));
  assert.equal(zip.readUInt32LE(0), 0x04034b50);
  const filenameLength = zip.readUInt16LE(26);
  assert.equal(zip.toString('utf8', 30, 30 + filenameLength), 'assets/hero.svg');
  const dataLength = zip.readUInt32LE(18);
  assert.equal(zip.toString('utf8', 30 + filenameLength, 30 + filenameLength + dataLength), '<svg>✓</svg>');
  const end = zip.length - 22;
  assert.equal(zip.readUInt32LE(end), 0x06054b50);
  assert.equal(zip.readUInt16LE(end + 10), 1);
  assert.equal(zip.readUInt32LE(zip.readUInt32LE(end + 16)), 0x02014b50);
  const known = Buffer.from(Pixel.createAssetsZip([{ name: 'test', svg: '123456789' }]));
  assert.equal(known.readUInt32LE(14), 0xcbf43926);
});

function readStoredZip(bytes){
  const zip=Buffer.from(bytes), files={};
  let offset=0;
  while(zip.readUInt32LE(offset)===0x04034b50){
    const size=zip.readUInt32LE(offset+18),nameLength=zip.readUInt16LE(offset+26);
    const extraLength=zip.readUInt16LE(offset+28),start=offset+30+nameLength+extraLength;
    const name=zip.toString('utf8',offset+30,offset+30+nameLength);
    files[name]=zip.toString('utf8',start,start+size);
    offset=start+size;
  }
  return files;
}

test('profile bundle contains the current settings and every referenced image', () => {
  const c={...config,user:'alice',name:'Alice Example',theme:'ocean',
    widgets:['hero','heatmap_3d','trophy_row','contact_card','git_branch'],rowPlan:[1,2,2]};
  const data={githubAvailable:false,contributionsAvailable:false,repos:0,stars:0,followers:0,
    weeks:[],langs:[],latest:[]};
  const files=readStoredZip(Pixel.generateProfileBundle(c,data));
  const saved=JSON.parse(files['docs/config.json']);
  assert.equal(saved.name,'Alice Example');
  assert.equal(saved.theme,'ocean');
  assert.deepEqual(saved.widgets,c.widgets);
  assert.match(files['README.md'],/\.\/assets\/hero\.svg/);
  assert.match(files['README.md'],/^# Alice Example\n/);
  assert.doesNotMatch(files['README.md'],/raw\.githubusercontent\.com/);
  for(const name of c.widgets){
    assert.ok(files['README.md'].includes(`./assets/${name}.svg`));
    assert.match(files[`assets/${name}.svg`],/^<svg/);
  }
  assert.match(files['assets/contact_card.svg'],/ALICE EXAMPLE/);
  assert.match(files['assets/hero.svg'],/#38bdf8/);
});

test('profile text changes appear in Markdown and style changes appear in exported SVGs', () => {
  const c={...config,user:'alice',name:'Alice [Dev]',tagline:'Building & learning',
    location:'Chiang Mai',stack:'Python, C++',widgets:['hero'],rowPlan:[1]};
  const md=Pixel.generateMarkdown(c);
  assert.ok(md.startsWith('# Alice \\[Dev\\]'));
  assert.match(md,/Building &amp; learning/);
  assert.match(md,/Chiang Mai/);
  assert.match(md,/Python, C\+\+/);
  const original=Pixel.generateAssets(c,{})[0].svg;
  const changed=Pixel.generateAssets({...c,accent:'#ff00ff'}, {})[0].svg;
  assert.notEqual(original,changed);
  assert.match(changed,/#ff00ff/i);
});

test('standalone workflow bundle builds a profile repository', () => {
  const source=name=>fs.readFileSync(require.resolve('../docs/'+name),'utf8');
  const automation={renderSource:source('render.js'),buildSource:source('profile-build.js'),
    workflowSource:source('profile-workflow.yml')};
  const c={...config,user:'alice',name:'Alice',widgets:['hero','mini_stats'],rowPlan:[1,1]};
  const data={githubAvailable:true,contributionsAvailable:true,repos:0,stars:0,followers:0,
    weeks:[[0]],langs:[],latest:[]};
  const files=readStoredZip(Pixel.generateProfileBundle(c,data,{automation}));
  assert.match(files['.github/workflows/pixel-profile.yml'],/node profile-studio\/profile-build\.js --profile/);
  assert.throws(()=>Pixel.generateProfileBundle(c,data,{automation:{renderSource:'x'}}));
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'pixel-profile-test-'));
  try{
    for(const [name,content] of Object.entries(files)){
      const file=path.join(dir,name);
      fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,content);
    }
    const mock=`global.fetch=async url=>({ok:true,json:async()=>url.includes('/graphql')
      ? {data:{user:{contributionsCollection:{contributionCalendar:{weeks:[{contributionDays:[{contributionCount:1}]}]}}}}}
      : url.includes('/repos?')?[]:{login:'alice',public_repos:0,followers:0}});
      process.argv.push('--profile');require('./profile-studio/profile-build.js');`;
    const result=spawnSync(process.execPath,['-e',mock],{cwd:dir,encoding:'utf8',timeout:30000});
    assert.equal(result.status,0,result.stderr);
    assert.match(fs.readFileSync(path.join(dir,'README.md'),'utf8'),/^# Alice\n/);
    assert.match(fs.readFileSync(path.join(dir,'assets/hero.svg'),'utf8'),/^<svg/);
  }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

test('missing GitHub data never inserts example repositories or languages', () => {
  const data={githubAvailable:true,contributionsAvailable:false,repos:0,stars:0,followers:0,
    weeks:[],langs:[],latest:[]};
  for(const name of ['repos_cards','now_building','langs_grid','donut','streak']){
    const svg=Pixel.widgets[name](config,data);
    assert.doesNotMatch(svg,/neural-sketch|profile-studio-v2|Midnight Lo-Fi Coding/);
  }
  assert.match(Pixel.widgets.streak(config,data),/Run the profile workflow/);
});

test('editor defaults follow the profile and respect selected source settings', () => {
  const html = fs.readFileSync(require.resolve('../docs/index.html'), 'utf8');
  const functions = html.slice(html.indexOf('let mdOwnerEdited='), html.indexOf('async function presence()'));
  const elements = Object.fromEntries(
    ['mdOwner', 'mdRepo', 'mdMode', 'mdBranch', 'mdRawWrap', 'mdBranchWrap', 'mdCustomWrap',
      'mdCustom', 'mdHint', 'mdOut', 'copyMd', 'dlMd', 'bundleStatus',
      'mdPreviewWidget', 'mdPreviewImage', 'mdProjectWrap', 'mdProjectLink', 'mdPublish',
      'editProjectConfig', 'mdProjectImageUrl', 'copyProjectImage', 'openProjectImage'].map(id => [id, {
        value:'',style:{},replaceChildren(){},removeAttribute(key){delete this[key];}
      }])
  );
  elements.mdMode.value = 'raw';
  elements.mdBranch.value = 'main';
  const context = vm.createContext({
    $: id => elements[id], Pixel, configReady:true, D:{githubAvailable:true,contributionsAvailable:true},
    c: { user: 'alice', widgets: ['hero'], rowPlan: [1] },
    document:{createElement:()=>({})},svgSrc:n=>'preview:'+n,
    location: { hostname: 'alice.github.io', pathname: '/studio/' },
    genMarkdown: (c, opts) => Pixel.generateMarkdown(c, opts)
  });
  vm.runInContext(functions + '\nupdateMd();', context);
  assert.equal(elements.mdRepo.value, 'studio');
  assert.match(elements.mdOut.value, /alice\/studio\/main\/assets\/hero\.svg/);
  assert.equal(elements.editProjectConfig.href,'https://github.com/alice/studio/edit/main/docs/config.json');
  elements.mdMode.value='project';
  vm.runInContext('c.user="bob";updateMd();', context);
  assert.match(elements.mdOut.value, /alice\/studio\/main\/assets\/hero\.svg/);
  assert.equal(elements.mdProjectImageUrl.value,
    'https://raw.githubusercontent.com/alice/studio/main/assets/hero.svg');
  assert.equal(elements.openProjectImage.href,elements.mdProjectImageUrl.value);
  elements.mdMode.value='raw';
  elements.mdRepo.value = 'profile';
  elements.mdBranch.value = 'pages';
  vm.runInContext('mdRepoEdited=true;updateMd();', context);
  assert.match(elements.mdOut.value, /alice\/profile\/pages\/assets\/hero\.svg/);
  elements.mdMode.value = 'rel';
  vm.runInContext('updateMd();', context);
  assert.match(elements.mdOut.value, /\.\/assets\/hero\.svg/);
  elements.mdMode.value = 'custom';
  vm.runInContext('updateMd();', context);
  assert.equal(elements.copyMd.disabled, true);
  elements.mdCustom.value = 'https://example.com/images/';
  vm.runInContext('updateMd();', context);
  assert.match(elements.mdOut.value, /https:\/\/example\.com\/images\/hero\.svg/);
});

function revision(value){
  const text=JSON.stringify(value);
  let hash=2166136261;
  for(let i=0;i<text.length;i++) hash=Math.imul(hash^text.charCodeAt(i),16777619);
  return text.length+':'+(hash>>>0).toString(16);
}
async function createEditor(storage,repositoryConfig=config){
  const html=fs.readFileSync(require.resolve('../docs/index.html'),'utf8');
  const script=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
  const downloads=[],blobs=new Map(),clipboard=[];
  class Element {
    constructor(){
      this.value='';this.children=[];this.dataset={};
      this.style={setProperty(){}};
      this.classList={add(){},remove(){},toggle(){}};
    }
    set innerHTML(value){this.children=Array.from({length:4},()=>new Element());}
    append(...items){this.children.push(...items);}
    replaceChildren(...items){this.children=items;}
    querySelectorAll(){return [];}
    setAttribute(){}
    removeAttribute(key){delete this[key];}
    addEventListener(){}
    click(){downloads.push({name:this.download,blob:blobs.get(this.href)});}
    showModal(){this.open=true;}
    close(){this.open=false;}
  }
  class PhotoImage extends Element{
    constructor(){super();this.naturalWidth=400;this.naturalHeight=300;}
    set src(value){
      this._src=value;
      if(value.startsWith('blob:slow')){pendingImages.set(value,this);return;}
      if(value.startsWith('blob:')) Promise.resolve().then(()=>{
        if(value.includes('broken')) this.onerror();else this.onload();
      });
    }
    get src(){return this._src;}
  }
  const pendingImages=new Map();
  class Canvas extends Element{
    getContext(){
      this.ctx={
        fillRect(){},drawImage(image){this.image=image;},
        getImageData(){return {data:Uint8ClampedArray.from({length:44*52*4},(_,i)=>i%4===3?255:180)};}
      };
      return this.ctx;
    }
    toDataURL(){return 'data:image/jpeg;base64,'+Buffer.from(this.ctx.image.src).toString('base64');}
  }
  const elements=new Map();
  const get=id=>{
    if(!elements.has(id)) elements.set(id,new Element());
    return elements.get(id);
  };
  get('mdMode').value='project';get('mdBranch').value='main';
  const document={
    getElementById:get,querySelectorAll:()=>[],querySelector:()=>null,
    createElement:tag=>tag==='canvas'?new Canvas():new Element(),
    createDocumentFragment:()=>new Element(),documentElement:new Element()
  };
  const fetch=async url=>({ok:true,text:async()=>{
    const file=url.split('?')[0];
    return fs.readFileSync(require.resolve('../docs/'+file),'utf8');
  },json:async()=>{
    if(url.startsWith('config.json')) return repositoryConfig;
    if(url.includes('/repos?')) return [];
    return {login:'alice',name:'Alice Example',bio:'Creates tools',location:'Bangkok',
      public_repos:0,followers:0};
  }});
  const context=vm.createContext({
    document,Pixel,fetch,Image:PhotoImage,location:{hostname:'localhost',pathname:'/'},
    localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
    URL:{createObjectURL:file=>{
      const url=file.name?'blob:'+file.name:'blob:download-'+blobs.size;
      blobs.set(url,file);return url;
    },revokeObjectURL(){}},
    navigator:{clipboard:{writeText:async value=>clipboard.push(value)}},confirm:()=>true,
    setInterval(){},setTimeout(){return 1;},clearTimeout(){},TextEncoder,Blob,console
  });
  await vm.runInContext(script,context);
  return {context,get,pendingImages,downloads,clipboard};
}

test('editor restores a browser draft and exports the current changes', async () => {
  const draft={...config,user:'alice',name:'Alice',widgets:['hero','contact_card'],rowPlan:[1,1]};
  const storage=new Map([['profile-studio-v2-draft',JSON.stringify({config:draft,base:revision(config)})]]);
  const {context,get}=await createEditor(storage);
  assert.equal(vm.runInContext('c.name',context),'Alice');
  const nameInput=get('fields').children[1].children[1];
  nameInput.value='Updated Alice';
  nameInput.oninput({target:{value:'Updated Alice'}});
  get('accent').oninput({target:{value:'#ff00ff'}});
  assert.equal(vm.runInContext('c.accent',context),'#ff00ff');
  vm.runInContext('flushPreview();openMd();',context);
  assert.equal(JSON.parse(storage.get('profile-studio-v2-draft')).config.name,'Updated Alice');
  assert.match(get('mdOut').value,/wiayouhi\/pixel-profile\/main\/assets\/contact_card\.svg/);
  assert.match(get('mdOut').value,/^# Updated Alice\n/);
  assert.match(decodeURIComponent(get('mdPreviewImage').src),/#ff00ff/i);
  const files=readStoredZip(vm.runInContext('Pixel.generateProfileBundle(c,D)',context));
  assert.equal(JSON.parse(files['docs/config.json']).name,'Updated Alice');
  assert.match(files['assets/contact_card.svg'],/UPDATED ALICE/);
});

test('public profile import and ZIP export use the latest editor settings', async () => {
  const {context,get,downloads,clipboard}=await createEditor(new Map(),{...config,user:'alice'});
  await vm.runInContext('loadGitHub()',context);
  assert.equal(get('fillProfile').disabled,false);
  get('fillProfile').onclick();
  assert.equal(vm.runInContext('c.name',context),'Alice Example');
  assert.equal(vm.runInContext('c.tagline',context),'Creates tools');
  assert.equal(vm.runInContext('c.location',context),'Bangkok');
  vm.runInContext('openMd()',context);
  assert.match(get('mdOut').value,/^# Alice Example\n/);
  assert.equal(get('mdProjectImageUrl').value,
    'https://raw.githubusercontent.com/wiayouhi/pixel-profile/main/assets/hero.svg');
  get('copyProjectImage').onclick();
  assert.equal(clipboard.at(-1),get('mdProjectImageUrl').value);
  get('copyProjectConfig').onclick();
  assert.equal(JSON.parse(clipboard.at(-1)).name,'Alice Example');
  get('includeWorkflow').checked=true;
  await get('dlBundle').onclick();
  assert.equal(downloads.at(-1).name,'configured-profile.zip');
  const files=readStoredZip(await downloads.at(-1).blob.arrayBuffer());
  assert.match(files['README.md'],/^# Alice Example\n/);
  assert.ok(files['profile-studio/render.js']);
  assert.ok(files['.github/workflows/pixel-profile.yml']);
});

test('uploaded photos replace the avatar and are included in exported SVGs', async () => {
  const storage=new Map(),{context,get}=await createEditor(storage);
  vm.runInContext("c.widgets=['contact_card'];c.rowPlan=[1];c.portraitStyle='squares';",context);
  const upload=name=>get('file').onchange({target:{files:[{name}],value:name}});
  await upload('first.png');
  const first=vm.runInContext('c.portraitImg',context);
  assert.match(first,/^data:image\/jpeg;base64,/);
  assert.equal(vm.runInContext('c.portraitStyle',context),'photo_frame');
  assert.equal(vm.runInContext("c.widgets.includes('portrait')",context),true);
  assert.equal(get('portraitPreview').src,first);
  await upload('second.png');
  const second=vm.runInContext('c.portraitImg',context);
  assert.notEqual(first,second);
  const files=readStoredZip(vm.runInContext('Pixel.generateProfileBundle(c,D)',context));
  assert.ok(files['assets/portrait.svg'].includes('xlink:href="'+second+'"'));
  assert.equal(JSON.parse(files['docs/config.json']).portraitImg,second);
  const restored=await createEditor(storage);
  assert.equal(restored.get('portraitPreview').src,second);
  await upload('broken.png');
  assert.equal(vm.runInContext('c.portraitImg',context),second);
  get('clear').onclick();
  assert.equal(vm.runInContext('c.portraitImg',context),'');
  assert.equal(get('portraitPreview').hidden,true);
});

test('resetting an avatar cancels an older photo load', async () => {
  const {context,get,pendingImages}=await createEditor(new Map());
  const loading=get('file').onchange({target:{files:[{name:'slow.png'}],value:'slow.png'}});
  get('clear').onclick();
  pendingImages.get('blob:slow.png').onload();
  await loading;
  assert.equal(vm.runInContext('c.portraitImg',context),'');
  assert.equal(vm.runInContext('portraitPending',context),false);
});

test('new repository settings take precedence over an older draft without losing it', async () => {
  const old={...config,name:'Older draft'},updated={...config,name:'Updated repository'};
  const storage=new Map([['profile-studio-v2-draft',JSON.stringify({config:old,base:revision(config)})]]);
  const {context,get}=await createEditor(storage,updated);
  assert.equal(vm.runInContext('c.name',context),'Updated repository');
  assert.equal(get('restoreDraft').hidden,false);
  assert.equal(JSON.parse(storage.get('profile-studio-v2-previous-draft')).name,'Older draft');
  get('restoreDraft').onclick();
  assert.equal(vm.runInContext('c.name',context),'Older draft');
});
