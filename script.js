const WHATSAPP_NUMBER = "917374014310";
let products = [
  {id:1,name:"Pastel Crochet Bouquet",category:"Bouquets",price:"From ₹499",tag:"BESTSELLER",desc:"A forever-fresh bouquet, carefully crocheted by hand. Choose your favorite flower and yarn shades.",image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80"},
  {id:2,name:"Sunflower Stick",category:"Bouquets",price:"From ₹199",tag:"HANDMADE",desc:"A cheerful little sunflower made to brighten someone's day.",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=80"},
  {id:3,name:"Mini Flower Keychain",category:"Accessories",price:"From ₹149",tag:"LITTLE GIFT",desc:"A tiny handmade flower charm for your keys, bag or everyday essentials.",image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=800&q=80"},
  {id:4,name:"Personalized Memory Hoop",category:"Keepsakes",price:"From ₹599",tag:"PERSONALIZED",desc:"A thoughtful keepsake with names, dates or a little message stitched with care.",image:"https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80"},
  {id:5,name:"Crochet Tulip",category:"Bouquets",price:"From ₹179",tag:"CUSTOM COLORS",desc:"A sweet single tulip or a bunch in the colors you love.",image:"https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=80"},
  {id:6,name:"Scrunchie Set",category:"Accessories",price:"From ₹199",tag:"EVERYDAY LOVE",desc:"Soft handmade crochet scrunchies. Ask us about available shades.",image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80"},
  {id:7,name:"Handmade Gift Hamper",category:"Gifts",price:"Custom pricing",tag:"MADE TO ORDER",desc:"A curated box of handmade goodies, personalized for your special occasion.",image:"https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=80"},
  {id:8,name:"Mini Bouquet",category:"Bouquets",price:"From ₹299",tag:"GIFT FAVORITE",desc:"A petite bouquet with a whole lot of love. Perfect for little celebrations.",image:"https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80"}
];
let selectedCategory="All";
let bag=[];
const supabaseClient = (window.SHOPGUNA_SUPABASE_URL && !window.SHOPGUNA_SUPABASE_URL.startsWith("YOUR_") && window.SHOPGUNA_SUPABASE_ANON_KEY && !window.SHOPGUNA_SUPABASE_ANON_KEY.startsWith("YOUR_"))
  ? window.supabase.createClient(window.SHOPGUNA_SUPABASE_URL, window.SHOPGUNA_SUPABASE_ANON_KEY) : null;
async function loadPublishedProducts(){
  if(!supabaseClient) return;
  const {data,error}=await supabaseClient.from('products').select('*').eq('is_published',true).order('created_at',{ascending:false});
  if(!error && data){
    products=data.map(p=>({id:p.id,name:p.name,category:p.category,price:p.price_label || (p.price ? `₹${p.price}` : 'Ask for price'),tag:p.tag || 'HANDMADE',desc:p.description || '',image:p.image_url || '',variants:p.variants || [],stock:p.stock ?? 0}));
    renderProducts();
  }
}
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
function wa(message){window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");}
function renderProducts(){
 const q=$("#searchInput").value.toLowerCase();
 const filtered=products.filter(p=>(selectedCategory==="All"||p.category===selectedCategory)&&(`${p.name} ${p.category} ${p.desc}`).toLowerCase().includes(q));
 $("#productGrid").innerHTML=filtered.map(p=>`<article class="product-card" data-id="${p.id}"><div class="product-image"><img loading="lazy" src="${p.image}" alt="${p.name}"><span class="product-tag">${p.tag}</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.category}</p><div class="product-bottom"><b>${p.price}</b><button class="add-small" data-add="${p.id}">+ Add to bag</button></div></div></article>`).join("");
 $("#emptyState").hidden=filtered.length>0;
}
function updateBag(){
 const count=bag.reduce((n,i)=>n+i.qty,0);
 $("#bagCount").textContent=count;$("#mobileBagCount").textContent=count;
 $("#bagItems").innerHTML=bag.length?bag.map(i=>`<div class="bag-row"><div><b>${i.name}</b><small>${i.variant ? i.variant+" · " : ""}${i.price}</small></div><div class="qty-controls"><button data-qty="${i.id}" data-change="-1">−</button><span>${i.qty}</span><button data-qty="${i.id}" data-change="1">+</button></div></div>`).join(""):'<p class="bag-empty">Your bag is waiting for something lovely. ♡</p>';
}
function addToBag(id,variant=""){const p=products.find(x=>String(x.id)===String(id));if(!p)return;const key=`${id}::${variant}`;const item=bag.find(x=>x.key===key);if(item)item.qty++;else bag.push({...p,key,variant,qty:1});updateBag();}
function openBag(){$("#overlay").classList.add("show");$("#bagDrawer").classList.add("open");document.body.classList.add("no-scroll")}
function closeBag(){$("#overlay").classList.remove("show");$("#bagDrawer").classList.remove("open");document.body.classList.remove("no-scroll")}
function showProduct(id){const p=products.find(x=>String(x.id)===String(id));$("#modalContent").innerHTML=`<div class="modal-layout"><img src="${p.image}" alt="${p.name}"><div><p class="eyebrow">${p.category.toUpperCase()}</p><h2>${p.name}</h2><p class="modal-price">${p.price}</p><p>${p.desc}</p>${p.variants?.length ? `<label for="productVariant">Choose variant</label><select id="productVariant">${p.variants.map(v=>`<option>${typeof v === "string" ? v : v.name}</option>`).join("")}</select>` : ""}<p>Each piece is handmade to order. Final pricing and delivery timeline will be confirmed on WhatsApp.</p><div class="modal-actions"><button class="btn btn-dark" id="modalAdd">Add to Inquiry Bag</button><button class="btn btn-light" id="modalAsk">Ask on WhatsApp ↗</button></div></div></div>`;
 $("#productModal").classList.add("show");$("#overlay").classList.add("show");document.body.classList.add("no-scroll");
 $("#modalAdd").onclick=()=>{addToBag(id,$("#productVariant")?.value || "");$("#productModal").classList.remove("show");closeBag();openBag()};
 $("#modalAsk").onclick=()=>wa(`Hi GUNA! I'm interested in ${p.name} (${p.price}). Please share details, customization options and delivery time.`);
}
$("#productGrid").addEventListener("click",e=>{const add=e.target.closest("[data-add]");if(add){e.stopPropagation();addToBag(add.dataset.add);add.textContent="Added ✓";setTimeout(()=>add.textContent="+ Add to bag",1000);return;}const card=e.target.closest(".product-card");if(card)showProduct(card.dataset.id);});
$("#categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;selectedCategory=b.dataset.category;$$(".category").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("#searchInput").addEventListener("input",renderProducts);
$("#openBag").onclick=openBag;$("#mobileBag").onclick=openBag;$("#closeBag").onclick=closeBag;$("#overlay").onclick=()=>{closeBag();$("#productModal").classList.remove("show");document.body.classList.remove("no-scroll")};
$("#closeModal").onclick=()=>{$("#productModal").classList.remove("show");$("#overlay").classList.remove("show");document.body.classList.remove("no-scroll")};
$("#bagItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(!b)return;const id=b.dataset.qty,item=bag.find(x=>String(x.id)===String(id));item.qty+=Number(b.dataset.change);if(item.qty<=0)bag=bag.filter(x=>String(x.id)!==String(id));updateBag();});
$("#sendBag").onclick=async()=>{if(!bag.length){wa("Hi GUNA! I'd love to know more about your handmade collection.");return;}const lines=bag.map(i=>`• ${i.name}${i.variant ? ` — ${i.variant}` : ""} × ${i.qty} (${i.price})`).join("\n");
 const message=`Hi GUNA! I'd like to enquire about these creations:\n${lines}\n\nPlease share availability, final pricing and delivery details.`;
 if(supabaseClient){try{await supabaseClient.from('orders').insert({customer_name:'Website enquiry',status:'new',source:'website',items:bag.map(i=>({product_id:i.id,name:i.name,variant:i.variant || null,quantity:i.qty,price_label:i.price})),notes:message});}catch(err){console.warn('Order record could not be saved',err);}}
 wa(message);};
let chosenColor="Soft Blush Pink";
$$(".swatch").forEach(b=>b.onclick=()=>{$$(".swatch").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");chosenColor=b.dataset.color;$("#previewColor").textContent=`Mood: ${chosenColor}`;});
$("#creationType").onchange=e=>$("#previewTitle").textContent=e.target.value;
$("#occasion").onchange=e=>$("#previewOccasion").textContent=`For ${e.target.value}`;
$("#customForm").onsubmit=e=>{e.preventDefault();wa(`Hi GUNA! I'd love to customize a gift.\nColor mood: ${chosenColor}\nCreation: ${$("#creationType").value}\nOccasion: ${$("#occasion").value}\nName / Date / Note: ${$("#customNote").value||"Not decided yet"}\n\nPlease guide me with options and pricing.`)};
$("#bulkLink").onclick=e=>{e.preventDefault();wa("Hi GUNA! I'd like to enquire about bulk/event gifting. Please share options, pricing and timelines.")};
$("#footerWhatsApp").onclick=e=>{e.preventDefault();wa("Hi GUNA! I'd love to know more about your handmade collection.")};
$("#year").textContent=new Date().getFullYear();
renderProducts();updateBag();loadPublishedProducts();