const cities = [
  ["哈尔滨",126.64,45.76,"战略能力","以高端装备工程研发为基础，参与研发验证和专业服务。"],
  ["长春",125.32,43.90,"整机应用","以整车制造与精密光电能力为基础，连接汽车产线需求、成像方法与现场验证。"],
  ["沈阳",123.43,41.80,"制造与装备","以装备集成能力连接生产工位、控制接口和运行维护。"],
  ["大连",121.61,38.91,"临港制造与开放","以临港制造、能源技术和专业服务连接沿海门户与内陆制造腹地。"]
];
const cityFacts = [
  [["产业基础","高端装备工程研发，相关团队参与航天研制。"],["走廊分工","参与研发验证与工程服务，为装备落地提供专业支持。"],["合作案例","哈尔滨与长春相关团队及区外单位共同参与实践二十六号卫星研制，卫星于2025年发射。"]],
  [["产业基础","整车制造、轨道客车与精密光电。"],["走廊分工","提供整机与产线应用场景，明确检测对象、生产节拍和厂内验收要求。"],["项目切口","长春的光电能力可参与零部件成像和标定，与沈阳的装备集成配合。"]],
  [["产业基础","工业母机、机器人、智能制造与航空配套。"],["走廊分工","把检测方法接入生产工位，处理工件定位、控制接口与运行维护。"],["合作案例","沈阳自动化所与大连化物所联合研制“原眼一号”智能透射电镜系统，已通过科技成果鉴定。"]],
  [["产业基础","临港制造、船舶海工、石化与能源技术。"],["走廊分工","以港口和专业服务连接内陆制造腹地，配合装备及能源项目的专业分工。"],["合作案例","大连化物所与沈阳自动化所联合研制“原眼一号”，将分析仪器能力与自动化控制结合。"]]
];
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const project = (lon,lat) => [525+(lon-126)*36+(lat-45)*12, 410-(lat-45)*38+(lon-126)*4];

function drawMap() {
  const ocean = ctx.createRadialGradient(510,430,30,510,430,640);
  ocean.addColorStop(0,"#194257");
  ocean.addColorStop(1,"#071625");
  ctx.globalAlpha = .23;
  ctx.fillStyle = ocean;
  ctx.globalAlpha = .28;
  ctx.fillRect(0,0,1000,720);
  ctx.globalAlpha = .44;

  ctx.globalAlpha = 1;
  ctx.strokeStyle = "#83c8e31c";
  ctx.lineWidth = 1;
  for (let lon=110;lon<=143;lon++) {
    ctx.beginPath();
    ctx.moveTo(...project(lon,30));
    ctx.lineTo(...project(lon,60));
    ctx.stroke();
  }
  for (let lat=30;lat<=60;lat++) {
    ctx.beginPath();
    ctx.moveTo(...project(103,lat));
    ctx.lineTo(...project(150,lat));
    ctx.stroke();
  }

  function paintProvince(rings, depth, color, edge) {
    ctx.beginPath();
    for (const ring of rings) {
      ring.forEach(([lon,lat],index) => {
        const [x,y] = project(lon,lat);
        if (index === 0) ctx.moveTo(x,y+depth);
        else ctx.lineTo(x,y+depth);
      });
      ctx.closePath();
    }
    ctx.fillStyle = color;
    ctx.strokeStyle = edge;
    ctx.fill("evenodd");
    ctx.stroke();
  }

  for (let depth=24;depth>0;depth-=6) {
    ctx.globalAlpha = .13;
    provinces.forEach(rings => paintProvince(rings,depth,"#0f3247","#204c62"));
  }
  ctx.globalAlpha = .40;
  const shades = ["#235268","#26576d","#2a6074"];
  provinces.forEach((rings,index) => paintProvince(rings,0,shades[index],"#74a9b8"));

  ctx.globalAlpha = 1;
  ctx.beginPath();
  cities.forEach(([,lon,lat],index) => {
    if (index === 0) ctx.moveTo(...project(lon,lat));
    else ctx.lineTo(...project(lon,lat));
  });
  ctx.strokeStyle = "#90edff";
  ctx.lineWidth = 4;
  ctx.shadowColor = "#49d9ff";
  ctx.shadowBlur = 18;
  ctx.stroke();
  ctx.shadowBlur = 0;
}
drawMap();

const controls = [];
function selectCity(index) {
  const [name,,,role,detail] = cities[index];
  document.querySelector("#name").textContent = name;
  document.querySelector("#role").textContent = role;
  document.querySelector("#detail").textContent = detail;
  const facts = document.querySelector("#city-facts");
  facts.replaceChildren();
  cityFacts[index].forEach(([label, value]) => {
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    facts.append(term, description);
  });
  controls.forEach(([button,city]) => button.setAttribute("aria-pressed", String(city === index)));
}
function addButton(parent,name,index) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = name;
  button.addEventListener("click", () => selectCity(index));
  parent.append(button);
  controls.push([button,index]);
  return button;
}
cities.forEach(([name,lon,lat],index) => {
  const [x,y] = project(lon,lat);
  const pin = addButton(document.querySelector("#pins"),name,index);
  pin.className = "pin";
  pin.style.left = x/10+"%";
  pin.style.top = y/7.2+"%";
  addButton(document.querySelector("#cities"),name,index);
});
selectCity(0);

