const P=[
 ['Forged piston kit','Powertrain','Fits Pulsar NS200',4200,'piston'],
 ['High-lift camshaft','Powertrain','Fits Pulsar NS200',3800,'cam'],
 ['Big-bore cylinder kit','Powertrain','Fits Apache RTR 200',12500,'piston'],
 ['Racing chain and sprocket set','Powertrain','Fits KTM Duke 200',3400,'chain'],
 ['High-spark ignition coil','Ignition','Fits Dominar 400',3200,'coil'],
 ['Iridium spark plug','Ignition','Fits Pulsar 200 series',950,'plug'],
 ['Performance ECU','Ignition','Fits Yamaha R15 V3',9800,'coil'],
 ['Sintered front brake pads','Brakes','Fits Pulsar NS200',1800,'brake'],
 ['Floating brake disc','Brakes','Fits Classic 350',4600,'disc'],
 ['Torque wrench, 10 to 110 Nm','Tools','Workshop',3900,'wrench'],
 ['Chain breaker and rivet tool','Tools','Workshop',1250,'wrench'],
 ['Rear paddock stand','Tools','Fits most sport bikes',4200,'stand'],
 ['Full-face ventilated helmet','Gear','Sizes M to XL',5200,'helmet'],
 ['Riding gloves with knuckle guard','Gear','Sizes M to XL',1900,'glove']
].map((a,i)=>({id:i,n:a[0],c:a[1],f:a[2],p:a[3],i:a[4]}));
const PH={
0:["images/parts/part-01.jpg"],
1:["images/parts/part-02.jpg"],
2:["images/parts/part-03.jpg","images/parts/part-04.jpg"],
3:["images/parts/part-05.jpg"],
4:["images/parts/part-06.jpg"],
5:["images/parts/part-07.jpg"],
6:["images/parts/part-08.jpg"],
7:["images/parts/part-09.jpg"],
8:["images/parts/part-10.jpg"],
9:["images/parts/part-11.jpg"],
10:["images/parts/part-12.jpg"],
11:["images/parts/part-13.jpg"],
12:["images/parts/part-14.jpg"],
13:["images/parts/part-15.jpg"]
};
function pic(p,k=0){const a=PH[p.id];return a?`<img src="${a[k<a.length?k:0]}" alt="${p.n}" decoding="async">`:ic(p.i)}
const CATS=['Powertrain','Ignition','Brakes','Tools','Gear'];
const PIC={
 piston:'<rect x="26" y="12" width="48" height="46" rx="6" fill="url(#mt)"/><path d="M26 24h48M26 31h48M26 38h48" stroke="#4a4a4a" stroke-width="2.5"/><path d="M28 58h44l-4 22H32z" fill="url(#mt)"/><circle cx="50" cy="69" r="6" fill="#1b1b1b"/><rect x="44" y="80" width="12" height="10" fill="url(#mt)"/>',
 cam:'<rect x="6" y="44" width="88" height="12" rx="3" fill="url(#mt)"/><ellipse cx="34" cy="50" rx="9" ry="19" fill="url(#mt)" stroke="#666"/><ellipse cx="60" cy="50" rx="9" ry="16" fill="url(#mt)" stroke="#666"/><rect x="14" y="38" width="7" height="24" fill="#d4d4d4" stroke="#777"/><circle cx="86" cy="50" r="11" fill="url(#dk)"/><circle cx="86" cy="50" r="4" fill="#999"/>',
 chain:'<g fill="#202022" stroke="url(#mt)" stroke-width="5"><rect x="5" y="40" width="34" height="20" rx="10"/><rect x="33" y="40" width="34" height="20" rx="10"/><rect x="61" y="40" width="34" height="20" rx="10"/></g><g fill="#ddd"><circle cx="16" cy="50" r="2.5"/><circle cx="44" cy="50" r="2.5"/><circle cx="72" cy="50" r="2.5"/></g>',
 coil:'<path d="M50 28V12Q50 6 64 6" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="28" y="28" width="44" height="46" rx="6" fill="url(#rd)"/><rect x="33" y="42" width="34" height="14" rx="2" fill="#f4f4f4"/><rect x="25" y="70" width="50" height="7" rx="2" fill="url(#mt)"/><rect x="44" y="77" width="12" height="10" fill="url(#mt)"/>',
 plug:'<rect x="44" y="6" width="12" height="9" rx="2" fill="url(#mt)"/><rect x="39" y="15" width="22" height="32" rx="4" fill="#f3f3f3" stroke="#bbb"/><rect x="35" y="47" width="30" height="11" fill="url(#mt)"/><rect x="40" y="58" width="20" height="22" fill="url(#mt)"/><path d="M40 63h20M40 68h20M40 73h20" stroke="#777"/><path d="M50 80v8h7" stroke="#333" stroke-width="3" fill="none"/>',
 pads:'<path d="M10 20Q50 4 90 20L85 44H15Z" fill="url(#cu)" stroke="#6b3b1d"/><path d="M15 44h70v6H15z" fill="url(#dk)"/><path d="M10 58Q50 42 90 58L85 82H15Z" fill="url(#cu)" stroke="#6b3b1d"/><path d="M15 82h70v6H15z" fill="url(#dk)"/>',
 disc:'',
 wrench:'<rect x="8" y="44" width="62" height="12" rx="5" fill="url(#dk)"/><path d="M18 44v12M24 44v12M30 44v12" stroke="#777"/><rect x="42" y="42" width="18" height="16" rx="2" fill="url(#mt)"/><circle cx="80" cy="50" r="14" fill="url(#mt)" stroke="#777"/><circle cx="80" cy="50" r="6" fill="#222"/>',
 stand:'<path d="M12 84H88M24 84L40 40H60L76 84M40 40V26H60V40" stroke="url(#rd)" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="40" cy="26" r="5" fill="#222"/><circle cx="60" cy="26" r="5" fill="#222"/>',
 helmet:'<path d="M10 62Q10 20 52 18Q90 20 92 58V72Q92 80 84 80H20Q10 80 10 70Z" fill="url(#dk)"/><path d="M42 42H92V62H38Z" fill="#101010" stroke="#777"/><path d="M24 40Q34 26 54 24" stroke="#fff" opacity=".35" stroke-width="4" fill="none"/><path d="M16 72H88" stroke="#ffd60a" stroke-width="3"/>',
 glove:'<path d="M30 82V52Q22 42 28 37 34 34 38 44V24Q38 17 44 17 50 17 50 24V40V19Q50 12 56 12 62 12 62 19V40V24Q62 17 68 19 74 22 72 30V46Q80 42 82 50 82 56 74 68V82Z" fill="url(#dk)" stroke="#666"/><rect x="28" y="74" width="48" height="12" fill="#ffd60a"/>'
};
PIC.disc=(()=>{let h='';for(let i=0;i<10;i++){const a=i/10*6.283;h+=`<circle cx="${(50+Math.cos(a)*27).toFixed(1)}" cy="${(50+Math.sin(a)*27).toFixed(1)}" r="3.6" fill="#1b1b1b"/>`}return '<circle cx="50" cy="50" r="40" fill="url(#mt)" stroke="#555" stroke-width="1.5"/><circle cx="50" cy="50" r="15" fill="#2a2a2a"/>'+h})();
PIC.brake=PIC.pads;
const ic=t=>`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="32" ry="3.5" fill="#000" opacity=".16"/>${PIC[t]}</svg>`;
const $=s=>document.querySelector(s), inr=n=>'₹'+n.toLocaleString('en-IN');
let filter='All',query='',cart={},order=null;

