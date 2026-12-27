const products = [
  {name:"Chocolate 80% cacau",categories:["Vegano"],photo:"dark",description:"Tablete de chocolate com alto teor de cacau."},
  {name:"Chocolate branco vegano",categories:["Vegano","Zero açúcar"],photo:"white",description:"Variedade de chocolate branco vegano da linha zero açúcar."},
  {name:"Chocolate ao leite 40% cacau",categories:["Com leite"],photo:"milk",description:"Chocolate ao leite com 40% de cacau."},
  {name:"Chocolate 70% cacau zero açúcar",categories:["Vegano","Zero açúcar"],photo:"dark",description:"Chocolate vegano de 70% cacau, com estévia e maltitol."},
  {name:"Chocolate ao leite de coco",categories:["Vegano","Zero açúcar"],photo:"white",description:"Variedade vegana de chocolate com leite de coco."},
  {name:"Nibs de cacau",categories:["Nibs"],photo:"nibs",description:"Fragmentos de amêndoas de cacau torradas."},
  {name:"Chocolate 70% cacau com nibs",categories:["Vegano"],photo:"dark",description:"Chocolate de 70% cacau com nibs adicionados."},
  {name:"Chocolate ao leite com castanhas",categories:["Com leite"],photo:"milk",description:"Variedade ao leite com pedaços de castanhas brasileiras."}
];
const grid = document.querySelector("#products");
const search = document.querySelector("#search");
const filters = [...document.querySelectorAll(".filter")];
const dialog = document.querySelector("#detail");
let category = "Todos";
const normalize = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function showDetails(product){
  document.querySelector("#detail-title").textContent=product.name;
  document.querySelector("#detail-category").textContent=product.categories.join(" · ");
  document.querySelector("#detail-description").textContent=product.description;
  const photo=document.querySelector("#detail-photo");
  photo.className="product-photo detail-photo photo-"+product.photo;
  photo.setAttribute("role","img");
  photo.setAttribute("aria-label","Fotografia ilustrativa da categoria de chocolate");
  dialog.showModal();
}
function render(){
  const query=normalize(search.value.trim());
  const visible=products.filter(p=>(category==="Todos"||p.categories.includes(category))&&normalize(p.name+" "+p.categories.join(" ")+" "+p.description).includes(query));
  grid.replaceChildren();
  document.querySelector("#results").textContent=visible.length+" "+(visible.length===1?"produto":"produtos");
  if(!visible.length){
    const empty=document.createElement("p");
    empty.className="no-results";
    empty.textContent="Nenhum produto encontrado. Experimente outra busca ou categoria.";
    grid.append(empty);
    return;
  }
  for(const product of visible){
    const card=document.createElement("article");
    card.className="product";
    card.innerHTML='<div class="product-photo" role="img" aria-label="Fotografia ilustrativa de chocolate"></div><div class="product-copy"><p class="product-type"></p><h3></h3><p class="description"></p><button type="button" class="details-button">Ver detalhes</button></div>';
    card.querySelector(".product-photo").classList.add("photo-"+product.photo);
    card.querySelector(".product-type").textContent=product.categories.join(" · ");
    card.querySelector("h3").textContent=product.name;
    card.querySelector(".description").textContent=product.description;
    const button=card.querySelector("button");
    button.setAttribute("aria-label","Ver detalhes de "+product.name);
    button.addEventListener("click",()=>showDetails(product));
    grid.append(card);
  }
}
filters.forEach(button=>button.addEventListener("click",()=>{
  category=button.dataset.category;
  filters.forEach(item=>{
    const active=item===button;
    item.classList.toggle("active",active);
    item.setAttribute("aria-pressed",String(active));
  });
  render();
}));
search.addEventListener("input",render);
document.querySelector(".close").addEventListener("click",()=>dialog.close());
document.querySelector("#back").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
render();
