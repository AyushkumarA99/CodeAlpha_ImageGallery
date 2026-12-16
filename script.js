/* Personal project by Ayush Kushwaha | 2026 */
const photos=[
{title:"Quiet Reflections",category:"nature",image:"photo-1470770841072-f978cf4d019e"},
{title:"Lines of Light",category:"architecture",image:"photo-1487958449943-2429e8be8625"},
{title:"Golden Hour",category:"people",image:"photo-1534528741775-53994a69daeb"},
{title:"Into the Wild",category:"nature",image:"photo-1441974231531-c6227db76b6e"},
{title:"City Geometry",category:"architecture",image:"photo-1511818966892-d7d671e672a2"},
{title:"Open Roads",category:"travel",image:"photo-1464822759023-fed622ff2c3b"},
{title:"A Human Story",category:"people",image:"photo-1500648767791-00dcc994a43e"},
{title:"Desert Dreams",category:"travel",image:"photo-1509316785289-025f5b846b35"},
{title:"Soft Wilderness",category:"nature",image:"photo-1470252649378-9c29740c9fa8"},
{title:"Modern Forms",category:"architecture",image:"photo-1511818966892-d7d671e672a2"},
{title:"Faraway Places",category:"travel",image:"photo-1500530855697-b586d89ba3ee"},
{title:"The Everyday",category:"people",image:"photo-1524504388940-b1c1722653e1"}
];
const imageUrl=(id,width=900)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const grid=document.getElementById("gallery-grid"),count=document.getElementById("visible-count");
const lightbox=document.getElementById("lightbox"),lightboxImage=document.getElementById("lightbox-image");
const lightboxTitle=document.getElementById("lightbox-title"),lightboxCounter=document.getElementById("lightbox-counter");
let activePhotos=[...photos],currentIndex=0,lastFocusedElement=null;
function renderGallery(category="all"){
 activePhotos=category==="all"?[...photos]:photos.filter(photo=>photo.category===category);
 count.textContent=activePhotos.length;
 grid.innerHTML=activePhotos.map((photo,index)=>`<article class="gallery-card" tabindex="0" role="button" aria-label="View ${photo.title}" data-index="${index}">
 <div class="card-image"><img src="${imageUrl(photo.image,700)}" alt="${photo.title}" loading="lazy"><span class="view-icon" aria-hidden="true">↗</span></div>
 <div class="card-meta"><div><h3 class="card-title">${photo.title}</h3><p class="card-category">${photo.category}</p></div><span class="card-index">${String(index+1).padStart(2,"0")}</span></div></article>`).join("");
 grid.querySelectorAll(".gallery-card").forEach(card=>{
  card.addEventListener("click",()=>openLightbox(Number(card.dataset.index)));
  card.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openLightbox(Number(card.dataset.index));}});
 });
}
function setActiveFilter(button){document.querySelectorAll(".filter-btn").forEach(btn=>{const selected=btn===button;btn.classList.toggle("active",selected);btn.setAttribute("aria-pressed",String(selected));});}
document.querySelectorAll(".filter-btn").forEach(button=>button.addEventListener("click",()=>{setActiveFilter(button);renderGallery(button.dataset.filter);}));
function openLightbox(index){currentIndex=index;lastFocusedElement=document.activeElement;updateLightbox();lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";document.getElementById("close-lightbox").focus();}
function updateLightbox(){const photo=activePhotos[currentIndex];lightboxImage.src=imageUrl(photo.image,1800);lightboxImage.alt=photo.title;lightboxTitle.textContent=`${photo.title} · ${photo.category}`;lightboxCounter.textContent=`${String(currentIndex+1).padStart(2,"0")} / ${String(activePhotos.length).padStart(2,"0")}`;}
function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");document.body.style.overflow="";if(lastFocusedElement)lastFocusedElement.focus();}
function showNext(step){currentIndex=(currentIndex+step+activePhotos.length)%activePhotos.length;updateLightbox();}
document.getElementById("close-lightbox").addEventListener("click",closeLightbox);
document.getElementById("prev-image").addEventListener("click",()=>showNext(-1));
document.getElementById("next-image").addEventListener("click",()=>showNext(1));
lightbox.addEventListener("click",event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener("keydown",event=>{if(!lightbox.classList.contains("open"))return;if(event.key==="Escape")closeLightbox();if(event.key==="ArrowRight")showNext(1);if(event.key==="ArrowLeft")showNext(-1);});
renderGallery();