const tag=p=>['Powertrain','Ignition','Brakes'].includes(p.c)?([2,3,6,8].includes(p.id)?['Racing','rc']:['Performance','pf']):p.c==='Tools'?['Workshop','wk']:['Rider','wk'];
const card=p=>{const t=tag(p);return `<article class="it"><a class="img" href="#product-${p.id}" aria-label="View ${p.n}"><span class="badge ${t[1]}">${t[0]}</span>${pic(p)}</a><div class="body"><span class="sku">TG${1000+p.id} · ${p.c}</span><h3><a href="#product-${p.id}">${p.n}</a></h3><div class="fit">${p.f}</div><div class="pr">${inr(p.p)}</div><button data-add="${p.id}">Add to cart</button></div></article>`};
function drawHome(){
 $('#cats').innerHTML=CATS.map(c=>`<a href="#shop" data-f="${c}">${c}</a>`).join('');
 $('#feat').innerHTML=[4,6,0,1,7,8,5,12].map(i=>card(P[i])).join('');
}
function drawShop(){
 $('#tabs').innerHTML=['All',...CATS].map(c=>`<button data-f="${c}" aria-pressed="${c===filter}">${c}</button>`).join('');
 const k=query.toLowerCase(), L=P.filter(p=>(filter==='All'||p.c===filter)&&(p.n+' '+p.f).toLowerCase().includes(k));
 $('#grid').innerHTML=L.length?L.map(card).join(''):'<div class="empty" style="grid-column:1/-1">No parts match that search. Try another bike model or category.</div>';
}
const ids=()=>Object.keys(cart), count=()=>ids().reduce((s,i)=>s+cart[i],0), sub=()=>ids().reduce((s,i)=>s+cart[i]*P[i].p,0);
const ship=()=>sub()>=5000||!sub()?0:199;
function summary(btn){
 return `<div><span>Subtotal</span><span>${inr(sub())}</span></div><div><span>Delivery</span><span>${ship()?inr(ship()):'Free'}</span></div><div class="tot"><span>Total</span><span>${inr(sub()+ship())}</span></div>${btn}`;
}
function drawCart(){
 $('#cnt').textContent=count();saveCart();
 if(!count()){$('#cartbody').innerHTML='<div class="empty" style="margin-top:24px">Your cart is empty.<br><br><a class="btn y" href="#shop">Browse parts</a></div>';return}
 $('#cartbody').innerHTML=`<div class="wrap"><div>${ids().map(i=>{const p=P[i];return `<div class="line"><div class="img">${pic(p)}</div><div><b>${p.n}</b><small>${p.f}</small><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Decrease quantity">−</button><span>${cart[i]}</span><button data-q="${i}" data-d="1" aria-label="Increase quantity">+</button><button class="rm" data-rm="${i}">Remove</button></div></div><b>${inr(p.p*cart[i])}</b></div>`}).join('')}</div><aside class="sum">${summary('<a class="btn y" href="#checkout">Proceed to checkout</a>')}<p class="note" style="margin-bottom:0">Free delivery above ₹5,000.</p></aside></div>`;
}
const PAYINFO={
 'UPI':'<p>Enter your UPI ID to get a payment request on your UPI app.</p><input id="upi" placeholder="name@bank" aria-label="UPI ID">',
 'Card':'<p>The live store would ask for your card details here, on a secure payment page.</p>',
 'Net banking':'<p>Choose your bank. You would be taken to its site to approve the payment.</p><select aria-label="Bank"><option>HDFC Bank</option><option>State Bank of India</option><option>ICICI Bank</option><option>Axis Bank</option><option>Other bank</option></select>',
 'Cash on delivery':'<p>Pay in cash or UPI to the delivery person when the parcel arrives.</p>'
};
function drawCheckout(){
 prefill();
 $('#cosum').innerHTML=summary('<button class="btn y" type="submit">Place order</button>');
 const pm=document.querySelector('input[name=pm]:checked').value;
 $('#payinfo').innerHTML=PAYINFO[pm];
}
function drawDone(){
 if(!order)return;
 $('#donemsg').textContent=`Thanks, ${order.name}. Your order ${order.id} is confirmed and will be delivered to ${order.city}.`;
 $('#donesum').innerHTML=order.lines.map(l=>`<div><span>${l[0]} × ${l[1]}</span><span>${inr(l[2])}</span></div>`).join('')+`<div class="tot"><span>Total</span><span>${inr(order.total)}</span></div><div><span>Payment</span><span>${order.pm}</span></div>`;
}
const CI={
 Powertrain:{chips:['More power','Precision machined','Built for track days'],feat:['Higher compression and rev range','Machined to tight tolerances','Suits tuned and stock engines'],d:[['Application','Performance upgrade for {f}'],['Material','Forged alloy, precision machined'],['Finish','Heat treated for durability'],['Design','Optimised for higher output']],pkg:'1 × part set, with fitting hardware where needed'},
 Ignition:{chips:['Stronger spark','Mapped for performance','Plug and play'],feat:['Higher spark energy for cleaner burn','Direct fit, no cutting or splicing','Sharper throttle response'],d:[['Application','Performance upgrade for {f}'],['Output','High-output, high-spark design'],['Compatibility','Direct fit with original connectors'],['Design','Optimised for transistor controlled ignition']],pkg:'1 × ignition part with connectors'},
 Brakes:{chips:['Strong bite','Heat resistant','Low dust'],feat:['Consistent feel from cold to hot','Sintered compound for road and track','Steel backing plate'],d:[['Application','Brake upgrade for {f}'],['Material','Sintered compound, steel backing'],['Use','Road and track'],['Design','Strong initial bite with good fade resistance']],pkg:'1 × set, ready to fit'},
 Tools:{chips:['Workshop grade','Accurate','Long lasting'],feat:['Hardened steel construction','Comfortable, non-slip grip','Easy to store'],d:[['Application','General bike workshop use'],['Build','Hardened steel with protective finish'],['Use','Home garage and professional shop'],['Design','Compact and easy to store']],pkg:'1 × tool in a protective case'},
 Gear:{chips:['Rider comfort','Ventilated','Secure fit'],feat:['Padded lining for all-day comfort','Reinforced at key impact points','Adjustable for a secure fit'],d:[['Application','Everyday riding and track use'],['Sizing','Standard sizes, M to XL'],['Comfort','Padded lining, ventilated shell'],['Design','Reinforced at key points']],pkg:'1 × item in retail packaging'}
};
const BR=[['Pulsar','Bajaj'],['Dominar','Bajaj'],['Apache','TVS'],['KTM','KTM'],['Yamaha','Yamaha'],['Classic','Royal Enfield']];
const TABS=['Details','Key features','Compatibility','Package'];
let pid=0,ptab=0,pview=0;
function tabBody(){
 const p=P[pid],ci=CI[p.c],model=p.f.replace(/^Fits /,''),li=a=>'<ul>'+a.join('')+'</ul>';
 return [
  li(ci.d.map(x=>`<li><b>${x[0]}:</b> ${x[1].replace('{f}',model)}</li>`)),
  li(ci.feat.map(x=>`<li>${x}</li>`)),
  li([`<li><b>Fitment:</b> ${p.f}</li>`,'<li>Not sure it fits? Send us your bike model and year and we’ll confirm before you order.</li>']),
  li([`<li>${ci.pkg}</li>`,'<li>Packed to protect the part in transit</li>'])
 ][ptab];
}
function drawTab(){
 $('#ptabs').innerHTML=TABS.map((x,i)=>`<button data-pt="${i}" aria-pressed="${i===ptab}">${x}</button>`).join('');
 $('#pbody').innerHTML=tabBody();
}
function drawProduct(){
 const p=P[pid],t=tag(p),ci=CI[p.c],br=(BR.find(b=>p.f.includes(b[0]))||[])[1];
 const rel=P.filter(x=>x.id!==p.id).sort((a,b)=>(b.c===p.c)-(a.c===p.c)||a.id-b.id).slice(0,5);
 $('#v-product').innerHTML=`<a class="back" href="#shop">‹ Back to shop</a>
 <div class="pd"><div><div class="gbig v${pview}" id="gbig">${pic(p)}</div><div class="thumbs">${Array.from({length:(PH[p.id]||[]).length>1?PH[p.id].length:3},(_,i)=>i).map(i=>`<button data-pv="${i}" aria-label="Picture view ${i+1}" aria-pressed="${i===pview}">${pic(p,i)}</button>`).join('')}</div></div>
 <div><div class="pmeta"><span class="badge ${t[1]}">${t[0]}</span><span>${p.c} · SKU TG${1000+p.id}</span></div>
 <h1>${p.n}</h1><div class="pr">${inr(p.p)}</div>
 <div class="btns"><button class="btn y" data-add="${p.id}">Add to cart</button><a class="btn" href="#cart">View cart</a></div>
 <div class="chips">${ci.chips.map(c=>`<span>${c}</span>`).join('')}</div>
 <div class="lbl">Fitment</div><div class="fitrow">${br?`<b>${br}</b>`:''}<span>${p.f}</span></div>
 <div class="ptabs" id="ptabs" role="group" aria-label="Product information"></div><div id="pbody"></div></div></div>
 <div class="fbt"><h2>Frequently bought together</h2><p class="sub">Parts other riders paired with this one.</p><div class="grid">${rel.map(card).join('')}</div></div>`;
 drawTab();
}
const VIEWS=['home','shop','cart','checkout','done','product','account','login'];
let user=null,welcome=false,atab=0;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const getU=()=>{try{return JSON.parse(localStorage.getItem('tg_users')||'{}')}catch(e){return{}}};
const putU=u=>{try{localStorage.setItem('tg_users',JSON.stringify(u));return true}catch(e){return false}};
async function hashPw(salt,pw){
 const d=salt+'|'+pw;
 if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(d));return Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('')}
 let h=5381;for(const c of d)h=((h<<5)+h+c.charCodeAt(0))|0;return 'x'+h;
}
function saveCart(){if(user)try{localStorage.setItem('tg_cart_'+user.id,JSON.stringify(cart))}catch(e){}}
function loadCart(){cart={};try{cart=JSON.parse(localStorage.getItem('tg_cart_'+user.id)||'{}')}catch(e){}Object.keys(cart).forEach(k=>{if(!P[k]||!(cart[k]>0))delete cart[k]});$('#cnt').textContent=count()}
function orders(){try{return JSON.parse(localStorage.getItem('tg_orders_'+user.id)||'[]')}catch(e){return[]}}
function saveOrder(){if(!user||!order)return;try{const o=orders();o.unshift({id:order.id,date:new Date().toISOString(),total:order.total,pm:order.pm,city:order.city,lines:order.lines});localStorage.setItem('tg_orders_'+user.id,JSON.stringify(o.slice(0,50)))}catch(e){}}
function navUser(){const a=$('#acct');a.hidden=!user;a.textContent=user?'Hi, '+user.name.split(' ')[0]:''}
function startSession(u,keep){user=u;try{(keep?localStorage:sessionStorage).setItem('tg_session',u.id);(keep?sessionStorage:localStorage).removeItem('tg_session')}catch(e){}loadCart();navUser()}
function prefill(){const f=$('#form').elements;if(user){if(!f['name'].value)f['name'].value=user.name;if(!f['phone'].value)f['phone'].value=user.phone}}
try{const sid=sessionStorage.getItem('tg_session')||localStorage.getItem('tg_session');const u=sid&&getU()[sid];if(u){user=u;loadCart();navUser()}}catch(e){}

