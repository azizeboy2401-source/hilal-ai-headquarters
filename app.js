const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const deptData=[
['strategy','Strateji ve Yönetim','Şirket hedefleri, yol haritası, proje portföyü ve karar koordinasyonu.','CEO ofisiyle ortak çalışır'],
['research','Araştırma ve İstihbarat','Pazar, rakip, trend, platform ve fırsat araştırması.','Kaynak doğrulaması zorunlu'],
['finance','Finans ve Ticaret','Bütçe, maliyet, fiyatlandırma, nakit akışı ve kârlılık.','Harcamalar Hilal onayına bağlı'],
['brand','Marka ve Pazarlama','Marka konumlandırma, sosyal medya, reklam ve büyüme.','Üç iş koluna hizmet verir'],
['creative','Yaratıcı Stüdyo','Sanat yönetimi, tasarım, senaryo, metin ve görsel dil.','İş koluna göre uzmanlaşır'],
['production','Prodüksiyon ve Yayın','Ürün, video, animasyon, kurgu, yayın ve teslim süreçleri.','Üretim kapasitesini gözetir'],
['technology','Teknoloji ve Otomasyon','Yazılım, veri, entegrasyon, otomasyon ve altyapı.','API anahtarları sunucuda tutulur'],
['quality','Kalite ve Güvenlik','Çıktı denetimi, telif, gizlilik, hesap güvenliği ve onaylar.','Yayın öncesi kontrol noktası']
];
const businessNames={lunera:'STUDIO LUNERA',animation:'HİLAL ANIMATION STUDIOS',media:'HİLAL DIGITAL MEDIA',shared:'Ortak merkez'};
let tasks=JSON.parse(localStorage.getItem('hilal_tasks')||'null')||[
{id:1,name:'LUNERA sosyal medya kuruluş planı',business:'lunera',department:'Marka ve Pazarlama',priority:'Yüksek',status:'inbox'},
{id:2,name:'Animasyon dizisi konsept dosyası',business:'animation',department:'Yaratıcı Stüdyo',priority:'Normal',status:'inbox'},
{id:3,name:'Bağımsız YouTube kanal formatları',business:'media',department:'Araştırma ve İstihbarat',priority:'Normal',status:'doing'},
{id:4,name:'HİLAL AI organizasyon yapısı',business:'shared',department:'Strateji ve Yönetim',priority:'Yüksek',status:'review'}
];
let commands=JSON.parse(localStorage.getItem('hilal_commands')||'[]');
function toast(t){let el=$('#toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2300)}
function showPage(id){$$('.page').forEach(p=>p.classList.toggle('show',p.id===id));$$('.nav[data-page]').forEach(n=>n.classList.toggle('active',n.dataset.page===id));let titles={overview:'Genel Bakış',office:'Sanal Ofis',departments:'Departmanlar',tasks:'Görev Merkezi',command:'Claude Komuta'};$('#pageTitle').textContent=titles[id]||id;$('.sidebar').classList.remove('open');}
$$('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.goto)));
$('#menuBtn').addEventListener('click',()=>$('.sidebar').classList.toggle('open'));
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{let f=b.dataset.filter;showPage('tasks');renderTasks(f)}));
function renderDepts(){ $('#departmentList').innerHTML=deptData.map(d=>`<article class="dept-card"><h3>${d[1]}</h3><p>${d[2]}</p><div class="dept-meta"><span>${d[3]}</span><b>Claude rolü</b></div></article>`).join('')}
function saveTasks(){localStorage.setItem('hilal_tasks',JSON.stringify(tasks));renderTasks()}
function renderTasks(filter='all'){let ids=['inbox','doing','review','done'];ids.forEach(id=>{$('#'+id).innerHTML='';});let visible=tasks.filter(t=>filter==='all'||t.business===filter);visible.forEach(t=>{let col=$('#'+t.status);if(!col)return;let card=document.createElement('div');card.className='task-card';card.innerHTML=`<b>${escapeHtml(t.name)}</b><small>${businessNames[t.business]||t.business} · ${escapeHtml(t.department||'Departman belirtilmedi')}</small><small>Öncelik: ${escapeHtml(t.priority)}</small><div class="task-actions"><button data-prev="${t.id}">←</button><button data-next="${t.id}">İlerle →</button></div>`;col.appendChild(card)});ids.forEach(id=>$('#count-'+id).textContent=$('#'+id).children.length);$('#openCount').textContent=tasks.filter(t=>t.status!=='done').length.toString().padStart(2,'0');$$('[data-next]').forEach(b=>b.onclick=()=>moveTask(+b.dataset.next,1));$$('[data-prev]').forEach(b=>b.onclick=()=>moveTask(+b.dataset.prev,-1))}
function moveTask(id,dir){let order=['inbox','doing','review','done'];let t=tasks.find(x=>x.id===id);if(!t)return;t.status=order[Math.max(0,Math.min(3,order.indexOf(t.status)+dir))];saveTasks()}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('#addTaskBtn').onclick=()=>$('#taskDialog').showModal();
$('#createTask').onclick=(e)=>{e.preventDefault();let name=$('#taskName').value.trim();if(!name)return;tasks.unshift({id:Date.now(),name,business:$('#taskBusiness').value,department:$('#taskDepartment').value.trim(),priority:$('#taskPriority').value,status:'inbox'});saveTasks();$('#taskDialog').close();$('#taskForm').reset();toast('Görev oluşturuldu.')};
$$('[data-dept]').forEach(b=>b.addEventListener('click',()=>{let d=deptData.find(x=>x[0]===b.dataset.dept);toast(d[1]+' · '+d[2])}));
function renderCommands(){let el=$('#commandList');el.innerHTML=commands.length?commands.map(c=>`<div class="command-item">${escapeHtml(c.text)}<small>${escapeHtml(c.dept)} · ${new Date(c.date).toLocaleString('tr-TR')}</small></div>`).join(''):'Henüz talimat yok.'}
$('#saveCommand').onclick=()=>{let text=$('#commandText').value.trim();if(!text){toast('Önce bir talimat yaz.');return}commands.unshift({text,dept:businessNames[$('#commandDept').value]||'Tüm şirket',date:new Date().toISOString()});localStorage.setItem('hilal_commands',JSON.stringify(commands));$('#commandText').value='';renderCommands();toast('Talimat taslağı bu cihaza kaydedildi.')};
renderDepts();renderTasks();renderCommands();
if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
