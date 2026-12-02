const drinks={
matcha:{name:"Matcha Ritual",tag:"FIND YOUR GREEN MOMENT.",desc:"Ceremonial-grade Uji matcha whisked to a silky foam, poured over cold milk and crowned with matcha cream.",price:6.25,water:"MATCHA",type:"ICED MATCHA LATTE"},
caramel:{name:"Caramel Cloud",tag:"SWEET MEETS BOLD.",desc:"A golden swirl of caramel, espresso and silky cold foam. A little sweet, a little bold, always a good idea.",price:6.50,water:"CARAMEL",type:"ICED CARAMEL LATTE"},
strawberry:{name:"Strawberry Crush",tag:"FALL FOR THE FLAVOUR.",desc:"Fresh strawberry, creamy milk and a bright berry finish. Made to bring a little colour to your day.",price:6.75,water:"STRAWBERRY",type:"STRAWBERRY CREAM"},
mango:{name:"Mango Sunrise",tag:"GOLDEN HOUR, IN A CUP.",desc:"Sun-ripened mango blended into a bright, smooth and refreshing little moment.",price:6.50,water:"MANGO",type:"MANGO ICED LATTE"},
berry:{name:"Berry Dream",tag:"SKIP INTO SOMETHING DREAMY.",desc:"A dreamy mix of berries, silky cream and a little sweet magic in every sip.",price:6.50,water:"BERRY",type:"ICED BERRY LATTE"},
mocha:{name:"Midnight Mocha",tag:"DARK, RICH, UNAPOLOGETIC.",desc:"Deep chocolate, bold espresso and a silky finish. Your after-hours kind of ritual.",price:6.75,water:"MOCHA",type:"ICED MOCHA"}
};
let current="matcha",qty=1,bag=0,toastTimer;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>"$"+n.toFixed(2);
function selectedPrice(){let sum=drinks[current].price;const size=$("#sizes .chosen");sum+=Number(size?.dataset.price||0);$$(".check input:checked").forEach(x=>sum+=Number(x.dataset.price));return sum}
function updatePrice(){$("#total").textContent=fmt(selectedPrice()*qty)}
function showToast(s){let t=$("#toast");t.textContent=s;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2300)}
function choose(id){
 current=id;let d=drinks[id],hero=$("#home"),img=$("#drinkImage");
 hero.className="hero flavor-"+id;
 $("#drinkName").textContent=d.name;$("#tagline").textContent=d.tag;$("#description").textContent=d.desc;$("#basePrice").textContent=fmt(d.price);$("#watermark").textContent=d.water;
 $(".eyebrow").innerHTML=`<b>${String(Object.keys(drinks).indexOf(id)+1).padStart(2,"0")}</b><i></i> ${d.type}`;
 img.style.opacity="0";setTimeout(()=>{img.src=`assets/${id}.png`;img.style.animation="none";void img.offsetWidth;img.style.animation="drink-in .65s cubic-bezier(.2,.8,.2,1) both";img.style.opacity="1"},120);
 $$(".flavor").forEach(b=>b.classList.toggle("active",b.dataset.id===id));
 $("#slideNo").textContent=String(Object.keys(drinks).indexOf(id)+1).padStart(2,"0");
 updatePrice();
}
$$(".flavor").forEach(b=>b.addEventListener("click",()=>choose(b.dataset.id)));
function setupChoices(id){$$("#"+id+" button").forEach(b=>b.addEventListener("click",()=>{$$("#"+id+" button").forEach(x=>x.classList.remove("chosen"));b.classList.add("chosen");updatePrice()}))}
["sizes","milks","sweet","ice"].forEach(setupChoices);
$$(".check input").forEach(x=>x.addEventListener("change",updatePrice));
$("#minus").onclick=()=>{qty=Math.max(1,qty-1);$("#qty").textContent=qty;updatePrice()};
$("#plus").onclick=()=>{qty=Math.min(20,qty+1);$("#qty").textContent=qty;updatePrice()};
$("#add").onclick=()=>{bag+=qty;$("#bagCount").textContent=bag;showToast(`${qty} × ${drinks[current].name} added · ${fmt(selectedPrice()*qty)}`)};
$("#orderNow").onclick=()=>showToast(bag?`Your bag contains ${bag} drink(s). Checkout preview only.`:"Choose a drink and make it yours.");
$("#prev").onclick=()=>step(-1);$("#next").onclick=()=>step(1);
function step(dir){let ids=Object.keys(drinks),i=(ids.indexOf(current)+dir+ids.length)%ids.length;choose(ids[i])}
$$(".filters button").forEach(b=>b.onclick=()=>{$$(".filters button").forEach(x=>x.classList.remove("active"));b.classList.add("active");$$(".menu-card").forEach(c=>c.hidden=!(b.dataset.filter==="all"||c.dataset.category===b.dataset.filter))});
$$("[data-pick]").forEach(b=>b.onclick=()=>{choose(b.dataset.pick);window.scrollTo({top:0,behavior:"smooth"})});
let startX=0;$("#home").addEventListener("touchstart",e=>startX=e.touches[0].clientX,{passive:true});$("#home").addEventListener("touchend",e=>{let dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>65)step(dx<0?1:-1)},{passive:true});