const stories = [...document.querySelectorAll(".story")];
function showStory() {
  stories.forEach(story => { story.hidden = location.hash !== "#" + story.id; });
  const active = stories.find(story => !story.hidden);
  if (active) active.scrollIntoView({block:"start"});
}
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", () => {
    if (location.hash === link.hash) showStory();
  });
});
stories.forEach(story => story.querySelector(".close").addEventListener("click", () => {
  location.hash = "";
  document.querySelector(".atlas").scrollIntoView();
}));
window.addEventListener("hashchange",showStory);
showStory();

const layers = [
  { name:"四城总览", nodes:[] },
  { name:"汽车与智能装备", color:"#72e7ff", nodes:[["长春",125.32,43.90],["沈阳",123.43,41.80]], note:"长春提供整车产线和精密光电场景，沈阳参与工位集成。联合验证同时看缺陷识别、生产节拍与维护。" },
  { name:"绿色能源装备", color:"#9ff1b6", nodes:[["四平",124.37,43.17]], note:"以四平板式换热器为例。设备方、工程方和热用户先核对热源、工况与运行时间，再评估节能收益和维护成本。" },
  { name:"农业食品", color:"#ffcb84", nodes:[], note:"沿走廊组织加工与标准交付。根据具体产品核对原料、加工条件、质量标准和运输要求。地图沿轴提示协作范围。" },
  { name:"沿线配套", color:"#f9b6e1", nodes:[["四平",124.37,43.17],["鞍山",122.99,41.11],["营口",122.23,40.67]], note:"四平提供换热设备，鞍山提供材料配套，营口参与物流。三个节点按产品、工况和订单承担不同环节。" }
];
const layerBar = document.querySelector("#layers");
function showLayer(index) {
  const layer = layers[index];
  drawMap();
  const labels = document.querySelector("#node-labels");
  labels.replaceChildren();
  layerBar.querySelectorAll("button").forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  const note = document.querySelector("#layer-note");
  note.hidden = index === 0;
  document.querySelector("#city-detail").hidden = index !== 0;
  document.querySelector("#cities").hidden = index !== 0;
  document.querySelector("#pins").hidden = index !== 0;
  if (index === 0) return;
  note.replaceChildren();
  const title = document.createElement("h2");
  const detail = document.createElement("p");
  title.textContent = layer.name;
  detail.textContent = layer.note;
  const captions = ["", "汽车装配与智能工位", "板式换热设备", "粮食加工生产线", "集装箱联运与物流"];
  const figure = document.createElement("figure");
  figure.className = "layer-visual";
  const visual = document.createElement("div");
  visual.className = "layer-photo layer-photo-" + index;
  visual.setAttribute("role", "img");
  visual.setAttribute("aria-label", captions[index] + "场景示意");
  const caption = document.createElement("figcaption");
  caption.textContent = captions[index] + " · 场景示意";
  figure.append(visual, caption);
  note.append(title, figure, detail);

  const route = index === 3 ? cities.map(([name,lon,lat]) => [name,lon,lat]) : layer.nodes;
  ctx.strokeStyle = layer.color;
  ctx.fillStyle = layer.color;
  ctx.lineWidth = 8;
  ctx.beginPath();
  route.forEach(([,lon,lat],i) => {
    const [x,y] = project(lon,lat);
    if (i === 0) ctx.moveTo(x,y);
    else ctx.lineTo(x,y);
  });
  ctx.stroke();
  layer.nodes.forEach(([name,lon,lat],i) => {
    const [x,y] = project(lon,lat);
    ctx.beginPath();
    ctx.arc(x,y,9,0,Math.PI*2);
    ctx.fill();
    const label = document.createElement("span");
    label.className = "node-label";
    label.style.left = x/10+"%";
    label.style.top = y/7.2+"%";
    if (index === 4 && i === 2) label.classList.add("node-left");
    label.textContent = name;
    labels.append(label);
  });
}
layers.forEach(({name},i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = name;
  button.addEventListener("click", () => showLayer(i));
  layerBar.append(button);
});
showLayer(0);

stories.forEach(story => {
  const hotspots = [...story.querySelectorAll(".hotspot")];
  hotspots.forEach(button => button.addEventListener("click", () => {
    hotspots.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    story.querySelector(".hotspot-note").textContent = button.textContent + "｜" + button.dataset.note;
  }));
});