function drawLogin(){
 const el=$('#v-login'),logo=document.querySelector('header .logo img').getAttribute('src');
 const brand=`<div class="authbrand"><img src="${logo}" alt="Top-G" width="120" height="84"><h1>Ride in.<br>Gear up.</h1><p>Log in to keep your cart, see your orders and get your own Top-G user ID.</p></div>`;
 if(welcome){el.innerHTML=`<div class="authwrap">${brand}<div class="authcard"><h2>Welcome, ${esc(user.name.split(' ')[0])}</h2><p class="sub">Your account is ready. Save your user ID. You can log in with it, your email or your mobile number.</p><div class="uid">${esc(user.id)}</div><button class="btn y" id="start">Start shopping</button></div></div>`;return}
 const login=`<form id="lform" novalidate><label>User ID, email or mobile<input name="id" required autocomplete="username"></label><label>Password<input name="pw" type="password" required autocomplete="current-password"></label><label class="keep"><input type="checkbox" name="keep">Keep me logged in on this device</label><div class="aerr" id="aerr" role="alert"></div><button class="btn y" type="submit">Log in</button></form>`;
 const sign=`<form id="sform" novalidate><label>Full name<input name="name" required autocomplete="name"></label><div class="two"><label>Mobile number<input name="phone" required inputmode="numeric" maxlength="10" placeholder="10 digits" autocomplete="tel-national"></label><label>Email<input name="email" type="email" required autocomplete="email"></label></div><label>Password<input name="pw" type="password" required minlength="6" placeholder="At least 6 characters" autocomplete="new-password"></label><div class="aerr" id="aerr" role="alert"></div><button class="btn y" type="submit">Create account</button></form>`;
 el.innerHTML=`<div class="authwrap">${brand}<div class="authcard"><div class="atabs" role="group" aria-label="Account"><button data-at="0" aria-pressed="${atab===0}">Log in</button><button data-at="1" aria-pressed="${atab===1}">Create account</button></div>${atab?sign:login}<p class="note" style="margin-top:18px">Demo: accounts are saved in this browser only. Each new account gets its own user ID.</p></div></div>`;
}
async function doLogin(f){
 const fd=new FormData(f),q=String(fd.get('id')).trim().toLowerCase(),pw=String(fd.get('pw')),err=$('#aerr');
 const u=Object.values(getU()).find(x=>x.id.toLowerCase()===q||x.email===q||x.phone===q.replace(/\D/g,''));
 if(!u||(await hashPw(u.salt,pw))!==u.hash){err.textContent='That user ID or password is not right. Check it and try again.';return}
 startSession(u,!!fd.get('keep'));welcome=false;
 if(!location.hash||location.hash==='#login')location.hash='home';else route();
}
async function doSignup(f){
 const fd=new FormData(f),name=String(fd.get('name')).trim(),phone=String(fd.get('phone')).trim(),email=String(fd.get('email')).trim().toLowerCase(),pw=String(fd.get('pw')),err=$('#aerr');
 const bad=name.length<2?'Please enter your full name.':!/^[0-9]{10}$/.test(phone)?'Mobile number must be 10 digits.':!/^\S+@\S+\.\S+$/.test(email)?'Please enter a valid email address.':pw.length<6?'Password must be at least 6 characters.':'';
 if(bad){err.textContent=bad;return}
 const users=getU();
 if(Object.values(users).some(x=>x.email===email||x.phone===phone)){err.textContent='An account with this email or mobile already exists. Log in instead.';return}
 let id;do{id='TGU'+Math.floor(10000+Math.random()*90000)}while(users[id]);
 const salt=Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
 const u={id,name,phone,email,salt,hash:await hashPw(salt,pw),created:new Date().toISOString()};
 users[id]=u;
 if(!putU(users)){err.textContent='This browser is blocking saving. Allow site storage and try again.';return}
 startSession(u,false);welcome=true;route();
}
function drawAccount(){
 const o=orders(),d=x=>new Date(x).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
 $('#v-account').innerHTML=`<div class="acc"><h2>My account</h2><div class="uid">${esc(user.id)}</div><dl><dt>Name</dt><dd>${esc(user.name)}</dd><dt>Mobile</dt><dd>${esc(user.phone)}</dd><dt>Email</dt><dd>${esc(user.email)}</dd><dt>Member since</dt><dd>${d(user.created)}</dd></dl><h3 class="oh">Your orders</h3>${o.length?o.map(x=>`<div class="ord"><b>Order ${esc(x.id)}</b> · ${d(x.date)}<br>${x.lines.map(l=>esc(l[0])+' × '+l[1]).join(', ')}<br><span class="note">${esc(x.pm)} · ${inr(x.total)}</span></div>`).join(''):'<p class="note">No orders yet. Your demo orders will show up here.</p>'}<div class="btns" style="margin-top:26px"><a class="btn y" href="#shop">Continue shopping</a><button class="btn" id="logout">Log out</button></div></div>`;
}
document.addEventListener('submit',async e=>{const f=e.target;if(f.id==='lform'){e.preventDefault();await doLogin(f)}if(f.id==='sform'){e.preventDefault();await doSignup(f)}});
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-at]');if(t){atab=+t.dataset.at;drawLogin();return}
 if(e.target.closest('#start')){welcome=false;if(location.hash==='#home')route();else location.hash='home'}
 if(e.target.closest('#logout')){try{sessionStorage.removeItem('tg_session');localStorage.removeItem('tg_session')}catch(x){}user=null;cart={};order=null;welcome=false;atab=0;$('#cnt').textContent=0;navUser();if(location.hash==='#login')route();else location.hash='login'}
});
function route(){
 const h=location.hash.slice(1)||'home',m=/^product-(\d+)$/.exec(h);
 let v=h;
 if(m&&P[+m[1]]){v='product';pid=+m[1];ptab=0;pview=0}
 else if(!VIEWS.includes(h))v='home';
 if(!user)v='login';
 else if(welcome)v='login';
 else if(v==='login')v='home';
 if(v==='checkout'&&!count())v='cart';
 if(v==='done'&&!order)v='home';
 VIEWS.forEach(n=>$('#v-'+n).hidden=n!==v);
 document.body.dataset.v=v;
 if(v==='shop')drawShop();if(v==='cart')drawCart();if(v==='checkout')drawCheckout();if(v==='done')drawDone();if(v==='product')drawProduct();if(v==='account')drawAccount();if(v==='login')drawLogin();
 scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-f]');
 if(f){filter=f.dataset.f;query='';$('#q').value='';drawShop()}
 const a=e.target.closest('[data-add]');
 if(a){cart[a.dataset.add]=(cart[a.dataset.add]||0)+1;$('#cnt').textContent=count();saveCart();a.textContent='Added to cart';setTimeout(()=>{a.textContent='Add to cart'},900)}
 const q=e.target.closest('[data-q]');
 if(q){const i=q.dataset.q;cart[i]=Math.max(1,cart[i]+Number(q.dataset.d));drawCart()}
 const r=e.target.closest('[data-rm]');
 if(r){delete cart[r.dataset.rm];drawCart()}
});
$('#q').addEventListener('input',e=>{query=e.target.value;drawShop()});
$('#pay').addEventListener('change',drawCheckout);
$('#form').addEventListener('submit',e=>{
 e.preventDefault();
 const fd=new FormData(e.target);
 order={id:'TG'+Math.floor(100000+Math.random()*900000),name:fd.get('name'),city:fd.get('city'),pm:fd.get('pm'),total:sub()+ship(),lines:ids().map(i=>[P[i].n,cart[i],cart[i]*P[i].p])};
 saveOrder();cart={};$('#cnt').textContent=0;saveCart();e.target.reset();
 location.hash='done';
});
document.addEventListener('click',e=>{
 const v=e.target.closest('[data-pv]');
 if(v){pview=+v.dataset.pv;const ph=PH[pid];if(ph&&ph.length>1){$('#gbig img').src=ph[pview];$('#gbig').className='gbig'}else $('#gbig').className='gbig v'+pview;document.querySelectorAll('[data-pv]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.pv===pview)))}
 const t=e.target.closest('[data-pt]');
 if(t){ptab=+t.dataset.pt;drawTab()}
});
addEventListener('hashchange',route);
const POS=["50% 50%", "50% 50%", "50% 50%", "50% 79%", "50% 50%", "50% 50%", "50% 50%", "50% 55%", "50% 50%", "50% 54%", "50% 50%", "50% 50%", "50% 58%", "50% 55%", "50% 100%", "50% 43%", "50% 50%", "50% 69%", "45% 44%", "50% 45%"];
const IM=[
 "images/bike-01.jpg",
 "images/bike-02.jpg",
 "images/bike-03.jpg",
 "images/bike-04.jpg",
 "images/bike-05.jpg",
 "images/bike-06.jpg",
 "images/bike-07.jpg",
 "images/bike-08.jpg",
 "images/bike-09.jpg",
 "images/bike-10.jpg",
 "images/bike-11.jpg",
 "images/bike-12.jpg",
 "images/bike-13.jpg",
 "images/bike-14.jpg",
 "images/bike-15.jpg",
 "images/bike-16.jpg",
 "images/bike-17.jpg",
 "images/bike-18.jpg",
 "images/bike-19.jpg",
 "images/bike-20.jpg"
];
(function(){
 const box=$('#slides'),cap=$('#cap'),fill=$('#fill'),N=IM.length;
 box.innerHTML=IM.map((u,i)=>`<div class="slide"><img alt="" decoding="async" style="object-position:${POS[i]}"></div>`).join('');
 const imgs=[...box.querySelectorAll('img')];
 const load=i=>{i=(i+N)%N;if(!imgs[i].getAttribute('src'))imgs[i].src=IM[i]};
 let n=0,t;
 function go(i){n=(i+N)%N;load(n);load(n+1);[...box.children].forEach((e,j)=>e.classList.toggle('on',j===n));cap.textContent=String(n+1).padStart(2,'0')+' / '+N;fill.style.animation='none';void fill.offsetWidth;fill.style.animation='fill 5s linear forwards'}
 function start(){clearInterval(t);t=setInterval(()=>go(n+1),5000)}
 $('#next').addEventListener('click',()=>{go(n+1);start()});
 $('#prev').addEventListener('click',()=>{go(n-1);start()});
 go(0);start();
 const h0=imgs[0];(h0.decode?h0.decode():Promise.resolve()).catch(()=>{}).then(()=>dispatchEvent(new Event("hero-ready")));
})();
drawHome();drawCart();route();

(function(){
 const box=$('#stage');
 try{
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const R=new THREE.WebGLRenderer({antialias:true,alpha:true});
  R.setPixelRatio(Math.min(devicePixelRatio,2));
  R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  box.appendChild(R.domElement);
  const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(32,1,.1,100);
  const E=new THREE.Scene();E.background=new THREE.Color(0x040404);
  const pn=(w,h,x,y,z,c,k)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)};
  pn(16,4,0,9,3,0xffffff,7);pn(4,12,-9,2,5,0xffffff,5);pn(3,10,9,1,-2,0xffd60a,6);pn(18,2,0,0,-10,0xffffff,3);pn(14,14,0,-9,0,0x303030,1);
  S.environment=new THREE.PMREMGenerator(R).fromScene(E,.02).texture;
  const LG=[[[119,-1,-107,68,-109,68,-109,56,-102,-254,-101,-258,-98,-258,118,-167,120,-165,120,-88,119,-87,100,-86,-22,-88,-25,-90,-22,-92,61,-127,62,-129,59,-131,-49,-180,-50,-179,-51,-178,-53,-10,-51,-9,-48,-9,117,-68,119,-68,120,-67,120,-4],[]],[[-369,250,-370,247,-370,203,-369,200,-281,200,-280,198,-275,4,-274,3,-271,3,-221,24,-219,27,-221,199,-220,201,-218,201,-134,202,-133,204,-133,249,-136,250],[]],[[116,254,114,255,-83,251,-111,250,-112,249,-112,246,-109,92,-108,80,-106,78,109,11,118,8,120,9,120,15,117,250],[[-56,199,-54,201,64,200,65,197,65,92,65,89,64,88,61,88,-55,118,-57,121]]],[[368,258,144,255,142,254,141,207,143,204,317,207,319,205,320,193,319,187,316,185,200,164,198,164,196,165,196,171,194,173,149,172,144,170,146,10,147,8,153,10,199,28,200,31,200,100,201,102,367,138,369,139,370,256],[]]];
  const pts=a=>{const r=[];for(let i=0;i<a.length;i+=2)r.push(new THREE.Vector2(a[i]/100,a[i+1]/100));return r};
  const shapes=LG.map(([o,hs])=>{const sh=new THREE.Shape(pts(o));hs.forEach(h=>sh.holes.push(new THREE.Path(pts(h))));return sh});
  const geo=new THREE.ExtrudeGeometry(shapes,{depth:.8,bevelEnabled:true,bevelThickness:.08,bevelSize:.07,bevelSegments:3,curveSegments:1});
  geo.center();
  const face=new THREE.MeshPhysicalMaterial({color:0xffd60a,metalness:.85,roughness:.2,clearcoat:1,clearcoatRoughness:.08});
  const side=new THREE.MeshStandardMaterial({color:0x121214,metalness:.9,roughness:.28});
  const logo=new THREE.Mesh(geo,[face,side]);logo.castShadow=true;
  const G=new THREE.Group();G.add(logo);S.add(G);
  // floor
  const gm=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.55}));gm.rotation.x=-Math.PI/2;gm.position.y=-3.1;gm.receiveShadow=true;S.add(gm);
  const cv=document.createElement('canvas');cv.width=cv.height=256;const cx=cv.getContext('2d'),gr=cx.createRadialGradient(128,128,10,128,128,128);
  gr.addColorStop(0,'rgba(255,214,10,.5)');gr.addColorStop(.6,'rgba(255,214,10,.12)');gr.addColorStop(1,'rgba(255,214,10,0)');cx.fillStyle=gr;cx.fillRect(0,0,256,256);
  const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(13,13),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));glow.rotation.x=-Math.PI/2;glow.position.y=-3.09;S.add(glow);
  const ring=new THREE.Mesh(new THREE.RingGeometry(3.5,3.56,128),new THREE.MeshBasicMaterial({color:0xffd60a,transparent:true,opacity:.7}));ring.rotation.x=-Math.PI/2;ring.position.y=-3.08;S.add(ring);
  // lights
  S.add(new THREE.HemisphereLight(0xffffff,0x111111,.25));
  const d=new THREE.DirectionalLight(0xffffff,2.2);d.position.set(5,9,7);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:30});d.shadow.bias=-.0008;S.add(d);
  const yl=new THREE.PointLight(0xffd60a,1.6,30);yl.position.set(-6,1,5);S.add(yl);
  // spin and drag
  const auto=reduce?0:.7;
  let ang=-.5,vel=auto,drag=false,lx=0,my=0,vis=true,last=performance.now();
  addEventListener('pointermove',e=>{my=e.clientY/innerHeight-.5});
  box.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;box.setPointerCapture(e.pointerId);box.style.cursor='grabbing'});
  box.addEventListener('pointermove',e=>{if(drag){const dx=(e.clientX-lx)*.01;ang+=dx;vel=dx*60;lx=e.clientX}});
  const rel=()=>{drag=false;box.style.cursor='grab'};box.addEventListener('pointerup',rel);box.addEventListener('pointercancel',rel);
  if('IntersectionObserver' in window)new IntersectionObserver(en=>{vis=en[0].isIntersecting}).observe(box);
  function size(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;R.setSize(w,h);C.aspect=w/h;C.position.set(0,.8,Math.max(12.5,9/(.573*(w/h))));C.lookAt(0,.1,0);C.updateProjectionMatrix()}
  new ResizeObserver(size).observe(box);size();
  (function loop(now){
   requestAnimationFrame(loop);
   const dt=Math.min(.05,(now-last)/1000);last=now;
   if(!vis||$('#v-home').hidden)return;
   if(!drag){vel+=(auto-vel)*.02;ang+=vel*dt}
   G.rotation.y=ang;G.rotation.x=my*.14-.04;
   G.position.y=reduce?0:Math.sin(now/900)*.08;
   R.render(S,C);
  })(last);
 }catch(err){box.textContent=''}
})();
