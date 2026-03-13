/* =========================
   DADOS DOS LUGARES
========================= */

const places = [
{
title:"Primeiro Encontro",
date:"Nosso primeiro encontro ❤️",
story:"Foi aqui que tudo começou. Um encontro simples que mudou completamente o rumo da minha vida.",
mapLink:"https://maps.app.goo.gl/y74k5KzhHvshBp3y5",
photo:"assets/photos/date.jpg",
x:32,
y:45
},

{
title:"Primeiro Beijo",
date:"O momento que o mundo parou 💋",
story:"Aqui aconteceu nosso primeiro beijo. Foi quando percebi que você era especial.",
mapLink:"https://maps.app.goo.gl/FKbakMuU8g1XWQXYA",
photo:"assets/photos/kiss.jpg",
x:48,
y:52
},

{
title:"Pedido de Namoro",
date:"O início oficial de nós dois 💍",
story:"Nesse lugar fiz o pedido que mudou nossa história para sempre.",
mapLink:"https://maps.app.goo.gl/tUq6sTmdXuiVwSHn9",
photo:"assets/photos/asking.jpeg",
x:60,
y:40
},

{
title:"Primeira Viagem",
date:"Nossa primeira aventura ✈️",
story:"Nossa primeira viagem como namorados. Descobrimos que o melhor destino é sempre estar juntos.",
mapLink:"https://maps.app.goo.gl/QPA1QYsrcE69rwJN9",
photo:"assets/photos/trip.jpg",
x:20,
y:70
}
];


/* =========================
   ELEMENTOS DOM
========================= */

const pinsContainer = document.getElementById("pins");

const modal = document.getElementById("modal");
const closeModalBtn = document.getElementById("closeModal");

const titleEl = document.getElementById("locationTitle");
const dateEl = document.getElementById("locationDate");
const storyEl = document.getElementById("locationStory");
const photoEl = document.getElementById("locationPhoto");
const mapsLinkEl = document.getElementById("mapsLink");

const timelineList = document.getElementById("timelineList");


/* =========================
   CRIAR PINS NO MAPA
========================= */

function createPins(){

places.forEach((place,index)=>{

const pin = document.createElement("div");

pin.classList.add("pin");

pin.style.left = `${place.x}%`;
pin.style.top = `${place.y}%`;

pin.dataset.index = index;

pin.addEventListener("click",()=>openModal(place));

pinsContainer.appendChild(pin);

});

}


/* =========================
   ABRIR MODAL
========================= */

function openModal(place){

titleEl.textContent = place.title;
dateEl.textContent = place.date;
storyEl.textContent = place.story;

photoEl.src = place.photo;
photoEl.alt = place.title;

mapsLinkEl.href = place.mapLink;

modal.classList.remove("hidden");

}


/* =========================
   FECHAR MODAL
========================= */

function closeModal(){

modal.classList.add("hidden");

}

closeModalBtn.addEventListener("click",closeModal);

modal.addEventListener("click",(e)=>{

if(e.target === modal){
closeModal();
}

});


/* =========================
   GERAR TIMELINE
========================= */

function generateTimeline(){

if(!timelineList) return;

places.forEach(place=>{

const li = document.createElement("li");

li.textContent = place.title;

li.addEventListener("click",()=>openModal(place));

timelineList.appendChild(li);

});

}


/* =========================
   INICIALIZAÇÃO
========================= */

function init(){

createPins();
generateTimeline();

}

init();
