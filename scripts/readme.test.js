const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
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
  assert.doesNotMatch(files['README.md'],/raw\.githubusercontent\.com/);
  for(const name of c.widgets){
    assert.ok(files['README.md'].includes(`./assets/${name}.svg`));
    assert.match(files[`assets/${name}.svg`],/^<svg/);
  }
  assert.match(files['assets/contact_card.svg'],/ALICE EXAMPLE/);
  assert.match(files['assets/hero.svg'],/#38bdf8/);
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
      'mdCustom', 'mdHint', 'mdOut', 'copyMd', 'dlMd', 'bundleStatus'].map(id => [id, { value: '', style: {} }])
  );
  elements.mdMode.value = 'raw';
  elements.mdBranch.value = 'main';
  const context = vm.createContext({
    $: id => elements[id], Pixel, configReady:true, D:{githubAvailable:true,contributionsAvailable:true},
    c: { user: 'alice', widgets: ['hero'], rowPlan: [1] },
    location: { hostname: 'alice.github.io', pathname: '/studio/' },
    genMarkdown: (c, opts) => Pixel.generateMarkdown(c, opts)
  });
  vm.runInContext(functions + '\nupdateMd();', context);
  assert.equal(elements.mdRepo.value, 'studio');
  assert.match(elements.mdOut.value, /alice\/studio\/main\/assets\/hero\.svg/);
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

test('editor restores a browser draft and exports the current changes', async () => {
  const html=fs.readFileSync(require.resolve('../docs/index.html'),'utf8');
  const script=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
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
    addEventListener(){}
    showModal(){this.open=true;}
    close(){this.open=false;}
  }
  const elements=new Map();
  const get=id=>{
    if(!elements.has(id)) elements.set(id,new Element());
    return elements.get(id);
  };
  get('mdMode').value='rel';get('mdBranch').value='main';
  const draft={...config,user:'alice',name:'Alice',widgets:['hero','contact_card'],rowPlan:[1,1]};
  const storage=new Map([['profile-studio-v2-draft',JSON.stringify(draft)]]);
  const document={
    getElementById:get,querySelectorAll:()=>[],querySelector:()=>null,
    createElement:()=>new Element(),createDocumentFragment:()=>new Element(),documentElement:new Element()
  };
  const fetch=async url=>({ok:true,json:async()=>{
    if(url.startsWith('config.json')) return config;
    if(url.includes('/repos?')) return [];
    return {login:'alice',public_repos:0,followers:0};
  }});
  const context=vm.createContext({
    document,Pixel,fetch,Image:Element,location:{hostname:'localhost',pathname:'/'},
    localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
    setInterval(){},setTimeout(){},clearTimeout(){},TextEncoder,Blob,console
  });
  await vm.runInContext(script,context);
  assert.equal(vm.runInContext('c.name',context),'Alice');
  vm.runInContext("c.name='Updated Alice';draw(false);openMd();",context);
  assert.equal(JSON.parse(storage.get('profile-studio-v2-draft')).name,'Updated Alice');
  assert.match(get('mdOut').value,/\.\/assets\/contact_card\.svg/);
  const files=readStoredZip(vm.runInContext('Pixel.generateProfileBundle(c,D)',context));
  assert.equal(JSON.parse(files['docs/config.json']).name,'Updated Alice');
  assert.match(files['assets/contact_card.svg'],/UPDATED ALICE/);
});
