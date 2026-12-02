const drinks={
 matcha:{name:"Matcha Ritual",subtitle:"FIND YOUR GREEN MOMENT.",desc:"A little calm in a cup. Ceremonial matcha, softly whisked and poured over creamy oat milk. Your moment, made beautifully.",price:6.25,category:"matcha"},
 caramel:{name:"Caramel Cloud",subtitle:"SWEET MEETS BOLD.",desc:"A cloud of silky caramel, rich espresso and cold milk. A little indulgence, made for the everyday.",price:6.50,category:"coffee"},
 strawberry:{name:"Strawberry Crush",subtitle:"FALL FOR THE FLAVOUR.",desc:"Bright strawberries, a creamy finish and just the right amount of sweetness. A little sunshine in every sip.",price:6.75,category:"fruit"},
 mango:{name:"Mango Sunrise",subtitle:"GOLDEN HOUR, IN A CUP.",desc:"Juicy mango meets a smooth, chilled blend. Golden, bright and ready to make your day.",price:6.50,category:"fruit"},
 berry:{name:"Berry Dream",subtitle:"A LITTLE BIT BERRY.",desc:"A dreamy blend of ripe berries and creamy goodness. Tart, sweet and wonderfully refreshing.",price:6.50,category:"fruit"},
 mocha:{name:"Midnight Mocha",subtitle:"DARK, RICH, UNAPOLOGETIC.",desc:"Deep cocoa, a bold espresso kick and a silky finish. Your after-hours kind of ritual.",price:6.75,category:"coffee"}
};
let current="matcha",cart=0,toastTimer;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>"$"+n.toFixed(2);
function extrasTotal(){return $$(".extra:checked").reduce((n,x)=>n+Number(x.dataset.add),0)}
function total(){return drinks[current].price+Number($("#sizeOptions .selected").dataset.add||0)+extrasTotal()}
function updateTotal(){$("#totalPrice").textContent=money(total())}
function chooseFlavor(key){
 current=key;const d=drinks[key],hero=$("#home");
 hero.className="hero flavor-"+key;
 $("#heroTitle").textContent=d.name;$("#heroSubtitle").textContent=d.subtitle;$("#heroDescription").textContent=d.desc;
 $("#heroPrice").textContent=money(d.price);$("#heroCup").setAttribute("aria-label",d.name+" drink");
 $$(".flavor-dot").forEach(b=>b.classList.toggle("active",b.dataset.flavor===key));
 const index=Object.keys(drinks).indexOf(key)+1;$(".product-caption span").textContent=String(index).padStart(2,"0")+" / 06";
 updateTotal();
}
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2400)}
$$(".flavor-dot").forEach(b=>b.addEventListener("click",()=>chooseFlavor(b.dataset.flavor)));
$$("[data-size]").forEach(b=>b.addEventListener("click",()=>{$$("#sizeOptions button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");updateTotal()}));
[["iceOptions","ice"],["sweetOptions","sweet"]].forEach(([id])=>{$$("#"+id+" button").forEach(b=>b.addEventListener("click",()=>{$$("#"+id+" button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected")}))});
$$(".extra").forEach(x=>x.addEventListener("change",updateTotal));
$("#addToBag").addEventListener("click",()=>{cart++;$("#cartCount").textContent=cart;toast(drinks[current].name+" added to your bag · "+money(total()))});
$("#cartButton").addEventListener("click",()=>toast(cart?`Your bag has ${cart} ${cart===1?"drink":"drinks"}. Checkout is a demo in this preview.`:"Your bag is waiting for something delicious."));
$$(".filter").forEach(b=>b.addEventListener("click",()=>{$$(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");const f=b.dataset.filter;$$(".menu-card").forEach(card=>card.hidden=!(f==="all"||card.dataset.category===f))}));
$$("[data-order]").forEach(b=>b.addEventListener("click",()=>{chooseFlavor(b.dataset.order);window.scrollTo({top:0,behavior:"smooth"});toast("Your drink is ready to customise.")}));
$("#milk").addEventListener("change",()=>toast($("#milk").value+" selected"));
