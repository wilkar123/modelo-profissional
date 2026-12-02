// ===== LÓGICA DO SITE =====
// 1) WHATSAPP: troque o número abaixo (com código do país, sem + nem espaços)
// 2) GALERIA: lista G (nome e cor de cada imagem)
// 3) CATÁLOGO: listas C (categorias) e P (produtos)

var WA="000900000000";
function wl(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
document.getElementById("wa").href=wl("Olá! Vim pelo site e gostava de falar convosco.");

var G=[["Projeto 1","#3046e8"],["Projeto 2","#e08a1e"],["Projeto 3","#0e1a2b"],["Projeto 4","#1faa59"],["Projeto 5","#8b3fd1"],["Projeto 6","#d6336c"],["Projeto 7","#0f8b8d"],["Projeto 8","#5b6678"]];
var gal=document.getElementById("gal"),dlg=document.getElementById("dlg");
G.forEach(function(g){var b=document.createElement("button");b.style.background=g[1];b.textContent=g[0];
b.onclick=function(){document.getElementById("big").style.background=g[1];document.getElementById("capt").textContent=g[0];dlg.showModal()};gal.appendChild(b)});
document.getElementById("x").onclick=function(){dlg.close()};
dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});

var C=["Todos","Categoria A","Categoria B","Categoria C"];
var P=[["Produto exemplo 1","Categoria A","A partir de 00 mil","#3046e8"],["Produto exemplo 2","Categoria A","A partir de 00 mil","#e08a1e"],["Serviço exemplo 3","Categoria B","Sob consulta","#1faa59"],["Serviço exemplo 4","Categoria B","A partir de 00 mil","#8b3fd1"],["Produto exemplo 5","Categoria C","A partir de 00 mil","#0f8b8d"],["Serviço exemplo 6","Categoria C","Sob consulta","#d6336c"]];
var tabs=document.getElementById("tabs"),items=document.getElementById("items");
function draw(cat){
 tabs.innerHTML="";items.innerHTML="";
 C.forEach(function(c){var b=document.createElement("button");b.textContent=c;if(c===cat)b.className="on";b.onclick=function(){draw(c)};tabs.appendChild(b)});
 P.filter(function(p){return cat==="Todos"||p[1]===cat}).forEach(function(p){
  var d=document.createElement("div");d.className="card item";
  d.innerHTML='<div class="thumb" style="background:'+p[3]+'"></div><div><h3></h3><p></p></div><div class="price"></div><a class="btn wa" target="_blank" rel="noopener">Pedir no WhatsApp</a>';
  d.querySelector("h3").textContent=p[0];d.querySelector("p").textContent=p[1];d.querySelector(".price").textContent=p[2];
  d.querySelector("a").href=wl("Olá! Gostava de saber mais sobre: "+p[0]);
  items.appendChild(d)});
}
draw("Todos");

document.getElementById("f").addEventListener("submit",function(e){
 e.preventDefault();var f=e.target,er=document.getElementById("err"),ok=document.getElementById("ok");
 ok.style.display="none";
 if(!f.nome.value.trim()||!f.tel.value.trim()||!f.msg.value.trim()){er.textContent="Preencha o nome, o telefone e a mensagem.";return}
 if(f.email.value&&!/^\S+@\S+\.\S+$/.test(f.email.value)){er.textContent="O email não parece estar certo. Confirme e tente de novo.";return}
 er.textContent="";
 var t="Olá! Sou "+f.nome.value.trim()+" ("+f.tel.value.trim()+(f.email.value?", "+f.email.value.trim():"")+").\nAssunto: "+f.assunto.value+"\n"+f.msg.value.trim();
 ok.style.display="block";window.open(wl(t),"_blank","noopener");
});

var pages=["inicio","sobre","catalogo","contacto"];
function route(){
 var h=location.hash.slice(1);if(pages.indexOf(h)<0)h="inicio";
 pages.forEach(function(p){document.getElementById("p-"+p).classList.toggle("on",p===h)});
 document.querySelectorAll("nav a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+h)});
 window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);route();
