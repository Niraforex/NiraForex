(function(){
var $=function(i){return document.getElementById(i)};
var fmt=function(n){return n.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})};
var D,mode="buy";
function link(el,href,text){el.textContent="";var a=document.createElement("a");a.href=href;a.textContent=text;el.appendChild(a)}
function init(d){
  D=d;
  var rates=(d.rates||[]).filter(function(r){return /^[A-Z]{3}$/.test(r.code)&&isFinite(r.sell)&&isFinite(r.buy)});
  D.rates=rates;
  $("brand").textContent=$("fBrand").textContent=d.business||"";
  document.title=(d.business||"")+" – Currency Exchange & Travel Money";
  $("tagline").textContent=d.tagline||"";
  if(/^logo\.(svg|png|jpg|webp)$/.test(d.logo||""))$("logo").src=d.logo+"?v="+encodeURIComponent(d.updated||"");
  $("updated").textContent=d.updated||"";
  $("cAddr").textContent=d.address||"";$("cHours").textContent=d.hours||"";
  $("licence").textContent=d.licence||"";
  var digits=String(d.phone||"").replace(/[^\d+]/g,"");
  if(d.phone)link($("cPhone"),"tel:"+digits,d.phone);
  if(/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(d.email||""))link($("cEmail"),"mailto:"+d.email,d.email);
  $("yr").textContent=new Date().getFullYear();
  if(!rates.length){
    var tr=document.createElement("tr"),td=document.createElement("td");
    td.colSpan=3;td.textContent="Rates are currently unavailable. Please contact the business for a confirmed quote.";
    tr.appendChild(td);$("rateRows").appendChild(tr);
    $("cur").disabled=true;$("amt").disabled=true;$("tabBuy").disabled=true;$("tabSell").disabled=true;
    $("resLabel").textContent="Calculator unavailable";$("resVal").textContent="–";
    $("resRate").textContent="Current rates have not been configured.";
  }
  rates.forEach(function(r){
    var o=document.createElement("option");o.value=r.code;o.textContent=r.code+" – "+r.name;$("cur").appendChild(o);
    var tr=document.createElement("tr");
    [[r.code+" · "+r.name,""],["₹ "+fmt(+r.sell),"num"],["₹ "+fmt(+r.buy),"num"]].forEach(function(c){
      var td=document.createElement("td");td.textContent=c[0];if(c[1])td.className=c[1];tr.appendChild(td)});
    $("rateRows").appendChild(tr);
  });
  calc();
}
function calc(){
  if(!D||!D.rates.length)return;
  var r=D.rates.filter(function(x){return x.code===$("cur").value})[0]||D.rates[0];
  var a=parseFloat($("amt").value)||0,rate=mode==="buy"?r.sell:r.buy;
  $("resLabel").textContent=mode==="buy"?"You pay":"You receive";
  $("resVal").textContent="₹ "+fmt(a*rate);
  $("resRate").textContent="at ₹ "+fmt(+rate)+" per "+r.code+" (indicative)";
}
function setMode(m){mode=m;$("tabBuy").setAttribute("aria-pressed",m==="buy");$("tabSell").setAttribute("aria-pressed",m==="sell");calc()}
$("tabBuy").onclick=function(){setMode("buy")};
$("tabSell").onclick=function(){setMode("sell")};
$("cur").onchange=calc;$("amt").oninput=calc;
$("wa").onclick=function(){
  var n=String(D&&D.whatsapp||"").replace(/\D/g,"");if(!n){alert("WhatsApp contact has not been configured yet.");return;}
  var t="Hi "+(D.business||"")+", I am "+($("name").value||"a customer")+". "+($("msg").value||"Please share today's rates.");
  window.open("https://wa.me/"+n+"?text="+encodeURIComponent(t),"_blank","noopener,noreferrer");
};
fetch("data.json",{cache:"no-store"}).then(function(r){return r.json()}).then(init).catch(function(){
  $("rateRows").textContent="Rates are unavailable right now. Please contact us.";
});
})();
