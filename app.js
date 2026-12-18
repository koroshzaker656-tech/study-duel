const $=id=>document.getElementById(id);
const fa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const key=()=>new Date().toLocaleDateString("en-CA");
let logs=JSON.parse(localStorage.getItem("study_duel_logs")||"[]"),startAt=null,tick=null;
function save(){localStorage.setItem("study_duel_logs",JSON.stringify(logs));render()}
function today(){return logs.filter(x=>x.day===key())}
function pretty(ms){let n=Math.round(ms/60000),h=Math.floor(n/60),m=n%60;return h?`${fa(h)} ساعت و ${fa(m)} دقیقه`:`${fa(m)} دقیقه`}
function timerText(ms){let s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),z=s%60;return [h,m,z].map(v=>fa(String(v).padStart(2,"0"))).join(":")}
function render(){let arr=today(),sum=arr.reduce((a,x)=>a+x.ms,0),all=logs.reduce((a,x)=>a+x.ms,0);let t=`${fa(Math.floor(sum/3600000))}:${fa(String(Math.floor(sum%3600000/60000)).padStart(2,"0"))}`;$("total").textContent=t;$("friendTotal").textContent=t;$("points").textContent=fa(Math.floor(all/60000));$("sessions").textContent=fa(logs.length);$("count").textContent=fa(arr.length)+" مورد";$("logs").innerHTML=arr.length?arr.slice().reverse().map(x=>`<div class="log"><b>${x.label}</b><span>${pretty(x.ms)}</span></div>`).join(""):'<div class="empty">هنوز چیزی ثبت نکردی؛ اولین جلسه‌ات رو شروع کن ✦</div>'}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function net(){let on=navigator.onLine;$("net").classList.toggle("online",on);$("net").querySelector("span").textContent=on?"آنلاین · ذخیره روی گوشی":"آفلاین · ذخیره روی گوشی"}
window.addEventListener("online",net);window.addEventListener("offline",net);net();
$("start").onclick=()=>{if(startAt)return;startAt=Date.now();$("start").disabled=true;$("stop").disabled=false;$("timerState").textContent="در حال مطالعه";$("clockHint").textContent="تمرکز ادامه دارد";tick=setInterval(()=>$("clock").textContent=timerText(Date.now()-startAt),250);toast("تایمر شروع شد؛ حتی آفلاین هم کار می‌کنه")};
$("stop").onclick=()=>{if(!startAt)return;let ms=Date.now()-startAt;clearInterval(tick);logs.push({day:key(),ms,label:"جلسه تایمردار · "+new Date().toLocaleTimeString("fa-IR",{hour:"2-digit",minute:"2-digit"})});startAt=null;$("clock").textContent="۰۰:۰۰:۰۰";$("clockHint").textContent="جلسه ثبت شد";$("timerState").textContent="آفرین!";$("start").disabled=false;$("stop").disabled=true;save();toast("زمان روی همین گوشی ذخیره شد")};
function calc(){let a=$("from").value,b=$("to").value;if(!a||!b)return 0;let [h1,m1]=a.split(":").map(Number),[h2,m2]=b.split(":").map(Number);let x=h1*60+m1,y=h2*60+m2;if(y<=x)y+=1440;return(y-x)*60000}
function updatePreview(){$("preview").textContent="مدت بازه: "+pretty(calc())}
$("from").onchange=updatePreview;$("to").onchange=updatePreview;updatePreview();
$("add").onclick=()=>{let ms=calc();if(ms<=0||ms>24*60*60000){toast("ساعت‌ها رو بررسی کن");return}logs.push({day:key(),ms,label:`ثبت دستی · ${$("from").value} تا ${$("to").value}`});save();toast("بازه به گزارش امروز اضافه شد")};
$("invite").onclick=async()=>{let msg="بیا توی رقابت مطالعه Study Duel با من! کد دعوت: KOROSH-87Z";if(navigator.share){try{await navigator.share({title:"Study Duel",text:msg})}catch(e){}}else if(navigator.clipboard){navigator.clipboard.writeText(msg);toast("متن دعوت کپی شد")}else toast("کد دعوت: KOROSH-87Z")};
window.addEventListener("online",()=>toast("اینترنت وصل شد؛ فعلاً آمار فقط روی این گوشی ذخیره می‌شود."));
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();