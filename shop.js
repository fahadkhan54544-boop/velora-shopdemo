/* Virsa-e-Saleem: professional wording + cart */
(function(){
'use strict';
var KEY='virsa_cart_v1';
var cart=[];
try{cart=JSON.parse(localStorage.getItem(KEY)||'[]');if(!Array.isArray(cart))cart=[];}catch(e){cart=[];}
function save(){try{localStorage.setItem(KEY,JSON.stringify(cart));}catch(e){}}
function count(){return cart.reduce(function(s,i){return s+(i.qty||1);},0);}
var style=document.createElement('style');
style.textContent='#vs-cart-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:999px;background:rgba(215,221,227,.14);border:1px solid rgba(215,221,227,.45);color:#eef2f5;cursor:pointer;font-size:20px;line-height:1;padding:0}#vs-cart-btn:hover{background:rgba(215,221,227,.28)}#vs-cart-badge{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#e8edf1;color:#14181c;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;box-sizing:border-box}.vs-add{display:block;width:calc(100% - 24px);margin:12px;padding:12px 16px;border:0;border-radius:999px;background:#d7dde3;color:#14181c;font-weight:800;font-size:15px;cursor:pointer}.vs-add:hover{background:#fff}.vs-add:active{transform:scale(.98)}#vs-overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9998;display:none}#vs-drawer{position:fixed;top:0;right:0;height:100dvh;width:min(400px,92vw);background:#171b1f;color:#eef2f5;z-index:9999;transform:translateX(105%);transition:transform .28s ease;display:flex;flex-direction:column;box-shadow:-12px 0 40px rgba(0,0,0,.5)}#vs-drawer.open{transform:none}.vs-head{display:flex;align-items:center;justify-content:space-between;padding:18px;border-bottom:1px solid rgba(255,255,255,.12)}.vs-head h2{margin:0;font-size:20px}.vs-close{background:none;border:0;color:#eef2f5;font-size:26px;cursor:pointer;line-height:1}.vs-items{overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px}.vs-item{display:flex;gap:12px;background:#20262c;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:10px}.vs-item img{width:72px;height:86px;object-fit:cover;border-radius:10px;background:#2a3138}.vs-item h3{margin:2px 0 10px;font-size:15px;line-height:1.35}.vs-qty{display:inline-flex;align-items:center;gap:10px}.vs-qty button{width:30px;height:30px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:#2a3138;color:#fff;font-size:17px;cursor:pointer}.vs-remove{margin-left:12px;background:none;border:0;color:#c7d0d8;text-decoration:underline;cursor:pointer;font-size:14px}.vs-empty{padding:28px 18px;text-align:center;color:#c7d0d8;line-height:1.6}.vs-note{padding:14px 18px;border-top:1px solid rgba(255,255,255,.12);color:#c7d0d8;font-size:14px;line-height:1.5}';
document.head.appendChild(style);
var root=document.createElement('div');root.id='vs-cart-root';
root.innerHTML='<div id="vs-overlay"></div><aside id="vs-drawer" aria-label="Shopping cart"><div class="vs-head"><h2>Your Cart</h2><button class="vs-close" aria-label="Close cart">&times;</button></div><div class="vs-items"></div><div class="vs-note">Your selected articles are saved on this device.</div></aside>';
document.body.appendChild(root);
var drawer=root.querySelector('#vs-drawer'),overlay=root.querySelector('#vs-overlay'),itemsBox=root.querySelector('.vs-items');
function openCart(){render();drawer.classList.add('open');overlay.style.display='block';}
function closeCart(){drawer.classList.remove('open');overlay.style.display='none';}
overlay.addEventListener('click',closeCart);
root.querySelector('.vs-close').addEventListener('click',closeCart);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeCart();});
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function render(){
 var b=document.getElementById('vs-cart-badge');if(b)b.textContent=count();
 if(!cart.length){itemsBox.innerHTML='<div class="vs-empty">Your cart is empty.<br>Add an article to see it here.</div>';return;}
 itemsBox.innerHTML=cart.map(function(i,idx){return '<div class="vs-item"><img src="'+esc(i.img)+'" alt="'+esc(i.name)+'"><div><h3>'+esc(i.name)+'</h3><span class="vs-qty"><button data-a="dec" data-i="'+idx+'" aria-label="Decrease quantity">&minus;</button><strong>'+i.qty+'</strong><button data-a="inc" data-i="'+idx+'" aria-label="Increase quantity">+</button></span><button class="vs-remove" data-a="del" data-i="'+idx+'">Remove</button></div></div>';}).join('');
}
itemsBox.addEventListener('click',function(e){var btn=e.target.closest('button[data-a]');if(!btn)return;var i=+btn.getAttribute('data-i'),a=btn.getAttribute('data-a');if(!cart[i])return;if(a==='inc')cart[i].qty++;if(a==='dec'){cart[i].qty--;if(cart[i].qty<1)cart.splice(i,1);}if(a==='del')cart.splice(i,1);save();render();});
function addToCart(name,img){var found=null;cart.forEach(function(i){if(i.name===name&&i.img===img)found=i;});if(found)found.qty++;else cart.push({name:name,img:img,qty:1});save();render();openCart();}
var REPL=[
[/Hello! This is a sample preview\. Ask me about men[’']s unstitched suits, waistcoats, coats, shawls, sample prices, or ordering on WhatsApp\./gi,"Hello! Welcome to Virsa-e-Saleem. Ask me about men's unstitched suits, waistcoats, coats and shawls."],
[/Sample preview\s*·\s*men[’']s clothing only/gi,"Men's clothing only"],
[/men[’']s waistcoats\s*—\s*sample\/demo\./gi,"Elegant men's waistcoats for formal and festive occasions."],
[/men[’']s coats\s*—\s*sample\/demo\./gi,"Men's coats with a polished, tailored finish."],
[/,\s*sample demo style\./gi,'.'],
[/\s*—\s*sample preview/gi,''],
[/\s*—\s*preview\./gi,'.'],
[/\bsample\b/gi,''],[/\bdemo\b/gi,''],[/\bpreview\b/gi,'']
];
function cleanText(t){
 var out=t;
 REPL.forEach(function(r){out=out.replace(r[0],r[1]);});
 out=out.replace(/\s+([.,;:!?])/g,'$1').replace(/—\s*\./g,'.').replace(/·\s*·/g,'·').replace(/^\s*·\s*/,'').replace(/\s{2,}/g,' ');
 if(t.trim()&&!out.trim())out='';
 return out;
}
function smallest(list){return list.filter(function(el){return !Array.prototype.some.call(el.children,function(c){return list.indexOf(c)>-1;});});}
function clean(){
 document.title=cleanText(document.title);
 document.querySelectorAll('meta[name="description"],meta[property^="og:"]').forEach(function(m){var c=m.getAttribute('content');if(c)m.setAttribute('content',cleanText(c));});

 
 var cand=[];
 document.querySelectorAll('div,p,span,li,small,strong,em').forEach(function(el){
  if(el.closest('#vs-cart-root'))return;
  var t=(el.textContent||'').trim();
  if(t.length<70&&((/Rs\.?\s*[\d,]+/i.test(t)&&/sample/i.test(t))||/^(demo picture|sample|demo|sample preview)(\s*·\s*(sample|demo))?$/i.test(t)))cand.push(el);
 });
 smallest(cand).forEach(function(el){el.remove();});
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(n){
  var p=n.parentElement;if(!p||/SCRIPT|STYLE/.test(p.tagName)||p.closest('#vs-cart-root'))return;
  if(/sample|demo|preview/i.test(n.nodeValue)){var v=cleanText(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}
 });
 document.querySelectorAll('[alt],[title],[aria-label],[placeholder]').forEach(function(el){
  ['alt','title','aria-label','placeholder'].forEach(function(a){var v=el.getAttribute(a);if(v&&/sample|demo|preview/i.test(v))el.setAttribute(a,cleanText(v.replace(/^demo picture:\s*/i,'')));});
 });
}
function headerCart(){
 if(document.getElementById('vs-cart-btn'))return;
 var els=Array.prototype.slice.call(document.querySelectorAll('header *,body > * *'));
 var target=null;
 els.forEach(function(el){if((el.textContent||'').trim()==='SAMPLE PREVIEW'&&el.children.length===0)target=el;});
 if(!target)return;
 var btn=document.createElement('button');btn.id='vs-cart-btn';btn.type='button';btn.setAttribute('aria-label','Open cart');btn.title='Cart';
 btn.innerHTML='<span aria-hidden="true">&#128722;</span><span id="vs-cart-badge">'+count()+'</span>';
 btn.addEventListener('click',openCart);
 target.replaceWith(btn);
}
function addButtons(){
 document.querySelectorAll('article').forEach(function(card){
  if(card.querySelector('.vs-add'))return;
  var h=card.querySelector('h3,h2'),img=card.querySelector('img');
  if(!h||!img)return;
  var name=cleanText(h.textContent.trim());
  if(!name)return;
  var src=img.currentSrc||img.src;
  var btn=document.createElement('button');btn.type='button';btn.className='vs-add';btn.textContent='Add to Cart';btn.setAttribute('aria-label','Add '+name+' to cart');
  btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();addToCart(name,img.currentSrc||img.src||src);});
  card.appendChild(btn);
 });
}
var busy=false;
function apply(){if(busy)return;busy=true;try{clean();headerCart();addButtons();render();}finally{busy=false;}}
apply();
var timer=null;
new MutationObserver(function(){if(busy)return;clearTimeout(timer);timer=setTimeout(apply,60);}).observe(document.body,{childList:true,subtree:true,characterData:true});
window.addEventListener('hashchange',function(){setTimeout(apply,80);});
})();
(function(){function fix(){var b=document.getElementById('vs-cart-btn');if(!b){b=document.createElement('button');b.id='vs-cart-btn';b.type='button';b.setAttribute('aria-label','Open cart');b.title='Cart';var c=[];try{c=JSON.parse(localStorage.getItem('virsa_cart_v1')||'[]');}catch(e){}var n=Array.isArray(c)?c.reduce(function(s,i){return s+(i.qty||1);},0):0;b.innerHTML='<span aria-hidden="true">&#128722;</span><span id="vs-cart-badge">'+n+'</span>';b.addEventListener('click',function(){var d=document.getElementById('vs-drawer'),o=document.getElementById('vs-overlay');if(d)d.classList.add('open');if(o)o.style.display='block';});document.body.appendChild(b);}b.style.cssText='position:fixed;top:12px;right:12px;z-index:9997;width:46px;height:46px;border-radius:999px;background:#232a30;border:2px solid #454f58;color:#fff;cursor:pointer;font-size:21px;line-height:1;padding:0;box-shadow:0 4px 16px rgba(0,0,0,.28)';var badge=document.getElementById('vs-cart-badge');if(badge)badge.style.cssText='position:absolute;top:-7px;right:-7px;min-width:21px;height:21px;padding:0 5px;border-radius:999px;background:#fff;color:#14181c;border:2px solid #232a30;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;box-sizing:border-box';}fix();setTimeout(fix,300);setTimeout(fix,1200);})();
(function(){var box=document.querySelector('.vs-items');if(box){var d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML'),last=null;Object.defineProperty(box,'innerHTML',{configurable:true,get:function(){return d.get.call(box);},set:function(v){if(v===last)return;last=v;d.set.call(box,v);}});}var dr=document.getElementById('vs-drawer'),ov=document.getElementById('vs-overlay');if(dr)dr.style.zIndex='10002';if(ov)ov.style.zIndex='10001';var cl=document.querySelector('.vs-close');if(cl){cl.style.position='relative';cl.style.zIndex='2';cl.style.padding='6px 10px';}})();
(function(){function scan(){if(location.hash!=='#our-collection')return;var imgs=Array.prototype.slice.call(document.querySelectorAll('main img,body img')).filter(function(im){return !im.closest('header,footer,#vs-cart-root,article')&&im.getBoundingClientRect().width>120;});imgs.forEach(function(im,idx){if(im.dataset.vsDone)return;im.dataset.vsDone='1';var name='Virsa-e-Saleem Collection Article '+(idx+1);var btn=document.createElement('button');btn.type='button';btn.className='vs-add';btn.textContent='Add to Cart';btn.setAttribute('aria-label','Add '+name+' to cart');btn.addEventListener('click',function(){var art=document.querySelector('article[data-vs-src="'+CSS.escape(im.src)+'"]');if(!art){art=document.createElement('article');art.dataset.vsSrc=im.src;art.style.display='none';art.innerHTML='<h3>'+name+'</h3><img src="'+im.src+'" alt="'+name+'">';document.body.appendChild(art);}setTimeout(function(){var b=art.querySelector('.vs-add');if(b)b.click();},180);});im.insertAdjacentElement('afterend',btn);});}setInterval(scan,700);scan();})();

/* Virsa-e-Saleem PKR prices + Stripe checkout (links by price) */
(function(){
var LINKS={2990:'',3000:'',3500:'',3799:'',4000:'',4500:'',4799:'',4999:'',5499:'',6000:''};
function priceFor(n){n=(n||'').toLowerCase();
if(n.indexOf('imported wash')>-1)return 4999;
if(n.indexOf('italian check wool')>-1)return 5499;
if(n.indexOf('textured suiting')>-1)return 6000;
if(n.indexOf('waistcoat')>-1)return 4799;
if(n.indexOf('luxury merino')>-1)return 4500;
if(n.indexOf('black shawl')>-1)return 4000;
if(n.indexOf('khaki shawl')>-1)return 3500;
if(n.indexOf('grey wool shawl')>-1)return 3799;
if(n.indexOf('shawl')>-1)return 3000;
if(n.indexOf('wash and wear')>-1)return 2990;
return null;}
function fmt(p){return 'PKR '+p.toLocaleString('en-PK');}
var st=document.createElement('style');st.textContent='.vs-price{font-weight:700;font-size:1.05rem;margin:.35rem 0;color:#5b4636}.vs-stripe{display:inline-block;margin:.35rem .35rem .35rem 0;padding:.55rem 1rem;border-radius:999px;background:#635bff;color:#fff!important;text-decoration:none;font-weight:600}';document.head.appendChild(st);
function addPrice(card,name){var p=priceFor(name);if(!p||card.querySelector('.vs-price'))return;
var d=document.createElement('div');d.className='vs-price';d.textContent=fmt(p);
var btn=card.querySelector('.vs-add');if(btn)card.insertBefore(d,btn);else card.appendChild(d);
if(LINKS[p]){var a=document.createElement('a');a.className='vs-stripe';a.href=LINKS[p];a.target='_blank';a.rel='noopener';a.textContent='Buy / Checkout with Stripe';a.addEventListener('click',function(e){e.stopPropagation();});card.appendChild(a);}}
function scan(){document.querySelectorAll('article').forEach(function(c){var h=c.querySelector('h3,h2');if(h)addPrice(c,h.textContent.trim());});
document.querySelectorAll('[role="dialog"],dialog,.modal,.product-detail,.detail').forEach(function(c){var h=c.querySelector('h1,h2,h3');if(h)addPrice(c,h.textContent.trim());});}
var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(scan,80);}).observe(document.documentElement,{childList:true,subtree:true});
scan();setInterval(scan,1500);})();

/* Virsa functional fix 2026-12-27: prices everywhere, cart totals, WhatsApp, checkout placeholder */
(function(){var WA='923711957714';
function priceFor(n){n=(n||'').toLowerCase();if(n.indexOf('imported wash')>-1)return 4999;if(n.indexOf('italian')>-1)return 5499;if(n.indexOf('textured')>-1)return 6000;if(n.indexOf('waistcoat')>-1)return 4799;if(n.indexOf('merino')>-1)return 4500;if(n.indexOf('shawl')>-1){if(n.indexOf('black')>-1||n.indexOf('blue')>-1)return 4000;if(n.indexOf('khaki')>-1)return 3500;return 3000;}if(n.indexOf('wash and wear')>-1||n.indexOf('wash & wear')>-1)return 2990;return null;}
function fmt(p){return 'PKR '+p.toLocaleString('en-PK');}
var st=document.createElement('style');st.textContent='.vs-price2{font-weight:800;font-size:1.05rem;margin:.35rem 0;color:#5b4636}.vs-wa{display:inline-block;margin:.4rem .35rem .4rem 0;padding:.65rem 1rem;border-radius:999px;background:#25d366;color:#fff!important;font-weight:700;text-decoration:none}.vs-checkout{display:inline-block;margin:.4rem 0;padding:.65rem 1rem;border-radius:999px;background:#111;color:#fff;font-weight:700;border:0;cursor:pointer}.vs-cart-foot{padding:1rem;border-top:1px solid #ddd}.vs-float-wa{position:fixed;right:16px;bottom:92px;z-index:9998;background:#25d366;color:#fff!important;padding:.8rem 1rem;border-radius:999px;font-weight:800;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.25)}';document.head.appendChild(st);
function waLink(msg){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(msg);}
function scan(){
 document.querySelectorAll('h2,h3').forEach(function(h){var name=(h.textContent||'').trim();var p=priceFor(name);if(!p)return;var parent=h.parentElement;if(!parent)return;var next=h.nextElementSibling;if(next&&next.classList&&next.classList.contains('vs-price2')){next.textContent=fmt(p);return;}if(parent.querySelector(':scope > .vs-price2'))return;var d=document.createElement('div');d.className='vs-price2';d.textContent=fmt(p);h.insertAdjacentElement('afterend',d);
  var inCart=h.closest('.vs-cart');var isDetail=!!h.closest('[role="dialog"],dialog,.modal')||Array.prototype.some.call(parent.querySelectorAll('button'),function(b){return /favourite|favorite/i.test(b.textContent);});
  if(isDetail&&!inCart&&!parent.querySelector('.vs-wa')){var a=document.createElement('a');a.className='vs-wa';a.target='_blank';a.rel='noopener';a.textContent='Order on WhatsApp';a.href=waLink('Assalam o Alaikum, I want to order: '+name+' ('+fmt(p)+') from Virsa-e-Saleem.');d.insertAdjacentElement('afterend',a);var c=document.createElement('button');c.type='button';c.className='vs-checkout';c.textContent='Checkout';c.onclick=function(){window.open('https://wa.me/923711957714?text='+encodeURIComponent('Assalam o Alaikum, I want to order from Virsa-e-Saleem. Please share details.'),'_blank');};a.insertAdjacentElement('afterend',c);}
 });
 document.querySelectorAll('button').forEach(function(b){var t=(b.textContent||'').trim();if(t.indexOf('PKR')>-1)return;var p=priceFor(t);if(p&&/suit|shawl|waistcoat|merino|wash/i.test(t)&&t.length<120&&!b.querySelector('h2,h3')){var s=document.createElement('span');s.className='vs-price2';s.textContent=' — '+fmt(p);b.appendChild(s);}});
 var cart=document.querySelector('.vs-cart');if(cart){var items=[];try{items=JSON.parse(localStorage.getItem('virsa_cart_v1')||'[]');}catch(e){}var total=0,lines=[];items.forEach(function(it){var p=priceFor(it.name)||0;total+=p*(it.qty||1);lines.push(it.name+' x'+(it.qty||1)+' — '+fmt(p*(it.qty||1)));});var foot=cart.querySelector('.vs-cart-foot');if(items.length){if(!foot){foot=document.createElement('div');foot.className='vs-cart-foot';cart.appendChild(foot);}var html='<div class="vs-price2">Subtotal: '+fmt(total)+'</div><a class="vs-wa" target="_blank" rel="noopener" href="'+waLink('Assalam o Alaikum, I want to order from Virsa-e-Saleem:\n'+lines.join('\n')+'\nSubtotal: '+fmt(total))+'">Order on WhatsApp</a> <button type="button" class="vs-checkout">Checkout</button>';if(foot.innerHTML!==html){foot.innerHTML=html;foot.querySelector('.vs-checkout').onclick=function(){window.open('https://wa.me/923711957714?text='+encodeURIComponent('Assalam o Alaikum, I want to order from Virsa-e-Saleem. Please share details.'),'_blank');};}}else if(foot){foot.remove();}}
 if(!document.querySelector('.vs-float-wa')){var f=document.createElement('a');f.className='vs-float-wa';f.target='_blank';f.rel='noopener';f.textContent='WhatsApp Order';f.href=waLink('Assalam o Alaikum, I want to order from Virsa-e-Saleem.');document.body.appendChild(f);}
}
var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(scan,100);}).observe(document.documentElement,{childList:true,subtree:true});scan();setInterval(scan,1500);})();

/* cart drawer footer */(function(){function pf(n){n=(n||'').toLowerCase();if(n.indexOf('imported wash')>-1)return 4999;if(n.indexOf('italian')>-1)return 5499;if(n.indexOf('textured')>-1)return 6000;if(n.indexOf('waistcoat')>-1)return 4799;if(n.indexOf('merino')>-1)return 4500;if(n.indexOf('shawl')>-1)return (n.indexOf('black')>-1||n.indexOf('blue')>-1)?4000:(n.indexOf('khaki')>-1?3500:3000);if(n.indexOf('wash')>-1)return 2990;return 0;}function scan(){var d=document.getElementById('vs-drawer');if(!d)return;var items=[];try{items=JSON.parse(localStorage.getItem('virsa_cart_v1')||'[]');}catch(e){}var foot=d.querySelector('.vs-cart-foot');if(!items.length){if(foot)foot.remove();return;}var total=0,lines=[];items.forEach(function(it){var p=pf(it.name)*(it.qty||1);total+=p;lines.push(it.name+' x'+(it.qty||1)+' - PKR '+p.toLocaleString());});if(!foot){foot=document.createElement('div');foot.className='vs-cart-foot';d.appendChild(foot);}var html='<div class="vs-price2">Subtotal: PKR '+total.toLocaleString()+'</div><a class="vs-wa" target="_blank" rel="noopener" href="https://wa.me/923711957714?text='+encodeURIComponent('Assalam o Alaikum, I want to order from Virsa-e-Saleem:\n'+lines.join('\n')+'\nSubtotal: PKR '+total.toLocaleString())+'">Order on WhatsApp</a> <button type="button" class="vs-checkout">Checkout</button>';if(foot.innerHTML!==html){foot.innerHTML=html;foot.querySelector('.vs-checkout').onclick=function(){window.open('https://wa.me/923711957714?text='+encodeURIComponent('Assalam o Alaikum, I want to order from Virsa-e-Saleem. Please share details.'),'_blank');};}}setInterval(scan,800);scan();})();

/* detail + WA buttons v3 */(function(){function pf(n){n=(n||'').toLowerCase();if(n.indexOf('imported')>-1)return 4999;if(n.indexOf('italian')>-1)return 5499;if(n.indexOf('textured')>-1)return 6000;if(n.indexOf('waistcoat')>-1)return 4799;if(n.indexOf('merino')>-1)return 4500;if(n.indexOf('shawl')>-1)return (n.indexOf('black')>-1||n.indexOf('blue')>-1)?4000:(n.indexOf('khaki')>-1?3500:3000);if(n.indexOf('wash')>-1)return 2990;return 0;}function openWA(m){window.open('https://wa.me/923711957714?text='+encodeURIComponent(m),'_blank');}function scan(){document.querySelectorAll('h2,h3').forEach(function(h){if((h.textContent||'').length>70){var n=h.nextElementSibling;if(n&&n.classList.contains('vs-price2'))n.remove();}});var dlg=document.querySelector('[role="dialog"]');if(dlg){var h=dlg.querySelector('h2');if(h&&!dlg.querySelector('.vs-detail-box')){var name=h.textContent.trim(),p=pf(name);if(p){var box=document.createElement('div');box.className='vs-detail-box';box.innerHTML='<div class="vs-price2">PKR '+p.toLocaleString()+'</div>';var wa=document.createElement('button');wa.type='button';wa.className='vs-wa';wa.textContent='Order on WhatsApp';wa.onclick=function(){openWA('Assalam o Alaikum, I want to order: '+name+' (PKR '+p.toLocaleString()+') from Virsa-e-Saleem.');};box.appendChild(wa);var co=document.createElement('button');co.type='button';co.className='vs-checkout';co.textContent='Checkout';co.onclick=function(){window.open('https://wa.me/923711957714?text='+encodeURIComponent('Assalam o Alaikum, I want to order from Virsa-e-Saleem. Please share details.'),'_blank');};box.appendChild(co);h.insertAdjacentElement('afterend',box);}}}var foot=document.querySelector('#vs-drawer .vs-cart-foot');if(foot&&!foot.querySelector('.vs-wa-btn')){var b=document.createElement('button');b.type='button';b.className='vs-wa vs-wa-btn';b.textContent='Order on WhatsApp';b.onclick=function(){var items=[];try{items=JSON.parse(localStorage.getItem('virsa_cart_v1')||'[]');}catch(e){}var total=0,lines=items.map(function(it){var p=pf(it.name)*(it.qty||1);total+=p;return it.name+' x'+(it.qty||1)+' - PKR '+p.toLocaleString();});openWA('Assalam o Alaikum, I want to order from Virsa-e-Saleem:\n'+lines.join('\n')+'\nSubtotal: PKR '+total.toLocaleString());};foot.appendChild(b);}if(!document.querySelector('.vs-float-btn')){var f=document.createElement('button');f.type='button';f.className='vs-float-wa vs-float-btn';f.textContent='WhatsApp Order';f.onclick=function(){openWA('Assalam o Alaikum, I want to order from Virsa-e-Saleem.');};document.body.appendChild(f);}}setInterval(scan,600);scan();})();

/* v4 */(function(){function scan(){document.querySelectorAll('h2,h3').forEach(function(h){if((h.textContent||'').length>70){var n=h.nextElementSibling;if(n&&n.classList.contains('vs-price2'))n.style.display='none';}});var dlg=document.querySelector('[role="dialog"]');if(dlg&&!dlg.querySelector('.vs-order-btn')){var h=dlg.querySelector('h2');if(h){var name=h.textContent.trim();var b=document.createElement('button');b.type='button';b.className='vs-order-btn';b.textContent='Order on WhatsApp';b.style.cssText='display:inline-block;margin:.4rem;padding:.65rem 1rem;border-radius:999px;background:#25d366;color:#fff;font-weight:700;border:0;cursor:pointer';b.onclick=function(){window.open('https://wa.me/923711957714?text='+encodeURIComponent('Assalam o Alaikum, I want to order: '+name+' from Virsa-e-Saleem.'),'_blank');};var box=dlg.querySelector('.vs-detail-box');(box||h).appendChild(b);}}}setInterval(scan,500);scan();})();

/* v5 polish */(function(){var s=document.createElement('style');s.textContent='.vs-price{display:none!important}';document.head.appendChild(s);function pf(n){n=(n||'').toLowerCase();if(n.indexOf('imported')>-1)return 4999;if(n.indexOf('italian')>-1)return 5499;if(n.indexOf('textured')>-1)return 6000;if(n.indexOf('waistcoat')>-1)return 4799;if(n.indexOf('merino')>-1)return 4500;if(n.indexOf('shawl')>-1)return (n.indexOf('black')>-1||n.indexOf('blue')>-1)?4000:(n.indexOf('khaki')>-1?3500:3000);if(n.indexOf('wash')>-1)return 2990;return 0;}function scan(){document.querySelectorAll('main h2').forEach(function(h){if(!h.closest('[role="dialog"]')){var n=h.nextElementSibling;if(n&&n.classList.contains('vs-price2'))n.style.display='none';}});document.querySelectorAll('h4').forEach(function(h){var p=pf(h.textContent);if(p&&!(h.nextElementSibling&&h.nextElementSibling.classList.contains('vs-price2'))){var d=document.createElement('div');d.className='vs-price2';d.textContent='PKR '+p.toLocaleString();h.insertAdjacentElement('afterend',d);}});}setInterval(scan,600);scan();})();

/* v6 dialog detail */(function(){function pf(n){n=(n||'').toLowerCase();if(n.indexOf('imported')>-1)return 4999;if(n.indexOf('italian')>-1)return 5499;if(n.indexOf('textured')>-1)return 6000;if(n.indexOf('waistcoat')>-1)return 4799;if(n.indexOf('merino')>-1)return 4500;if(n.indexOf('shawl')>-1)return (n.indexOf('black')>-1||n.indexOf('blue')>-1)?4000:(n.indexOf('khaki')>-1?3500:3000);if(n.indexOf('wash')>-1)return 2990;return 0;}function scan(){var dlg=document.querySelector('dialog');if(!dlg||!dlg.open)return;var h=dlg.querySelector('h2');if(!h)return;var name=h.textContent.trim(),p=pf(name);if(!p)return;if(!dlg.querySelector('.vs-detail-box')){var box=document.createElement('div');box.className='vs-detail-box';box.innerHTML='<div class="vs-price2">PKR '+p.toLocaleString()+'</div>';var wa=document.createElement('button');wa.type='button';wa.className='vs-order-btn';wa.textContent='Order on WhatsApp';wa.style.cssText='margin:.4rem;padding:.65rem 1rem;border-radius:999px;background:#25d366;color:#fff;font-weight:700;border:0;cursor:pointer';wa.onclick=function(){window.open('https://wa.me/923711957714?text='+encodeURIComponent('Assalam o Alaikum, I want to order: '+name+' (PKR '+p.toLocaleString()+') from Virsa-e-Saleem.'),'_blank');};box.appendChild(wa);var co=document.createElement('button');co.type='button';co.className='vs-checkout';co.textContent='Checkout';co.onclick=function(){window.open('https://wa.me/923711957714?text='+encodeURIComponent('Assalam o Alaikum, I want to order from Virsa-e-Saleem. Please share details.'),'_blank');};box.appendChild(co);h.insertAdjacentElement('afterend',box);}}setInterval(scan,400);scan();})();

/* v7 price ranges */
(function(){var WA='923711957714';
function info(n){n=(n||'').toLowerCase();if(n.indexOf('imported')>-1)return[4999,4999,'PKR 4,999'];if(n.indexOf('italian')>-1)return[5499,5499,'PKR 5,499'];if(n.indexOf('textured')>-1)return[6000,6000,'PKR 6,000'];if(n.indexOf('waistcoat')>-1)return[2000,2000,'PKR 1,800 \u2013 2,000 per metre'];if(n.indexOf('merino')>-1)return[5500,5500,'PKR 5,250 \u2013 5,500'];if(n.indexOf('shawl')>-1){if(n.indexOf('black')>-1||n.indexOf('blue')>-1)return[4000,4000,'PKR 4,000'];if(n.indexOf('khaki')>-1)return[3500,3500,'PKR 3,500'];return[3000,3000,'PKR 3,000'];}if(n.indexOf('wash and wear')>-1)return[2500,2500,'PKR 2,300 \u2013 2,500'];return null;}
function fmt(x){return x.toLocaleString('en-US');}
function wa(m){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(m);}
function fixText(s){return s.replace(/PKR 2,990/g,'PKR 2,300 \u2013 2,500').replace(/PKR 4,500/g,'PKR 5,250 \u2013 5,500').replace(/PKR 4,799/g,'PKR 1,800 \u2013 2,000 per metre');}
function scan(){if(!document.body)return;var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[],n;while(n=w.nextNode()){var p=n.parentElement;if(p&&/SCRIPT|STYLE|TEXTAREA/.test(p.tagName))continue;if(/PKR (2,990|4,500|4,799)/.test(n.nodeValue))nodes.push(n);}nodes.forEach(function(t){t.nodeValue=fixText(t.nodeValue);});
document.querySelectorAll('a[href*="wa.me"]').forEach(function(a){try{var h=decodeURIComponent(a.href);var f=fixText(h);if(f!==h)a.href=encodeURI(f);}catch(e){}});
document.querySelectorAll('dialog,[role="dialog"]').forEach(function(d){var h=d.querySelector('h2');if(!h)return;var inf=info(h.textContent);if(!inf)return;d.querySelectorAll('.vs-price2').forEach(function(el){if(el.textContent.indexOf('PKR')>-1&&el.textContent.indexOf('Subtotal')<0&&el.textContent!==inf[2])el.textContent=inf[2];});var msg='Assalam o Alaikum, I want to order: '+h.textContent.trim()+' \u2014 '+inf[2];d.querySelectorAll('.vs-order-btn,.vs-wa').forEach(function(b){if(b.tagName==='A')b.href=wa(msg);else b.onclick=function(){window.open(wa(msg),'_blank');};});});
var items=[];try{items=JSON.parse(localStorage.getItem('virsa_cart_v1')||'[]');}catch(e){}
var foot=document.querySelector('#vs-drawer .vs-cart-foot');if(!foot&&items.length){var dr=document.getElementById('vs-drawer');if(dr){foot=document.createElement('div');foot.className='vs-cart-foot';foot.innerHTML='<div class="vs-price2"></div><a class="vs-wa" target="_blank" rel="noopener">Order on WhatsApp</a> <button type="button" class="vs-checkout">Checkout</button><button type="button" class="vs-wa vs-wa-btn">Order on WhatsApp</button>';dr.appendChild(foot);var co=foot.querySelector('.vs-checkout');if(co)co.onclick=function(){window.open('https://wa.me/923711957714?text='+encodeURIComponent('Assalam o Alaikum, I want to order from Virsa-e-Saleem. Please share details.'),'_blank');};}}if(foot&&items.length){var low=0,high=0,lines=[];items.forEach(function(it){var inf=info(it.name),q=it.qty||1;if(inf){low+=inf[0]*q;high+=inf[1]*q;lines.push('\u2022 '+it.name+' x'+q+' \u2014 '+inf[2]);}else lines.push('\u2022 '+it.name+' x'+q);});var sub=foot.querySelector('.vs-price2');var st=low!==high?'Subtotal range: PKR '+fmt(low)+' \u2013 '+fmt(high):'Subtotal: PKR '+fmt(low);if(sub&&sub.textContent!==st)sub.textContent=st;var msg='Assalam o Alaikum, I want to order:\n'+lines.join('\n')+'\n\n'+(low!==high?'Subtotal range: PKR '+fmt(low)+' \u2013 '+fmt(high):'Subtotal: PKR '+fmt(low));foot.querySelectorAll('a.vs-wa').forEach(function(a){var u=wa(msg);if(a.href!==u)a.href=u;});foot.querySelectorAll('button.vs-wa-btn').forEach(function(b){b.onclick=function(){window.open(wa(msg),'_blank');};});}}
var busy=false;function run(){if(busy)return;busy=true;try{scan();}catch(e){}busy=false;}run();new MutationObserver(function(){setTimeout(run,30);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});document.addEventListener('click',function(){setTimeout(run,60);setTimeout(run,350);},true);document.addEventListener('input',function(){setTimeout(run,60);},true);})();

/* v8 cart line + detail range prices */(function(){function lab(n){n=(n||'').toLowerCase();if(n.indexOf('imported')>-1)return 'PKR 4,999';if(n.indexOf('italian')>-1)return 'PKR 5,499';if(n.indexOf('textured')>-1)return 'PKR 6,000';if(n.indexOf('waistcoat')>-1)return 'PKR 1,800 \u2013 2,000 per metre';if(n.indexOf('merino')>-1)return 'PKR 5,250 \u2013 5,500';if(n.indexOf('shawl')>-1){if(n.indexOf('black')>-1||n.indexOf('blue')>-1)return 'PKR 4,000';if(n.indexOf('khaki')>-1)return 'PKR 3,500';return 'PKR 3,000';}if(n.indexOf('wash and wear')>-1)return 'PKR 2,300 \u2013 2,500';return null;}
function put(el,name){var l=lab(name);if(!l||!el)return;var nx=el.nextElementSibling;if(nx&&nx.classList&&nx.classList.contains('vs-range-price')){if(nx.textContent!==l)nx.textContent=l;return;}var d=document.createElement('div');d.className='vs-price2 vs-range-price';d.textContent=l;el.insertAdjacentElement('afterend',d);}
function scan(){document.querySelectorAll('#vs-drawer .vs-item h3').forEach(function(h){put(h,h.textContent);});var det=document.getElementById('vs-detail');if(det&&!det.hidden){var dn=det.querySelector('.vs-d-name');if(dn)put(dn,dn.textContent);}}
var busy=false;function run(){if(busy)return;busy=true;try{scan();}catch(e){}busy=false;}run();new MutationObserver(function(){setTimeout(run,30);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});document.addEventListener('click',function(){setTimeout(run,60);setTimeout(run,350);},true);})();

/* v9 search + favourites range prices */(function(){function lab(n){n=(n||'').toLowerCase();if(n.indexOf('imported')>-1)return 'PKR 4,999';if(n.indexOf('italian')>-1)return 'PKR 5,499';if(n.indexOf('textured')>-1)return 'PKR 6,000';if(n.indexOf('waistcoat')>-1)return 'PKR 1,800 \u2013 2,000 per metre';if(n.indexOf('merino')>-1)return 'PKR 5,250 \u2013 5,500';if(n.indexOf('shawl')>-1){if(n.indexOf('black')>-1||n.indexOf('blue')>-1)return 'PKR 4,000';if(n.indexOf('khaki')>-1)return 'PKR 3,500';return 'PKR 3,000';}if(n.indexOf('wash and wear')>-1)return 'PKR 2,300 \u2013 2,500';return null;}
function scan(){document.querySelectorAll('h4').forEach(function(h){var l=lab(h.textContent);if(!l)return;var nx=h.nextElementSibling;if(nx&&nx.classList&&nx.classList.contains('vs-range-price')){if(nx.textContent!==l)nx.textContent=l;return;}var d=document.createElement('div');d.className='vs-price2 vs-range-price';d.textContent=l;h.insertAdjacentElement('afterend',d);});document.querySelectorAll('button').forEach(function(b){var t=(b.textContent||'').trim();if(!b.querySelector('img')||t.indexOf('PKR')>-1||/COLOURS|SHOP NOW|PICTURES/.test(t))return;var l=lab(t);if(!l||b.querySelector('.vs-range-price'))return;var s=document.createElement('span');s.className='vs-price2 vs-range-price';s.textContent=' \u2014 '+l;b.appendChild(s);});}
var busy=false;function run(){if(busy)return;busy=true;try{scan();}catch(e){}busy=false;}run();new MutationObserver(function(){setTimeout(run,30);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});document.addEventListener('click',function(){setTimeout(run,60);setTimeout(run,350);},true);document.addEventListener('input',function(){setTimeout(run,60);},true);})();


/* v10 premium micro-interactions 2026-12-30 (additive only: no prices, cart, checkout or content changes)
   1 Search Expand  2 Skeleton Handoff  3 Tab Pill Glide  4 Toggle Squash  5 Origin-Aware drawer/menu
   6 Magnetic Button (desktop)  7 Button to Progress  8 Velocity Tilt (desktop)  9 Hold to Confirm  10 Liquid Heart */
(function(){
'use strict';
try{
var REDUCED=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var FINE=window.matchMedia&&matchMedia('(hover: hover) and (pointer: fine)').matches;
var css=[
'/* 4 Toggle Squash: scale is independent of transform, so it composes with existing motion */',
'button,.btn,a.btn{transition:scale .18s cubic-bezier(.22,1.4,.36,1)}',
'button:active,.btn:active,a.btn:active{scale:.965 .92}',
'#vs-bottom-nav button:active{scale:.94 .9}',
'button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid #c7ced6;outline-offset:2px}',
'/* 2 Skeleton Handoff: silver shimmer placeholder, image fades in over it */',
'img.vs-skel{background:linear-gradient(100deg,#262e38 40%,#49545f 50%,#262e38 60%);background-size:200% 100%;animation:vsShimmer 1.25s linear infinite;color:transparent}',
'@keyframes vsShimmer{to{background-position:-200% 0}}',
'img.vs-skel-done{animation:vsSkelIn .5s ease both}',
'@keyframes vsSkelIn{from{opacity:.25;filter:blur(6px) saturate(.6)}to{opacity:1;filter:none}}',
'/* 3 Tab Pill Glide */',
'#vs-bottom-nav .vs-tab-pill{display:block;position:absolute;left:0;top:0;border-radius:999px;background:linear-gradient(160deg,#e6ecf1,#97a5b3);box-shadow:0 6px 18px rgba(0,0,0,.35),inset 0 1px 0 #fff;transition:transform .48s cubic-bezier(.22,1.35,.36,1),width .48s cubic-bezier(.22,1.35,.36,1),height .3s ease;pointer-events:none;z-index:0}',
'#vs-bottom-nav button{position:relative;z-index:1;background:transparent !important;transition:scale .18s cubic-bezier(.22,1.4,.36,1),color .3s ease}',
'#vs-bottom-nav button.vs-tab-active{color:#141a21 !important;background:linear-gradient(160deg,#e6ecf1,#97a5b3) !important;background-clip:padding-box;border:5px solid transparent;border-radius:999px}',
'/* 5 Origin-Aware panels, cart drawer and menu */',
'.vs-panel.open,#vs-drawer.open{animation:vsOriginIn .4s cubic-bezier(.22,1,.36,1) both;transform-origin:var(--vs-ox,50%) var(--vs-oy,100%)}',
'#menu.open{animation:vsOriginIn .36s cubic-bezier(.22,1,.36,1) both;transform-origin:var(--vs-ox,92%) var(--vs-oy,0%)}',
'@keyframes vsOriginIn{from{opacity:.35;transform:scale(.955) translateY(14px)}to{opacity:1;transform:none}}',
'/* 1 Search Expand: field grows out of the search icon side */',
'#vs-search-panel.open .vs-search-box{animation:vsSearchExpand .5s cubic-bezier(.22,1.15,.36,1) both;transform-origin:100% 50%}',
'@keyframes vsSearchExpand{from{clip-path:inset(0 0 0 calc(100% - 52px) round 16px);opacity:.4}to{clip-path:inset(0 0 0 0 round 16px);opacity:1}}',
'#vs-search-panel.open #vs-search-input{animation:vsSearchText .55s ease both}',
'@keyframes vsSearchText{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:none}}',
'/* 7 Button to Progress + 9 Hold to Confirm share a silver progress bar */',
'.vs-progress,.vs-hold{position:relative;overflow:hidden}',
'.vs-progress::after,.vs-hold::after{content:"";position:absolute;left:0;bottom:0;height:3px;width:100%;background:linear-gradient(90deg,#8b96a3,#eef1f4,#8b96a3);transform-origin:0 50%;transform:scaleX(0)}',
'.vs-progress::after{animation:vsBarFill .55s cubic-bezier(.22,1,.36,1) both}',
'.vs-progress.vs-progress-done::after{animation:none;transform:scaleX(1);background:#9fb8a4}',
'.vs-hold.vs-holding::after{transition:transform .65s linear;transform:scaleX(1)}',
'@keyframes vsBarFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}',
'/* 10 Liquid Heart: fill rises with a soft wave behind the glyph */',
'.vs-heart,.vs-d-heart,.vsImportedHeart{position:relative;overflow:hidden;isolation:isolate}',
'.vs-liquid::before{content:"";position:absolute;left:-25%;right:-25%;bottom:-12%;height:130%;z-index:-1;border-radius:42% 58% 0 0/14% 18% 0 0;background:linear-gradient(180deg,rgba(200,16,46,.28),rgba(200,16,46,.5));animation:vsLiquidRise .65s cubic-bezier(.22,1,.36,1) both}',
'@keyframes vsLiquidRise{from{transform:translateY(102%) rotate(-4deg)}55%{transform:translateY(8%) rotate(2.5deg)}to{transform:translateY(0) rotate(0)}}',
'/* 6 Magnetic + 8 Velocity Tilt easing (desktop, set from JS) */',
'.vs-magnetic{will-change:transform}',
'.card.vs-tilt{will-change:transform;transition:transform .18s ease-out}',
'@media (prefers-reduced-motion: reduce){button,.btn,a.btn,#vs-bottom-nav .vs-tab-pill{transition:none}img.vs-skel,img.vs-skel-done,.vs-panel.open,#vs-drawer.open,#menu.open,#vs-search-panel.open .vs-search-box,#vs-search-panel.open #vs-search-input,.vs-progress::after,.vs-liquid::before{animation:none}button:active,.btn:active{scale:1}}'
].join('\n');
var st=document.createElement('style');st.id='vs-micro-css';st.textContent=css;(document.head||document.documentElement).appendChild(st);
if(REDUCED)return;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}

/* 2 Skeleton Handoff */
function skel(img){
 if(!img||img.dataset.vsSkel)return;img.dataset.vsSkel='1';
 if(img.complete&&img.naturalWidth>0)return;
 img.classList.add('vs-skel');
 function done(){img.classList.remove('vs-skel');img.classList.add('vs-skel-done');setTimeout(function(){img.classList.remove('vs-skel-done')},560)}
 img.addEventListener('load',done,{once:true});
 img.addEventListener('error',function(){img.classList.remove('vs-skel')},{once:true});
}
function scanImgs(root){$$('main img,.vs-panel img,#vs-drawer img,.card img,section img',root).forEach(function(i){if(!i.closest('header'))skel(i)})}

/* 5 Origin-Aware: remember where the opening tap/click came from */
var lastTrigger=null;
document.addEventListener('pointerdown',function(e){
 var t=e.target.closest&&e.target.closest('button,a');if(!t)return;
 var r=t.getBoundingClientRect();lastTrigger={x:r.left+r.width/2,y:r.top+r.height/2};
},true);
function applyOrigin(el){
 if(!el||!lastTrigger)return;
 el.style.setProperty('--vs-ox',Math.round(lastTrigger.x)+'px');
 el.style.setProperty('--vs-oy',Math.round(lastTrigger.y)+'px');
}

/* 3 Tab Pill Glide */
var navBtns=[],pill=null,activeTab=null;
function movePill(btn,animate){
 if(!pill||!btn)return;
 var nav=btn.parentElement;if(!nav)return;var nr=nav.getBoundingClientRect(),br=btn.getBoundingClientRect();
 if(br.width===0)return;
 if(!animate)pill.style.transition='none';
 pill.style.width=(br.width-12)+'px';pill.style.height=(br.height-10)+'px';
 pill.style.transform='translate('+(br.left-nr.left+6)+'px,'+(br.top-nr.top+5)+'px)';
 if(!animate)requestAnimationFrame(function(){pill.style.transition=''})
}
function setTab(btn,animate){
 if(!btn)return;activeTab=btn;
 navBtns.forEach(function(b){b.classList.toggle('vs-tab-active',b===btn);if(b===btn)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 movePill(btn,animate!==false);
}
function tabFor(id){return navBtns.filter(function(b){return b.id===id})[0]}
function setupNav(){
 var nav=document.getElementById('vs-bottom-nav');if(!nav)return;
 navBtns=$$('button',nav);if(!navBtns.length)return;
 nav.dataset.vsMicro='1';if(pill&&pill.parentElement===nav){if(activeTab&&document.contains(activeTab)&&!nav.querySelector('.vs-tab-active'))setTab(activeTab,false);return}
 pill=document.createElement('span');pill.className='vs-tab-pill';pill.setAttribute('aria-hidden','true');
 nav.insertBefore(pill,nav.firstChild);
 navBtns.forEach(function(b){if(b.dataset.vsTabBound)return;b.dataset.vsTabBound='1';b.addEventListener('click',function(){setTab(b)})});
 setTab(tabFor('vs-nav-home')||navBtns[0],false);
 window.addEventListener('resize',function(){movePill(activeTab,false)});
}
function syncTabFromPanels(){
 var map=[['vs-search-panel','vs-nav-search'],['vs-fav-panel','vs-nav-fav'],['vs-cart-panel','vs-nav-bag']];
 for(var i=0;i<map.length;i++){var p=document.getElementById(map[i][0]);if(p&&p.classList.contains('open')){setTab(tabFor(map[i][1]));return}}
 var dr=document.getElementById('vs-drawer');
 if(dr&&dr.classList.contains('open')){setTab(tabFor('vs-nav-bag'));return}
 if(activeTab&&activeTab.id!=='vs-nav-home')setTab(tabFor('vs-nav-home'));
}

/* 1 + 5: watch panels / drawer / menu opening */
var watched=new WeakSet();
function watchOpen(el){
 if(!el||watched.has(el))return;watched.add(el);
 new MutationObserver(function(){
  if(el.classList.contains('open')){applyOrigin(el);syncTabFromPanels()}
  else syncTabFromPanels();
 }).observe(el,{attributes:true,attributeFilter:['class']});
}
function setupPanels(){
 $$('.vs-panel').forEach(watchOpen);
 watchOpen(document.getElementById('vs-drawer'));
 watchOpen(document.getElementById('menu'));
}

/* 6 Magnetic Button (desktop primary actions) */
function magnetic(el){
 if(!FINE||el.dataset.vsMag)return;el.dataset.vsMag='1';el.classList.add('vs-magnetic');
 el.addEventListener('pointermove',function(e){
  var r=el.getBoundingClientRect();
  var dx=clamp((e.clientX-(r.left+r.width/2))*.16,-5,5);
  var dy=clamp((e.clientY-(r.top+r.height/2))*.22,-4,4);
  el.style.transition='transform .14s ease-out';
  el.style.transform='translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)';
 });
 el.addEventListener('pointerleave',function(){
  el.style.transition='transform .45s cubic-bezier(.22,1.4,.36,1)';el.style.transform='';
 });
}

/* 8 Velocity Tilt (desktop product cards, subtle) */
function tilt(card){
 if(!FINE||card.dataset.vsTilt)return;card.dataset.vsTilt='1';card.classList.add('vs-tilt');
 var lx=null,lt=0;
 card.addEventListener('pointermove',function(e){
  var now=performance.now(),vx=0;
  if(lx!==null&&now>lt)vx=(e.clientX-lx)/(now-lt);
  lx=e.clientX;lt=now;
  var r=card.getBoundingClientRect();
  var ry=clamp(vx*2.4,-3,3)+clamp(((e.clientX-r.left)/r.width-.5)*2.4,-1.2,1.2);
  var rx=clamp((.5-(e.clientY-r.top)/r.height)*2.4,-1.6,1.6);
  card.style.transform='perspective(900px) rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg) translateY(-3px)';
 });
 card.addEventListener('pointerleave',function(){lx=null;card.style.transform=''}) ;
}

/* 9 Hold to Confirm: press-and-hold fills, then confirms; a normal tap still works */
var suppressClickUntil=0;
document.addEventListener('click',function(e){
 if(e.isTrusted&&Date.now()<suppressClickUntil){e.preventDefault();e.stopPropagation()}
},true);
function holdable(el){
 if(el.dataset.vsHold)return;el.dataset.vsHold='1';el.classList.add('vs-hold');
 if(!el.getAttribute('aria-label'))el.setAttribute('aria-label',((el.textContent||'Order on WhatsApp').trim())+' — tap, or press and hold to confirm');
 var timer=null;
 function cancel(){if(timer)clearTimeout(timer);timer=null;el.classList.remove('vs-holding')}
 el.addEventListener('pointerdown',function(){
  cancel();
  requestAnimationFrame(function(){el.classList.add('vs-holding')});
  timer=setTimeout(function(){
   timer=null;el.classList.remove('vs-holding');
   suppressClickUntil=Date.now()+700;
   el.click();
  },680);
 });
 ['pointerup','pointerleave','pointercancel'].forEach(function(ev){el.addEventListener(ev,cancel)});
}
function isWhatsApp(el){
 var t=(el.textContent||'').toUpperCase();
 return /WHATSAPP/.test(t)||(el.getAttribute&&/wa\.me|whatsapp/.test(el.getAttribute('href')||''));
}

/* 7 Button to Progress + 10 Liquid Heart (delegated, never blocks the real action) */
document.addEventListener('click',function(e){
 var heart=e.target.closest&&e.target.closest('.vs-heart,.vs-d-heart,.vsImportedHeart');
 if(heart){
  setTimeout(function(){
   var on=heart.classList.contains('on')||(heart.textContent||'').indexOf('\u2665')>-1;
   if(on){heart.classList.remove('vs-liquid');void heart.offsetWidth;heart.classList.add('vs-liquid')}
   else heart.classList.remove('vs-liquid');
  },30);
 }
 var tabBtn=e.target.closest&&e.target.closest('#vs-bottom-nav button');if(tabBtn){setupNav();setTab(tabBtn)}var btn=e.target.closest&&e.target.closest('.vs-d-cart,.vs-fav-add,.vsImportedCart,.card .btn,button');
 if(!btn||btn.dataset.vsBusy)return;
 var label=(btn.textContent||'').trim();
 if(!/add to cart|add to bag/i.test(label))return;
 btn.dataset.vsBusy='1';
 var original=btn.innerHTML;
 btn.classList.add('vs-progress');btn.textContent='Adding\u2026';
 setTimeout(function(){
  btn.classList.add('vs-progress-done');btn.textContent='\u2713 Added';
  setTimeout(function(){
   btn.classList.remove('vs-progress','vs-progress-done');
   btn.innerHTML=original;delete btn.dataset.vsBusy;
  },1250);
 },560);
});

function scan(){
 setupNav();if(pill&&activeTab&&pill.offsetWidth===0)movePill(activeTab,false);setupPanels();scanImgs(document);
 $$('.btn,.vs-d-cart,.vs-checkout,.vs-fav-add').forEach(magnetic);
 $$('.card').forEach(tilt);
 $$('a,button').forEach(function(el){if(isWhatsApp(el))holdable(el)});
}
function init(){
 scan();
 var t=null;
 new MutationObserver(function(muts){
  muts.forEach(function(m){
   if(m.type==='attributes'&&m.target.tagName==='IMG'){delete m.target.dataset.vsSkel;skel(m.target)}
  });
  clearTimeout(t);t=setTimeout(scan,120);
 }).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
 setTimeout(scan,700);setTimeout(scan,1800);setInterval(scan,2500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
else init();
}catch(err){/* micro-interactions must never break the shop */}
})();


/* v11 polish fixes 2026-12-30: no browser alert / no duplicate checkout text (order goes straight to WhatsApp),
   visible footer SEO keyword block removed (SEO stays in meta/schema), menu rows are clean category + chevron only (no prices in menu). */
(function(){
'use strict';
try{
var css=[
'#seo-collections{display:none !important}','#menu .price{display:none !important}',
'.vs-checkout{display:none !important}',
'#menu button:not([aria-label="Close menu"]),#menu [data-textured-menu]{display:flex !important;align-items:center;justify-content:space-between;gap:12px;width:100%;box-sizing:border-box;padding:15px 2px !important;margin:0 !important;background:none !important;border:0;border-bottom:1px solid rgba(20,26,33,.09);border-radius:0;box-shadow:none;color:#141a21 !important;font:500 13px/1.35 Arial,sans-serif !important;letter-spacing:.14em !important;text-transform:uppercase !important;text-align:left;white-space:nowrap;overflow:hidden;cursor:pointer}',
'#menu button:not([aria-label="Close menu"]) .vs-menu-chev{flex:0 0 auto;color:#8b96a3;font-size:16px;letter-spacing:0}',
'#menu .note{font-size:11.5px;line-height:1.55;color:#7d8791}'
].join('\n');
var st=document.createElement('style');st.id='vs-polish-css';st.textContent=css;(document.head||document.documentElement).appendChild(st);
function clean(){
 var seo=document.getElementById('seo-collections');if(seo)seo.remove();
 document.querySelectorAll('.vs-checkout').forEach(function(b){b.remove()});
 document.querySelectorAll('#vs-drawer div,.vs-cart-foot div').forEach(function(d){if(/online checkout coming soon/i.test(d.textContent||''))d.remove()});
 document.querySelectorAll('#menu button,#menu [data-textured-menu]').forEach(function(b){
  if(b.getAttribute('aria-label')==='Close menu')return;
  var t=(b.textContent||'').replace(/\s+/g,' ').trim();
  if(!t||t==='\u00d7')return;
  var name=t.replace(/\s*[\u2014\-]\s*PKR.*$/i,'').replace(/\s*PKR.*$/i,'').replace(/\s*[>\u203a]+\s*$/,'').trim();
  if(!name)return;
  var want=name+' \u203a';
  if(b.dataset.vsCleanMenu===want&&b.querySelector('.vs-menu-chev')&&!/PKR/i.test(t))return;
  b.dataset.vsCleanMenu=want;
  b.textContent='';
  var s=document.createElement('span');s.textContent=name;b.appendChild(s);
  var c=document.createElement('span');c.className='vs-menu-chev';c.setAttribute('aria-hidden','true');c.textContent='\u203a';b.appendChild(c);
  b.setAttribute('aria-label',name);
 });
}
function init(){clean();setTimeout(clean,400);setTimeout(clean,1200);setInterval(clean,1500);
 var t=null;new MutationObserver(function(){clearTimeout(t);t=setTimeout(clean,100)}).observe(document.documentElement,{childList:true,subtree:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
}catch(err){}
})();
