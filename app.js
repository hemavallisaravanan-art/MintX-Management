/* ---------- design-system state ---------- */
function toggleTheme(){const r=document.documentElement;const cur=r.getAttribute('data-theme');r.setAttribute('data-theme',cur==='dark'?'light':'dark')}

/* ---------- sample data ---------- */
let projects=[];
let clients=[];
let tasks=[];
let notifications=[];
let documents=[];
let teamMembers=[];
let counters={p:101,c:1,t:201,n:1,d:1,tm:1};
let role='admin'; let CURRENT_DEV=''; let ADMIN_NAME='Admin User';
const TEAM_MEMBERS=['Admin User','Alex Kumar','Priya R','Dev Team A'];
const DOC_CATEGORIES=['Agreement','Requirements','Design Files','Report','Client Approval','Technical Documentation','Other'];
function currentUserName(){return CURRENT_DEV||ADMIN_NAME}
function addNotification(to,text,taskId){notifications.push({id:'N'+(counters.n++),to,text,taskId:taskId||null,date:'2026-11-29',read:false})}
function teamNames(){return teamMembers.map(m=>m.name)}
const ROLES=['Super Admin','Admin','Project Manager','Developer','Designer'];
const ROLE_DESC={'Super Admin':'Full administrative control over all modules, financials, user accounts and system settings.','Admin':'Full administrative control over all modules, financials, and settings.','Project Manager':'Manages projects, clients and tasks; can approve task reviews and view financial summaries.','Developer':'Views and works on assigned tasks, comments and collaborates on tickets.','Designer':'Views and works on assigned design tasks, comments and collaborates on tickets.'};
const PERMISSION_MODULES=[
 {key:'dashboard',label:'Dashboard',icon:'📊',perms:[{key:'view',label:'View',desc:'View operational dashboard'},{key:'financials',label:'Financial Metrics',desc:'View dashboard financial charts and metrics'}]},
 {key:'projects',label:'Projects',icon:'📁',perms:[{key:'view',label:'View',desc:'View projects directory and workspaces'},{key:'create',label:'Create',desc:'Create new projects'},{key:'edit',label:'Edit',desc:'Edit project details'},{key:'delete',label:'Delete',desc:'Delete projects'}]},
 {key:'clients',label:'Clients',icon:'🤝',perms:[{key:'view',label:'View',desc:'View client accounts and details'},{key:'create',label:'Create',desc:'Create new client accounts'},{key:'edit',label:'Edit',desc:'Edit client account details'},{key:'delete',label:'Delete',desc:'Delete client accounts'}]},
 {key:'tasks',label:'Tasks',icon:'✅',perms:[{key:'view',label:'View',desc:'View assigned and team tasks'},{key:'create',label:'Create',desc:'Create and assign new tasks'},{key:'edit',label:'Edit',desc:'Edit task details'},{key:'delete',label:'Delete',desc:'Delete tasks'},{key:'approve',label:'Approve',desc:'Approve or request changes on submitted tasks'}]},
 {key:'team',label:'Team & Roles',icon:'👥',perms:[{key:'view',label:'View',desc:'View the employee directory'},{key:'create',label:'Create',desc:'Add new team members'},{key:'edit',label:'Edit',desc:'Edit team member details'},{key:'delete',label:'Delete',desc:'Remove team members'},{key:'managePerms',label:'Manage Permissions',desc:'Edit role-based access permissions'}]},
 {key:'documents',label:'Document Vault',icon:'📄',perms:[{key:'view',label:'View',desc:'View stored documents'},{key:'create',label:'Create',desc:'Upload new documents'},{key:'edit',label:'Edit',desc:'Upload new versions'},{key:'delete',label:'Delete',desc:'Delete documents'}]},
 {key:'bills',label:'Bills / Invoices',icon:'🧾',perms:[{key:'view',label:'View',desc:'View bills and invoices'},{key:'create',label:'Create',desc:'Create new invoices'},{key:'edit',label:'Edit',desc:'Edit invoice details'},{key:'delete',label:'Delete',desc:'Delete invoices'}]},
 {key:'payments',label:'Payments',icon:'💳',perms:[{key:'view',label:'View',desc:'View payment records'},{key:'create',label:'Create',desc:'Record new payments'},{key:'edit',label:'Edit',desc:'Edit payment records'},{key:'delete',label:'Delete',desc:'Delete payment records'}]},
 {key:'expenses',label:'Expenses',icon:'📉',perms:[{key:'view',label:'View',desc:'View expense records'},{key:'create',label:'Create',desc:'Log new expenses'},{key:'edit',label:'Edit',desc:'Edit expense records'},{key:'delete',label:'Delete',desc:'Delete expense records'}]},
 {key:'domains',label:'Domains',icon:'🌐',perms:[{key:'view',label:'View',desc:'View domain inventory'},{key:'create',label:'Create',desc:'Add new domains'},{key:'edit',label:'Edit',desc:'Edit domain details'},{key:'delete',label:'Delete',desc:'Remove domains'}]},
 {key:'hosting',label:'Hosting',icon:'🖥️',perms:[{key:'view',label:'View',desc:'View hosting inventory'},{key:'create',label:'Create',desc:'Add new hosting accounts'},{key:'edit',label:'Edit',desc:'Edit hosting details'},{key:'delete',label:'Delete',desc:'Remove hosting accounts'}]}
];
let rolePermissions={};
let currentPermRole='Super Admin';
function totalPermsCount(){return PERMISSION_MODULES.reduce((a,m)=>a+m.perms.length,0)}
function defaultPerm(role,modKey,permKey){
 if(role==='Super Admin'||role==='Admin')return true;
 if(role==='Project Manager'){
  if(modKey==='dashboard')return true;
  if(['projects','clients','tasks','documents'].includes(modKey))return permKey!=='delete';
  if(modKey==='team')return permKey==='view';
  if(['bills','payments','expenses'].includes(modKey))return permKey==='view';
  return false;
 }
 if(modKey==='dashboard')return permKey==='view';
 if(modKey==='tasks')return permKey==='view';
 if(modKey==='documents')return permKey==='view';
 return false;
}
function ensureRolePerms(role){
 if(rolePermissions[role])return rolePermissions[role];
 const obj={};
 PERMISSION_MODULES.forEach(m=>{obj[m.key]={}; m.perms.forEach(p=>{obj[m.key][p.key]=defaultPerm(role,m.key,p.key)})});
 rolePermissions[role]=obj; return obj;
}
function showToast(msg){
 let el=document.getElementById('toastRoot');
 el.textContent=msg; el.classList.add('show');
 clearTimeout(window._toastTimer);
 window._toastTimer=setTimeout(()=>el.classList.remove('show'),2500);
}
function isValidName(v){return /^[A-Za-z][A-Za-z\s.'-]{1,49}$/.test((v||'').trim())}
function isValidEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v||'').trim())}
function isValidPhone(v){return /^[0-9][0-9\s-]{6,14}$/.test((v||'').trim())}
function fieldError(id,msg){
 let el=document.getElementById('ferr-'+id);
 if(!el){
  el=document.createElement('div'); el.id='ferr-'+id; el.className='ferr';
  const field=document.getElementById(id);
  if(field)field.insertAdjacentElement('afterend',el);
 }
 if(el)el.textContent=msg||'';
}
function liveValidateName(id){const v=document.getElementById(id).value; if(!v.trim())fieldError(id,''); else if(!isValidName(v))fieldError(id,'Name can only contain letters and spaces.'); else fieldError(id,'');}
function liveValidateEmail(id){const v=document.getElementById(id).value; if(!v.trim())fieldError(id,''); else if(!isValidEmail(v))fieldError(id,'Enter a valid email address (must contain @ and a domain).'); else fieldError(id,'');}
function liveValidatePhone(id){const v=document.getElementById(id).value; if(!v.trim())fieldError(id,''); else if(!isValidPhone(v))fieldError(id,'Phone number can only contain digits.'); else fieldError(id,'');}
function renderRolePreview(){
 const sel=document.getElementById('m-tmrole'); if(!sel)return;
 const role=sel.value;
 const perms=ensureRolePerms(role);
 const total=totalPermsCount();
 const granted=PERMISSION_MODULES.reduce((a,m)=>a+m.perms.filter(p=>perms[m.key][p.key]).length,0);
 const box=document.getElementById('rolePreview'); if(!box)return;
 box.innerHTML=`<div class="accesswrap">
  <div class="accesshead"><b>🔎 Access Summary — ${role}</b><span class="badge" style="background:var(--slate-tint);color:var(--muted)">${granted} of ${total} granted</span></div>
  <div class="accesslist">${PERMISSION_MODULES.map(m=>{
    const allowed=m.perms.filter(p=>perms[m.key][p.key]);
    return `<div class="accessrow"><div class="accessmod">${m.icon} ${m.label}</div>
     <div class="accessperms">${allowed.length?allowed.map(p=>`<span class="permchip ok">✓ ${p.label}</span>`).join(''):'<span class="permchip no">No access</span>'}</div></div>`;
  }).join('')}</div>
 </div>`;
}

/* ---------- nav config ---------- */
const navGroups=[
 {label:'Workspace',items:[
   {id:'dashboard',ico:'🏠',label:'Dashboard'},
   {id:'projects',ico:'📁',label:'Projects'},
   {id:'clients',ico:'🤝',label:'Clients'},
   {id:'tasks',ico:'✅',label:'Tasks',badge:true},
   {id:'documents',ico:'📄',label:'Document Vault',badge:true},
   {id:'teamroles',ico:'👥',label:'Team & Roles'},
 ]},
 {label:'Finance & Billing',items:[
   {id:'bills',ico:'🧾',label:'Bills / Invoices',placeholder:true},
   {id:'payments',ico:'💳',label:'Payments',placeholder:true},
   {id:'expenses',ico:'📉',label:'Expenses',placeholder:true},
 ]},
 {label:'Infrastructure & Assets',items:[
   {id:'domains',ico:'🌐',label:'Domains',placeholder:true},
   {id:'hosting',ico:'🖥️',label:'Hosting',placeholder:true},
 ]}
];
let currentPage='dashboard';

function renderNav(){
 const root=document.getElementById('navroot');
 root.innerHTML=navGroups.map(g=>`<div class="grouplabel">${g.label}</div>`+g.items.map(it=>{
   const count=badgeCount(it.id);
   return `<div class="navitem ${currentPage===it.id?'active':''}" onclick="goTo('${it.id}')">
     <span class="ico">${it.ico}</span><span class="label">${it.label}</span>
     ${it.badge && count>0?`<span class="badge-count">${count}</span>`:''}
   </div>`;
 }).join('')).join('');
}
function unreadCount(){const me=currentUserName();return notifications.filter(n=>n.to===me && !n.read).length}

function goTo(id){
 currentPage=id;
 const conf=navGroups.flatMap(g=>g.items).find(i=>i.id===id);
 document.getElementById('pageTitle').textContent=conf.label;
 document.getElementById('pageCrumb').textContent=navGroups.find(g=>g.items.includes(conf)).label+' / '+conf.label;
 renderNav(); renderPage(); closeBell();
}

function switchRole(v){
  const m=v==='admin'?null:teamMembers.find(x=>x.id===v);
  if(m){
    role=(m.role==='Super Admin'||m.role==='Admin')?'admin':'dev';
    CURRENT_DEV=m.name;
    document.getElementById('profAv').textContent=initials(m.name);
    document.getElementById('profName').textContent=m.name;
    document.getElementById('profRole').textContent=m.role;
  } else {
    role='admin'; CURRENT_DEV='';
    document.getElementById('profAv').textContent='AU';
    document.getElementById('profName').textContent=ADMIN_NAME;
    document.getElementById('profRole').textContent='Administrator';
  }
  document.body.className='role-'+(role==='dev'?'developer':'admin');
  renderNav(); renderBellCount(); renderPage();
}

/* ---------- bell ---------- */
function renderBellCount(){
 const c=unreadCount();
 const el=document.getElementById('bellCount'); el.hidden=c===0; el.textContent=c;
}
function toggleBell(){
 const panel=document.getElementById('bellPanel');
 if(panel.innerHTML){panel.innerHTML='';return}
 const me=currentUserName();
 const list=notifications.filter(n=>n.to===me).slice().reverse();
 const unread=list.filter(n=>!n.read).length;
 panel.innerHTML=`<div class="bellpanel" style="width:340px"><h4 style="display:flex;justify-content:space-between;align-items:center">Notifications <span style="font-weight:600;color:var(--muted);font-size:11px">${unread} unread</span></h4>
  <div style="padding:8px 12px;border-bottom:1px solid var(--border);text-align:right"><button class="vt" ${unread?'':'disabled'} onclick="markAllRead()">Mark all as read</button></div>
  ${list.length?list.map(n=>`<div class="notif" style="opacity:${n.read?0.6:1};border-left:3px solid ${n.read?'transparent':'var(--primary)'}"><b>${n.read?'':'● '}${esc(n.text)}</b><div class="meta">${n.date}</div>
   <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:4px">
    ${needsAccept(n)?`<button class="vt" onclick="acceptFromNotif('${n.id}')">Accept task</button>`:''}
    ${n.taskId?`<button class="vt" onclick="viewTaskFromNotif('${n.id}')">View Task →</button>`:''}
    ${n.read?'':`<button class="vt" onclick="markNotifRead('${n.id}')">Mark as read</button>`}
   </div></div>`).join(''):'<div class="notif">No notifications yet.</div>'}
 </div>`;
}
function closeBell(){document.getElementById('bellPanel').innerHTML=''}
function viewTaskFromNotif(nid){
 const n=notifications.find(x=>x.id===nid); if(n)n.read=true;
 closeBell(); renderNav(); renderBellCount();
 if(n && n.taskId){goTo('tasks'); openTaskDetail(n.taskId);} else goTo('tasks');
}

/* ---------- page renderers ---------- */
function renderPage(){
 renderRoleSwitch();
 const c=document.getElementById('content');
 if(currentPage==='dashboard'){c.innerHTML=dashboardHTML()+userMgmtHTML(); renderUserTable();}
 else if(currentPage==='projects'){c.innerHTML=projectsHTML(); filterProjects();}
 else if(currentPage==='clients'){c.innerHTML=clientsHTML(); filterClients();}
 else if(currentPage==='tasks'){c.innerHTML=tasksHTML(); filterTasks();}
 else if(currentPage==='documents'){c.innerHTML=documentsHTML(); filterDocuments();}
 else if(currentPage==='teamroles'){c.innerHTML=teamHTML()+teamsPanelHTML(); filterTeam(); renderTeamCards();}
 else if(currentPage==='bills'){c.innerHTML=billsHTML(); filterBills();}
 else if(currentPage==='payments'){c.innerHTML=paymentsHTML(); refreshPayments();}
 else if(currentPage==='expenses'){c.innerHTML=expensesHTML(); refreshExpenses();}
 else c.innerHTML=placeholderHTML();
 renderBellCount();
}
function placeholderHTML(){
 return `<div class="panel placeholder"><div class="ico">🧩</div><h3>Design pending</h3>
 <p>This module exists in the live app but hasn't been audited yet. Share screenshots of the current ${document.getElementById('pageTitle').textContent} page and we'll design it next.</p></div>`;
}

function dashboardHTML(){
 const active=projects.filter(p=>p.status==='In Progress').length;
 const completed=projects.filter(p=>p.status==='Completed').length;
 const delayed=projects.filter(p=>p.status==='Delayed').length;
 const revenue=payments.filter(p=>!p.reversed).reduce((s,p)=>s+p.amount,0);
 const outstanding=issuedInvoices().reduce((a,i)=>a+balanceOf(i),0);
 return `<div class="panel bannerpanel" style="background:linear-gradient(135deg,var(--primary),var(--primary-d));color:#fff;border:none">${BANNER_ART}
   <h2 style="margin:0 0 4px;color:#fff">MintX SaaS Operations Dashboard</h2>
   <p style="margin:0;opacity:.9">Business operations tracking at a glance.</p></div>
 <div class="stats">
   ${stat(active,'Active Projects')}${stat(completed,'Completed Projects')}${stat(delayed,'Delayed Projects')}
   ${stat('$'+revenue.toLocaleString(),'Collected Revenue')}${stat('$'+Math.round(outstanding).toLocaleString(),'Outstanding Balance')}
   ${stat(clients.length,'Total Clients (User Mgmt)')}
 </div>
 <div class="panel"><h3 style="margin-top:0">Recent Project Activity</h3>
 ${projects.slice(0,3).map(p=>`<div style="padding:8px 0;border-bottom:1px solid var(--border);font-size:13px">${p.name} — ${badgeHTML(p.status)} <span style="color:var(--muted)">updated recently</span></div>`).join('')}</div>
 <div class="panel"><h3 style="margin-top:0">Recent Task Activity</h3>
 ${tasks.slice(0,3).map(t=>`<div style="padding:8px 0;border-bottom:1px solid var(--border);font-size:13px">${t.name} → ${t.assignee} ${badgeHTML(t.status)}</div>`).join('')}</div>
 <div class="panel"><button class="btn btn-primary" onclick="goTo('projects');openProjectModal()">+ New Project</button>
 <button class="btn btn-ghost" style="margin-left:8px" onclick="goTo('tasks')">📊 Analytics & Reports</button></div>`;
}
function stat(n,l){return `<div class="stat"><div class="n">${n}</div><div class="l">${l}</div></div>`}
function badgeHTML(v){return `<span class="badge b-${v.toLowerCase().replace(/[\\s\\/]/g,'')}">${v}</span>`}

function projectsHTML(){
 return `<div class="pagehead"><div><h2>Projects</h2><p>Manage and track all your projects in one place.</p></div>
 <button class="btn btn-primary admin-only" onclick="openProjectModal()">+ Add Project</button></div>
 <div class="stats" id="projStats"></div>
 <div class="panel filters">
  <input type="text" id="pf-search" placeholder="Search name, client, stack…" oninput="filterProjects()">
  <select id="pf-status" onchange="filterProjects()"><option value="">All Statuses</option><option>Planning</option><option>In Progress</option><option>Completed</option><option>Delayed</option><option>On Hold</option></select>
  <select id="pf-type" onchange="filterProjects()"><option value="">All Types</option><option>Web Development</option><option>Mobile Application</option><option>Software Development</option><option>UI/UX Design</option><option>Other</option></select>
  <select id="pf-priority" onchange="filterProjects()"><option value="">All Priorities</option><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select>
  <button class="btn btn-ghost reset" onclick="resetProjects()">Reset</button>
 </div>
 <div class="panel tablewrap"><table><thead><tr><th>Project</th><th>Client</th><th>Type</th><th>Stack</th><th>Due</th><th>Budget</th><th>Priority</th><th>Status</th><th>Progress</th><th>Team</th><th></th></tr></thead><tbody id="projBody"></tbody></table></div>`;
}
function filterProjects(){
 const s=(document.getElementById('pf-search').value||'').toLowerCase();
 const st=document.getElementById('pf-status').value, ty=document.getElementById('pf-type').value, pr=document.getElementById('pf-priority').value;
 const rows=projects.filter(p=>(!st||p.status===st)&&(!ty||p.type===ty)&&(!pr||p.priority===pr)&&
   (p.name.toLowerCase().includes(s)||p.client.toLowerCase().includes(s)||p.stack.toLowerCase().includes(s)));
 document.getElementById('projStats').innerHTML=
  stat(projects.length,'Total Projects')+stat(projects.filter(p=>p.status==='In Progress').length,'In Progress')+
  stat(projects.filter(p=>p.status==='Completed').length,'Completed')+stat(projects.filter(p=>p.status==='Planning').length,'Planning')+
  stat(projects.filter(p=>p.status==='Delayed'||p.status==='On Hold').length,'Delayed / On Hold')+
  stat('$'+projects.reduce((a,p)=>a+p.budget,0).toLocaleString(),'Total Portfolio');
 document.getElementById('projBody').innerHTML=rows.length?rows.map(p=>`<tr>
  <td><b>${p.name}</b><div style="color:var(--muted);font-size:11px">${p.id}</div></td><td>${p.client}</td><td>${p.type}</td><td>${p.stack}</td>
  <td>${p.due}</td><td>$${p.budget.toLocaleString()}</td><td>${badgeHTML(p.priority)}</td><td>${badgeHTML(p.status)}</td>
  <td>${p.progress}%</td><td>${esc(teamLabel(p))}<div style="color:var(--muted);font-size:11px;white-space:normal;min-width:160px">${esc(teamMemberNames(p))}</div></td>
  <td><button class="rowbtn" title="View project" onclick="viewProject('${p.id}')">👁</button><button class="rowbtn admin-only" title="Edit project" onclick="openEditProject('${p.id}')">✏️</button><button class="rowbtn admin-only" title="Delete project" onclick="if(confirm('Delete this project? This cannot be undone.'))delRow('projects','${p.id}')">🗑</button></td></tr>`).join(''):
  `<tr><td colspan="11" class="empty">No projects match your filters.</td></tr>`;
}
function resetProjects(){['pf-search'].forEach(id=>document.getElementById(id).value='');['pf-status','pf-type','pf-priority'].forEach(id=>document.getElementById(id).value='');filterProjects()}

function clientsHTML(){
 return `<div class="pagehead"><div><h2>Clients</h2><p>Manage your clients and business relationships.</p></div>
 <button class="btn btn-primary admin-only" onclick="openClientModal()">+ Add Client</button></div>
 <div class="stats" id="cliStats"></div>
 <div class="panel filters">
  <input type="text" id="cf-search" placeholder="Search name, email, company, phone…" oninput="filterClients()">
  <select id="cf-status" onchange="filterClients()"><option value="">All Statuses</option><option>Active</option><option>Inactive</option><option>Lead</option></select>
  <button class="btn btn-ghost reset" onclick="resetClients()">Reset</button>
 </div>
 <div class="panel tablewrap"><table><thead><tr><th>Client</th><th>Email</th><th>Phone</th><th>Company</th><th>Type</th><th>Projects</th><th>Registered</th><th>Status</th><th></th></tr></thead><tbody id="cliBody"></tbody></table></div>`;
}
function filterClients(){
 const s=(document.getElementById('cf-search').value||'').toLowerCase(); const st=document.getElementById('cf-status').value;
 const rows=clients.filter(c=>(!st||c.status===st)&&(c.name.toLowerCase().includes(s)||c.email.toLowerCase().includes(s)||c.company.toLowerCase().includes(s)||c.phone.includes(s)));
 document.getElementById('cliStats').innerHTML=stat(clients.length,'Total Clients')+stat(clients.filter(c=>c.status==='Active').length,'Active Clients')+
  stat(clients.filter(c=>c.type==='Corporate').length,'Corporate Accounts')+stat(clients.filter(c=>c.status!=='Active').length,'Inactive / Leads');
 document.getElementById('cliBody').innerHTML=rows.length?rows.map(c=>`<tr>
  <td><b>${c.name}</b><div style="color:var(--muted);font-size:11px">${c.id}</div></td><td>${c.email}</td><td>${c.phone}</td><td>${c.company}</td><td>${c.type}</td>
  <td>${c.projects}</td><td>${c.reg}</td><td>${badgeHTML(c.status)}</td>
  <td><button class="rowbtn" title="View client" onclick="viewClient('${c.id}')">👁</button><button class="rowbtn admin-only" title="Edit client" onclick="openEditClient('${c.id}')">✏️</button><button class="rowbtn admin-only" title="Delete client" onclick="if(confirm('Delete this client? This cannot be undone.'))delRow('clients','${c.id}')">🗑</button></td></tr>`).join(''):
  `<tr><td colspan="9" class="empty">No clients match your filters.</td></tr>`;
}
function resetClients(){document.getElementById('cf-search').value='';document.getElementById('cf-status').value='';filterClients()}

function tasksHTML(){
 const projectNames=[...new Set(projects.map(p=>p.name))];
 const assignees=[...new Set(tasks.map(t=>t.assignee))];
 return `<div class="pagehead"><div><h2>Tasks</h2><p>Track deliverables, assignees, deadlines and project milestones.</p></div>
 <button class="btn btn-primary admin-only" onclick="openTaskModal()">+ New Task</button></div>
 <div class="stats" id="taskStats"></div>
 <div class="panel filters">
  <input type="text" id="tf-search" placeholder="Search task name/description…" oninput="filterTasks()">
  <select id="tf-status" onchange="filterTasks()"><option value="">All Statuses</option><option>To Do</option><option>In Progress</option><option>Pending Review</option><option>Changes Requested</option><option>Completed</option><option>Overdue</option></select>
  <select id="tf-priority" onchange="filterTasks()"><option value="">All Priorities</option><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select>
  <select id="tf-project" onchange="filterTasks()"><option value="">All Projects</option>${projectNames.map(n=>`<option>${n}</option>`).join('')}</select>
  <select id="tf-assignee" onchange="filterTasks()" class="admin-only"><option value="">All Assignees</option>${assignees.map(n=>`<option>${n}</option>`).join('')}</select>
  <button class="btn btn-ghost reset" onclick="resetTasks()">Reset</button>
 </div>
 <div class="panel tablewrap"><table><thead><tr><th>Task</th><th>Project</th><th>Assignee</th><th>Assigned by</th><th>Priority</th><th>Status</th><th>Assigned</th><th>Deadline</th><th></th></tr></thead><tbody id="taskBody"></tbody></table></div>`;
}
function filterTasks(){
 const s=(document.getElementById('tf-search').value||'').toLowerCase();
 const st=document.getElementById('tf-status').value, pr=document.getElementById('tf-priority').value, pj=document.getElementById('tf-project').value;
 const asg=document.getElementById('tf-assignee')?document.getElementById('tf-assignee').value:'';
 let pool=role==='dev'?tasks.filter(t=>t.assignee===CURRENT_DEV):tasks;
 const rows=pool.filter(t=>(!st||t.status===st)&&(!pr||t.priority===pr)&&(!pj||t.project===pj)&&(!asg||t.assignee===asg)&&
   (t.name.toLowerCase().includes(s)||t.desc.toLowerCase().includes(s)));
 document.getElementById('taskStats').innerHTML=stat(pool.length,'Total Tasks')+stat(pool.filter(t=>t.status==='To Do').length,'To Do')+
  stat(pool.filter(t=>t.status==='In Progress').length,'In Progress')+stat(pool.filter(t=>t.status==='Pending Review').length,'Pending Review')+
  stat(pool.filter(t=>t.status==='Completed').length,'Completed')+stat(pool.filter(t=>t.status==='Overdue').length,'Overdue');
 document.getElementById('taskBody').innerHTML=rows.length?rows.map(t=>{
  const isNew=!t.accepted && t.assignee===currentUserName();
  return `<tr class="${isNew?'newrow':''}" onclick="openTaskDetail('${t.id}')" style="cursor:pointer">
  <td><b>${t.name}</b>${isNew?'<span class="badge b-new">NEW</span>':''}<div style="color:var(--muted);font-size:11px">${t.id}</div></td>
  <td>${t.project}</td><td>${t.assignee}</td><td>${t.by}</td><td>${badgeHTML(t.priority)}</td><td>${badgeHTML(t.status)}</td>
  <td>${t.assigned}</td><td>${t.due}</td>
  <td onclick="event.stopPropagation()"><button class="rowbtn" onclick="openTaskDetail('${t.id}')">👁</button><button class="rowbtn admin-only" title="Edit task" onclick="openEditTask('${t.id}')">✏️</button><button class="rowbtn admin-only" title="Delete task" onclick="if(confirm('Delete this task? This cannot be undone.'))delRow('tasks','${t.id}')">🗑</button></td></tr>`;
 }).join(''):`<tr><td colspan="9" class="empty">No tasks match your filters.</td></tr>`;
}
function resetTasks(){document.getElementById('tf-search').value='';['tf-status','tf-priority','tf-project'].forEach(id=>document.getElementById(id).value='');if(document.getElementById('tf-assignee'))document.getElementById('tf-assignee').value='';filterTasks()}
function delRow(kind,id){
 if(kind==='projects')projects=projects.filter(x=>x.id!==id);
 if(kind==='clients')clients=clients.filter(x=>x.id!==id);
 if(kind==='tasks')tasks=tasks.filter(x=>x.id!==id);
 if(kind==='documents')documents=documents.filter(x=>x.id!==id);
 if(kind==='team')teamMembers=teamMembers.filter(x=>x.id!==id);
 renderPage(); renderNav();
}

/* ---------- modals ---------- */
function closeModal(){document.getElementById('modalRoot').innerHTML=''}
function openProjectModal(){
 document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
 <h3>Add Project</h3>
 <div class="field"><label>Project name</label><input id="m-name"></div>
 <div class="field"><label>Client</label><select id="m-client">${clients.length?clients.map(c=>`<option>${c.name}</option>`).join(''):'<option value="">No clients yet — add one first</option>'}</select></div>
 <div class="field"><label>Description</label><textarea id="m-desc" rows="2"></textarea></div>
 <div class="field"><label>Type</label><select id="m-type"><option>Web Development</option><option>Mobile Application</option><option>Software Development</option><option>UI/UX Design</option><option>Other</option></select></div>
 <div class="field"><label>Technology stack</label><input id="m-stack"></div>
 <div class="field"><label>Priority</label><select id="m-priority"><option>Low</option><option>Medium</option><option selected>High</option><option>Urgent</option></select></div>
 <div class="field"><label>Start date</label><input type="date" id="m-start"></div>
 <div class="field"><label>Expected completion</label><input type="date" id="m-due"></div>
 <div class="field"><label>Budget ($)</label><input type="number" id="m-budget"></div>
 <div class="field"><label>Assigned team</label>${teamSelectHTML('m-team','')}</div>
 <div class="field"><label>Status</label><select id="m-status"><option>Planning</option><option>In Progress</option><option>Completed</option><option>Delayed</option><option>On Hold</option></select></div>
 <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveProject()">Save Project</button></div>
 </div></div>`;
}
function saveProject(){
 const v=id=>document.getElementById(id).value;
 if(!v('m-name'))return alert('Project name is required.');
 const t=teams.find(x=>x.id===v('m-team'));
 const p={id:'PRJ-'+(counters.p++),name:v('m-name'),client:v('m-client'),type:v('m-type'),stack:v('m-stack')||'—',
  start:v('m-start')||'2026-11-29',due:v('m-due')||'2026-12-31',budget:Number(v('m-budget'))||0,priority:v('m-priority'),
  status:v('m-status'),team:t?t.name:'Unassigned',teamId:t?t.id:'',progress:0,desc:v('m-desc')};
 projects.push(p);
 if(t)t.members.forEach(m=>addNotification(m.name,'You were added to project "'+p.name+'" ('+t.name+')',null));
 closeModal(); renderPage(); showToast('✅ Project created'+(t?' and team notified.':'.'));
}
function openClientModal(){
 document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
 <h3>Add Client</h3>
 <div class="field"><label>Client name</label><input id="m-cname" placeholder="e.g. Priya Sharma" oninput="liveValidateName('m-cname')"></div>
 <div class="field"><label>Email</label><input id="m-cemail" placeholder="e.g. priya@company.com" oninput="liveValidateEmail('m-cemail')"></div>
 <div class="field"><label>Phone</label><input id="m-cphone" placeholder="e.g. 9876543210" oninput="liveValidatePhone('m-cphone')"></div>
 <div class="field"><label>Company</label><input id="m-ccompany"></div>
 <div class="field"><label>Type</label><select id="m-ctype"><option>Corporate</option><option>SMB</option></select></div>
 <div class="field"><label>Address</label><input id="m-caddr"></div>
 <div class="field"><label>Notes</label><textarea id="m-cnotes" rows="2"></textarea></div>
 <div class="field"><label>Status</label><select id="m-cstatus"><option>Active</option><option>Inactive</option><option>Lead</option></select></div>
 <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveClient()">Save Client</button></div>
 </div></div>`;
}
function saveClient(){
 const v=id=>document.getElementById(id).value;
 ['m-cname','m-cemail','m-cphone'].forEach(id=>fieldError(id,''));
 let ok=true;
 const nameV=v('m-cname'), emailV=v('m-cemail'), phoneV=v('m-cphone');
 if(!nameV.trim()){fieldError('m-cname','Name is required.'); ok=false;}
 else if(!isValidName(nameV)){fieldError('m-cname','Name can only contain letters and spaces.'); ok=false;}
 if(emailV.trim() && !isValidEmail(emailV)){fieldError('m-cemail','Enter a valid email address (must contain @ and a domain).'); ok=false;}
 if(phoneV.trim() && !isValidPhone(phoneV)){fieldError('m-cphone','Phone number can only contain digits.'); ok=false;}
 if(!ok)return;
 clients.push({id:'CLT-'+String(++counters.c).padStart(2,'0'),name:nameV,email:emailV,phone:phoneV,
  company:v('m-ccompany'),address:v('m-caddr'),notes:v('m-cnotes'),type:v('m-ctype'),projects:0,reg:'2026-11-29',status:v('m-cstatus')});
 closeModal(); renderPage(); showToast('✅ Client added successfully.');
}
function openTaskModal(){
 document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
 <h3>Add Task</h3>
 <div class="field"><label>Task name</label><input id="m-tname"></div>
 <div class="field"><label>Description</label><textarea id="m-tdesc" rows="2"></textarea></div>
 <div class="field"><label>Project</label><select id="m-tproject">${projects.length?projects.map(p=>`<option>${p.name}</option>`).join(''):'<option value="">No projects yet — add one first</option>'}</select></div>
 <div class="field"><label>Assignee</label><select id="m-tassignee">${teamNames().map(n=>`<option>${n}</option>`).join('')}</select></div>
 <div class="field"><label>Priority</label><select id="m-tpriority"><option>Low</option><option selected>Medium</option><option>High</option><option>Urgent</option></select></div>
 <div class="field"><label>Status</label><select id="m-tstatus"><option>To Do</option><option>In Progress</option></select></div>
 <div class="field"><label>Deadline</label><input type="date" id="m-tdue"></div>
 <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveTask()">Create Task</button></div>
 </div></div>`;
}
function saveTask(){
 const v=id=>document.getElementById(id).value;
 if(!v('m-tname'))return alert('Task name is required.');
 const t={id:'TSK-'+(counters.t++),name:v('m-tname'),project:v('m-tproject'),desc:v('m-tdesc')||'—',assignee:v('m-tassignee'),
  by:currentUserName(),priority:v('m-tpriority'),status:v('m-tstatus'),assigned:'2026-11-29',due:v('m-tdue')||'2026-12-15',
  accepted:false,comments:[]};
 tasks.push(t);
 addNotification(t.assignee,`New task assigned: "${t.name}"`,t.id);
 closeModal(); goTo('tasks');
}

/* ---------- task detail: accept / review workflow / discussion ---------- */
function openTaskDetail(id){
 const t=tasks.find(x=>x.id===id); if(!t)return;
 const me=currentUserName();
 const isAssignee=t.assignee===me, isManager=(t.by===me)||role==='admin';
 let actions='';
 if(isAssignee && !t.accepted) actions+=`<button class="btn btn-primary" onclick="acceptTask('${t.id}')">✅ Accept Task</button>`;
 if(isAssignee && t.accepted && (t.status==='To Do'||t.status==='In Progress'||t.status==='Changes Requested'))
   actions+=`<button class="btn btn-primary" onclick="markComplete('${t.id}')">Mark as Complete</button>`;
 if(isManager && t.status==='Pending Review'){
   actions+=`<button class="btn btn-primary" onclick="approveTask('${t.id}')">✅ Approve</button>
   <button class="btn btn-ghost" onclick="requestChanges('${t.id}')">Request Changes</button>`;
 }
 document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal taskmodal">
 <h3>${t.name} ${!t.accepted?'<span class="badge b-new">NEW</span>':''}</h3>
 <div class="detailgrid">
  <div><div class="k">Project</div>${t.project}</div><div><div class="k">Status</div>${badgeHTML(t.status)}</div>
  <div><div class="k">Assignee</div>${t.assignee} ${t.accepted?'<span style="color:var(--primary);font-size:11px">· accepted</span>':'<span style="color:var(--muted);font-size:11px">· not yet accepted</span>'}</div>
  <div><div class="k">Assigned by</div>${t.by}</div>
  <div><div class="k">Priority</div>${badgeHTML(t.priority)}</div><div><div class="k">Deadline</div>${t.due}</div>
 </div>
 <div style="font-size:13px;margin-bottom:10px">${t.desc}</div>
 <div class="actionrow">${actions||'<span style="color:var(--muted);font-size:12.5px">No actions available for your role at this stage.</span>'}</div>
 <h4 style="margin:0 0 6px;font-size:13px">Discussion</h4>
 <div class="thread" id="thread-${t.id}">${renderComments(t)}</div>
 <div class="commentbox">
  <textarea id="cm-text-${t.id}" placeholder="Write a comment… use @Name to mention someone"></textarea>
  <div class="commentrow">
   <select id="cm-mention-${t.id}" onchange="insertMention('${t.id}',this.value);this.value=''"><option value="">+ @mention…</option>${teamNames().map(n=>`<option>${n}</option>`).join('')}</select>
   <input type="file" id="cm-file-${t.id}" multiple>
   <button class="btn btn-primary" onclick="addComment('${t.id}')">Post</button>
  </div>
 </div>
 <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Close</button></div>
 </div></div>`;
}
function renderComments(t){
 if(!t.comments||!t.comments.length)return '<div style="color:var(--muted);font-size:12.5px">No comments yet.</div>';
 return t.comments.map(c=>`<div class="comment"><b>${c.author}</b><div class="meta">${c.date}</div>
  ${escapeMentions(c.text)}
  ${c.attachments&&c.attachments.length?c.attachments.map(a=>`<span class="attachchip">📎 ${a}</span>`).join(''):''}
 </div>`).join('');
}
function escapeMentions(text){return text.replace(/@([A-Za-z ]+?)(?=[\s,.!?]|$)/g,m=>`<span class="mention">${m}</span>`)}
function insertMention(id,name){if(!name)return; const ta=document.getElementById('cm-text-'+id); ta.value+=(ta.value&&!ta.value.endsWith(' ')?' ':'')+'@'+name+' '; ta.focus()}
function addComment(id){
 const t=tasks.find(x=>x.id===id); if(!t)return;
 const ta=document.getElementById('cm-text-'+id); const text=ta.value.trim();
 const fileInput=document.getElementById('cm-file-'+id);
 if(!text)return;
 const author=currentUserName();
 const attachments=fileInput&&fileInput.files?Array.from(fileInput.files).map(f=>f.name):[];
 t.comments=t.comments||[];
 t.comments.push({id:'C'+Math.random().toString(36).slice(2,7),author,date:'2026-11-29',text,attachments});
 teamNames().forEach(n=>{
   if(n!==author && text.includes('@'+n)) addNotification(n,`${author} mentioned you on "${t.name}"`,t.id);
 });
 openTaskDetail(id); renderNav(); renderBellCount();
}
function acceptTask(id){
 const t=tasks.find(x=>x.id===id); if(!t)return;
 t.accepted=true; if(t.status==='To Do')t.status='In Progress';
 addNotification(t.by,`${t.assignee} accepted task "${t.name}"`,t.id);
 openTaskDetail(id); renderNav(); renderPage();
}
function markComplete(id){
 const t=tasks.find(x=>x.id===id); if(!t)return;
 t.status='Pending Review';
 addNotification(t.by,`${t.assignee} marked "${t.name}" complete — awaiting your review`,t.id);
 openTaskDetail(id); renderNav(); renderPage();
}
function approveTask(id){
 const t=tasks.find(x=>x.id===id); if(!t)return;
 t.status='Completed';
 addNotification(t.assignee,`"${t.name}" was approved by ${t.by}`,t.id);
 openTaskDetail(id); renderNav(); renderPage();
}
function requestChanges(id){
 const t=tasks.find(x=>x.id===id); if(!t)return;
 const note=prompt('What changes are needed?'); if(note===null)return;
 t.status='Changes Requested';
 t.comments=t.comments||[];
 t.comments.push({id:'C'+Math.random().toString(36).slice(2,7),author:t.by,date:'2026-11-29',text:'Changes requested: '+(note||'(no details given)'),attachments:[]});
 addNotification(t.assignee,`${t.by} requested changes on "${t.name}"`,t.id);
 openTaskDetail(id); renderNav(); renderPage();
}

/* ---------- document vault ---------- */
function documentsHTML(){
 const relNames=[...new Set([...projects.map(p=>p.name),...clients.map(c=>c.name),...tasks.map(t=>t.name)])];
 return `<div class="pagehead"><div><h2>Document Vault</h2><p>Project agreements, requirements, design files, reports and approvals in one place.</p></div>
 <button class="btn btn-primary admin-only" onclick="openDocumentModal()">+ Upload Document</button></div>
 <div class="stats" id="docStats"></div>
 <div class="panel filters">
  <input type="text" id="df-search" placeholder="Search document name…" oninput="filterDocuments()">
  <select id="df-category" onchange="filterDocuments()"><option value="">All Categories</option>${DOC_CATEGORIES.map(c=>`<option>${c}</option>`).join('')}</select>
  <select id="df-reltype" onchange="filterDocuments()"><option value="">All Related To</option><option>Project</option><option>Client</option><option>Task</option></select>
  <button class="btn btn-ghost reset" onclick="resetDocuments()">Reset</button>
 </div>
 <div class="panel tablewrap"><table><thead><tr><th>Document</th><th>Category</th><th>Related To</th><th>Uploaded By</th><th>Date</th><th>Version</th><th>Access</th><th></th></tr></thead><tbody id="docBody"></tbody></table></div>`;
}
function filterDocuments(){
 const s=(document.getElementById('df-search').value||'').toLowerCase();
 const cat=document.getElementById('df-category').value, rt=document.getElementById('df-reltype').value;
 let pool=documents.filter(d=>role==='admin'||d.permission==='All team');
 const rows=pool.filter(d=>(!cat||d.category===cat)&&(!rt||d.relatedType===rt)&&d.name.toLowerCase().includes(s));
 document.getElementById('docStats').innerHTML=stat(pool.length,'Total Documents')+stat(pool.filter(d=>d.relatedType==='Project').length,'Project Docs')+
  stat(pool.filter(d=>d.relatedType==='Client').length,'Client Docs')+stat(pool.filter(d=>d.relatedType==='Task').length,'Task Docs');
 document.getElementById('docBody').innerHTML=rows.length?rows.map(d=>`<tr>
  <td><b>${d.name}</b></td><td>${d.category}</td><td>${d.relatedType}: ${d.relatedName}</td><td>${d.uploadedBy}</td><td>${d.date}</td>
  <td>v${d.versions.length}</td><td>${d.permission==='Admin only'?'🔒 Admin only':'👥 All team'}</td>
  <td><button class="rowbtn" onclick="openDocVersions('${d.id}')">📜</button><button class="rowbtn admin-only" onclick="uploadNewVersion('${d.id}')">⬆️</button><button class="rowbtn admin-only" onclick="if(confirm('Delete this document? This cannot be undone.'))delRow('documents','${d.id}')">🗑</button></td></tr>`).join(''):
  `<tr><td colspan="8" class="empty">No documents match your filters.</td></tr>`;
}
function resetDocuments(){document.getElementById('df-search').value='';document.getElementById('df-category').value='';document.getElementById('df-reltype').value='';filterDocuments()}
function relatedOptions(type){
 if(type==='Project')return projects.map(p=>p.name);
 if(type==='Client')return clients.map(c=>c.name);
 return tasks.map(t=>t.name);
}
function openDocumentModal(){
 document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
 <h3>Upload Document</h3>
 <div class="field"><label>Document name</label><input id="m-dname"></div>
 <div class="field"><label>Category</label><select id="m-dcat">${DOC_CATEGORIES.map(c=>`<option>${c}</option>`).join('')}</select></div>
 <div class="field"><label>Related to</label><select id="m-dreltype" onchange="refreshRelatedSelect()"><option>Project</option><option>Client</option><option>Task</option></select></div>
 <div class="field"><label>&nbsp;</label><select id="m-drelname"></select></div>
 <div class="field"><label>Access permission</label><select id="m-dperm"><option>Admin only</option><option>All team</option></select></div>
 <div class="field"><label>File</label><input type="file" id="m-dfile"></div>
 <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveDocument()">Save Document</button></div>
 </div></div>`;
 refreshRelatedSelect();
}
function refreshRelatedSelect(){
 const type=document.getElementById('m-dreltype').value;
 const opts=relatedOptions(type);
 document.getElementById('m-drelname').innerHTML=opts.length?opts.map(n=>`<option>${n}</option>`).join(''):'<option value="">None available yet</option>';
}
function saveDocument(){
 const v=id=>document.getElementById(id).value;
 if(!v('m-dname'))return alert('Document name is required.');
 const fileInput=document.getElementById('m-dfile');
 const fname=(fileInput.files&&fileInput.files[0])?fileInput.files[0].name:v('m-dname');
 const relName=v('m-drelname')||'—';
 const doc={id:'DOC-'+(counters.d++),name:v('m-dname'),category:v('m-dcat'),relatedType:v('m-dreltype'),relatedName:relName,
  uploadedBy:currentUserName(),date:'2026-11-29',permission:v('m-dperm'),versions:[{v:1,file:fname,date:'2026-11-29',by:currentUserName()}]};
 documents.push(doc);
 const proj=projects.find(p=>p.name===relName), t=proj?teamOf(proj):null;
 let notified=0;
 if(t)t.members.forEach(m=>{if(m.name!==currentUserName()){addNotification(m.name,'New document in '+proj.name+': "'+doc.name+'" uploaded by '+currentUserName(),null);notified++;}});
 closeModal(); renderPage(); showToast('✅ Document saved'+(notified?' · '+notified+' team member(s) notified.':'.'));
}
function openDocVersions(id){
 const d=documents.find(x=>x.id===id); if(!d)return;
 document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
 <h3>${d.name} — Version History</h3>
 <div class="verlist">${d.versions.slice().reverse().map(v=>`<div><b>v${v.v}</b> — ${v.file} <span style="color:var(--muted)">· ${v.by} · ${v.date}</span></div>`).join('')}</div>
 <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Close</button></div>
 </div></div>`;
}
function uploadNewVersion(id){
 const d=documents.find(x=>x.id===id); if(!d)return;
 const fname=prompt('New version file name (e.g. agreement-v'+(d.versions.length+1)+'.pdf):');
 if(!fname)return;
 d.versions.push({v:d.versions.length+1,file:fname,date:'2026-11-29',by:currentUserName()});
 renderPage();
}

/* ---------- team & roles ---------- */
function teamHTML(){
 return `<div class="pagehead"><div><h2>Team & Roles</h2><p>Organize employee directory, roles, contact info and project assignments.</p></div>
 <div><button class="btn btn-ghost admin-only" onclick="openRolePermissions()">🛡️ Role Permissions</button>
 <button class="btn btn-primary admin-only" style="margin-left:8px" onclick="openTeamModal()">+ Add Team Member</button></div></div>
 <div class="stats" id="teamStats"></div>
 <div class="panel filters">
  <input type="text" id="tmf-search" placeholder="Search by name, email, phone, role…" oninput="filterTeam()">
  <select id="tmf-role" onchange="filterTeam()"><option value="">All Roles</option><option>Super Admin</option><option>Admin</option><option>Project Manager</option><option>Developer</option><option>Designer</option></select>
  <select id="tmf-status" onchange="filterTeam()"><option value="">All Statuses</option><option>Active</option><option>Inactive</option></select>
  <button class="btn btn-ghost reset" onclick="resetTeam()">Reset</button>
 </div>
 <div class="panel tablewrap"><table><thead><tr><th>Name</th><th>Role</th><th>Contact Information</th><th>Assigned Projects</th><th>Assigned Tasks</th><th>Status</th><th>Actions</th></tr></thead><tbody id="teamBody"></tbody></table></div>`;
}
function filterTeam(){
 const s=(document.getElementById('tmf-search').value||'').toLowerCase();
 const rf=document.getElementById('tmf-role').value, sf=document.getElementById('tmf-status').value;
 const rows=teamMembers.filter(m=>(!rf||m.role===rf)&&(!sf||m.status===sf)&&
  (m.name.toLowerCase().includes(s)||m.email.toLowerCase().includes(s)||m.phone.includes(s)||m.role.toLowerCase().includes(s)));
 const mgmt=teamMembers.filter(m=>m.role==='Super Admin'||m.role==='Admin'||m.role==='Project Manager').length;
 const devs=teamMembers.filter(m=>m.role==='Developer'||m.role==='Designer').length;
 document.getElementById('teamStats').innerHTML=
  stat(teamMembers.length,'Total Members')+stat(teamMembers.filter(m=>m.status==='Active').length,'Active Status')+
  stat(mgmt,'Management & Leads')+stat(devs,'Devs & Designers');
 document.getElementById('teamBody').innerHTML=rows.length?rows.map(m=>{
  const ap=projectsOf(m).length;
  const at=tasks.filter(t=>t.assignee===m.name).length;
  return `<tr><td><b>${m.name}</b></td><td>${m.role}</td><td>${m.email}<br><span style="color:var(--muted)">${m.phone}</span></td>
  <td>${ap}</td><td>${at}</td><td>${badgeHTML(m.status)}</td>
  <td><button class="rowbtn" title="View member" onclick="viewTeam('${m.id}')">👁</button><button class="rowbtn admin-only" title="Edit member" onclick="openEditTeam('${m.id}')">✏️</button><button class="rowbtn admin-only" title="Delete member" onclick="if(confirm('Remove this team member? This cannot be undone.'))delRow('team','${m.id}')">🗑</button></td></tr>`;
 }).join(''):`<tr><td colspan="7" class="empty">No team members yet — add your first one.</td></tr>`;
}
function resetTeam(){document.getElementById('tmf-search').value='';document.getElementById('tmf-role').value='';document.getElementById('tmf-status').value='';filterTeam()}
function openTeamModal(){
 document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
 <h3>Add Team Member</h3>
 <div class="field"><label>Full name</label><input id="m-tmname" placeholder="e.g. Priya" oninput="liveValidateName('m-tmname')"></div>
 <div class="field"><label>Email</label><input id="m-tmemail" placeholder="e.g. priya@mintx.com" oninput="liveValidateEmail('m-tmemail')"></div>
 <div class="field"><label>Phone</label><input id="m-tmphone" placeholder="e.g. 9876543210" oninput="liveValidatePhone('m-tmphone')"></div>
 <div class="field"><label>Role</label><select id="m-tmrole" onchange="renderRolePreview()"><option>Super Admin</option><option>Admin</option><option>Project Manager</option><option selected>Developer</option><option>Designer</option></select>
  <div id="rolePreview"></div></div>
 <div class="field"><label>Status</label><select id="m-tmstatus"><option>Active</option><option>Inactive</option></select></div>
 <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveTeamMember()">Save Member</button></div>
 </div></div>`;
 renderRolePreview();
}
function saveTeamMember(){
 const v=id=>document.getElementById(id).value;
 ['m-tmname','m-tmemail','m-tmphone'].forEach(id=>fieldError(id,''));
 let ok=true;
 const nameV=v('m-tmname'), emailV=v('m-tmemail'), phoneV=v('m-tmphone');
 if(!nameV.trim()){fieldError('m-tmname','Name is required.'); ok=false;}
 else if(!isValidName(nameV)){fieldError('m-tmname','Name can only contain letters and spaces.'); ok=false;}
 if(emailV.trim() && !isValidEmail(emailV)){fieldError('m-tmemail','Enter a valid email address (must contain @ and a domain).'); ok=false;}
 if(phoneV.trim() && !isValidPhone(phoneV)){fieldError('m-tmphone','Phone number can only contain digits.'); ok=false;}
 if(!ok)return;
 teamMembers.push({id:'TM-'+(counters.tm++),name:nameV,email:emailV||'—',phone:phoneV||'—',role:v('m-tmrole'),status:v('m-tmstatus')});
 closeModal(); renderPage(); showToast('✅ Team member added successfully.');
}
function openRolePermissions(){
 document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal permmodal">
 <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">
  <div style="display:flex;align-items:center;gap:8px"><b>🛡️ Select Role:</b>
   <select id="rp-role" onchange="currentPermRole=this.value;renderRolePermBody()">${ROLES.map(r=>`<option ${r===currentPermRole?'selected':''}>${r}</option>`).join('')}</select>
  </div>
  <div style="display:flex;gap:8px;flex-wrap:wrap">
   <button class="btn btn-ghost" onclick="setAllPerms(true)">✔️ Select All</button>
   <button class="btn btn-ghost" onclick="setAllPerms(false)">✖️ Clear All</button>
   <button class="btn btn-primary" onclick="savePermissions()">🛡️ Save Permissions</button>
  </div>
 </div>
 <div id="rp-body"></div>
 <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Close</button></div>
 </div></div>`;
 renderRolePermBody();
}
function renderRolePermBody(){
 const perms=ensureRolePerms(currentPermRole);
 const total=totalPermsCount();
 const granted=PERMISSION_MODULES.reduce((a,m)=>a+m.perms.filter(p=>perms[m.key][p.key]).length,0);
 document.getElementById('rp-body').innerHTML=`
 <div class="panel" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
  <div style="display:flex;align-items:center;gap:10px">
   <div class="avatar" style="background:var(--primary-tint);color:var(--primary-d)">🛡️</div>
   <div><b>${currentPermRole}</b> ${badgeHTML(currentPermRole)}<div style="color:var(--muted);font-size:12px">${ROLE_DESC[currentPermRole]}</div></div>
  </div>
  <div class="badge" style="background:var(--slate-tint);color:var(--muted)">${granted} of ${total} permissions granted</div>
 </div>
 <div class="permgrid">${PERMISSION_MODULES.map(m=>`
  <div class="permcard">
   <h5>${m.icon} ${m.label} <button class="rowbtn" style="font-size:11px;border:1px solid var(--border);border-radius:6px;padding:2px 8px" onclick="toggleModulePerms('${m.key}')">Toggle</button></h5>
   ${m.perms.map(p=>`<label class="permitem"><input type="checkbox" ${perms[m.key][p.key]?'checked':''} onchange="setPerm('${m.key}','${p.key}',this.checked)">
    <span><b style="font-size:12.5px">${p.label}</b><div class="d">${p.desc}</div></span></label>`).join('')}
  </div>`).join('')}</div>`;
}
function setPerm(modKey,permKey,val){ensureRolePerms(currentPermRole)[modKey][permKey]=val; renderRolePermBody();}
function toggleModulePerms(modKey){
 const perms=ensureRolePerms(currentPermRole);
 const mod=PERMISSION_MODULES.find(m=>m.key===modKey);
 const allOn=mod.perms.every(p=>perms[modKey][p.key]);
 mod.perms.forEach(p=>perms[modKey][p.key]=!allOn);
 renderRolePermBody();
}
function setAllPerms(val){
 const perms=ensureRolePerms(currentPermRole);
 PERMISSION_MODULES.forEach(m=>m.perms.forEach(p=>perms[m.key][p.key]=val));
 renderRolePermBody();
}
function savePermissions(){showToast('✅ '+currentPermRole+' permissions saved successfully.')}

/* ---------- bills / invoices ---------- */
const TODAY='2026-11-30';
const TERMS=[{label:'Due on receipt',days:0},{label:'Net 15',days:15},{label:'Net 30',days:30},{label:'Net 45',days:45}];
const PAY_METHODS=['Bank Transfer','UPI','Cash','Cheque','Card'];
let invoices=[];
let payments=[];
let invCounter=1;
let payCounter=1;
let billingSettings={taxRate:0};
let draftItems=[];
let editingInvId=null;
let isSaving=false;

function val(id){return document.getElementById(id).value}
function setText(id,t){document.getElementById(id).textContent=t}
function money(n){return '$'+(Math.round((Number(n)||0)*100)/100).toLocaleString()}
function esc(s){return String(s==null?'':s).split('&').join('&amp;').split('"').join('&quot;').split('<').join('&lt;').split('>').join('&gt;')}
function kv(k,v){return `<div class="kv"><span>${k}</span><b>${esc(v)}</b></div>`}
function addDays(s,n){const p=s.split('-').map(Number);return new Date(Date.UTC(p[0],p[1]-1,p[2]+n)).toISOString().slice(0,10)}
function prevMonth(s){const p=s.split('-').map(Number);return new Date(Date.UTC(p[0],p[1]-2,1)).toISOString().slice(0,7)}
function nextInvNo(){return 'INV-'+TODAY.slice(0,4)+'-'+String(invCounter++).padStart(4,'0')}

function calcInvoice(inv){
  const sub=inv.items.reduce((a,i)=>a+(Number(i.qty)||0)*(Number(i.price)||0),0);
  const disc=Math.min(Number(inv.discount)||0,sub);
  const tax=(sub-disc)*((Number(inv.taxRate)||0)/100);
  return {sub:sub,disc:disc,tax:tax,total:sub-disc+tax};
}
function paidFor(id){return payments.filter(p=>p.invId===id&&!p.reversed).reduce((a,p)=>a+p.amount,0)+advAllocs.filter(a=>a.invId===id&&!a.reversed).reduce((a,x)=>a+x.amount,0)}
function balanceOf(inv){return calcInvoice(inv).total-paidFor(inv.id)}
function invStatus(inv){
  if(inv.status==='Cancelled')return 'Cancelled';
  if(inv.status==='Draft')return 'Draft';
  if(balanceOf(inv)<=0.005)return 'Paid';
  if(inv.due<TODAY)return 'Overdue';
  return paidFor(inv.id)>0?'Partially Paid':'Sent';
}
function issuedInvoices(){return invoices.filter(i=>i.status!=='Draft'&&i.status!=='Cancelled')}
function canEdit(inv){return inv.status!=='Cancelled'&&paidFor(inv.id)<=0.005}
function canPay(inv){return inv.status!=='Draft'&&inv.status!=='Cancelled'&&balanceOf(inv)>0.005}
function projectBilling(p){
  const list=issuedInvoices().filter(i=>i.projectId===p.id);
  const invoiced=list.reduce((a,i)=>a+calcInvoice(i).total,0);
  const received=list.reduce((a,i)=>a+paidFor(i.id),0);
  const outstanding=invoiced-received;
  let status='Not Invoiced';
  if(list.length){
    if(list.some(i=>balanceOf(i)>0.005&&i.due<TODAY))status='Overdue';
    else if(outstanding<=0.005)status='Fully Paid';
    else if(received>0)status='Partially Paid';
    else status='Invoiced';
  }
  return {list:list,invoiced:invoiced,received:received,outstanding:outstanding,status:status};
}

function billsHTML(){
  if(role==='dev')return `<div class="pagehead"><div><h2>Bills / Invoices</h2><p>Manage project billing, generate invoices, track payments and monitor outstanding balances.</p></div></div>
  <div class="panel placeholder"><div class="ico">🔒</div><h3>Access restricted</h3><p>Your role does not have permission to view Bills / Invoices. Ask an administrator for access.</p></div>`;
  return `<div class="pagehead"><div><h2>Bills / Invoices</h2><p>Manage project billing, generate invoices, track payments and monitor outstanding balances.</p></div>
  <button class="btn btn-primary admin-only" onclick="openInvoiceForm(null)">+ Create Invoice</button></div>
  <div class="stats" id="billStats"></div>
  <div class="panel">
   <div class="sectitle">Project-Based Billing</div>
   <p style="margin:0 0 10px;color:var(--muted);font-size:12.5px">All projects from the Projects module. Generate an invoice directly from any project row.</p>
   <div class="tablewrap"><table><thead><tr><th>Project</th><th>Client</th><th>Type</th><th>Budget</th><th>Start</th><th>Due</th><th>Project Status</th><th>Invoiced</th><th>Received</th><th>Outstanding</th><th>Billing Status</th><th>Actions</th></tr></thead><tbody id="projBillBody"></tbody></table></div>
  </div>
  <div class="sectitle" style="margin:4px 2px 8px">Invoice Records</div>
  <div class="panel filters">
   <input type="text" id="bf-q" placeholder="Search invoice no., project, project ID, client…" oninput="filterBills()">
   <select id="bf-status" onchange="filterBills()"><option value="">All Invoice Statuses</option><option>Draft</option><option>Sent</option><option>Partially Paid</option><option>Paid</option><option>Overdue</option><option>Cancelled</option></select>
   <select id="bf-pay" onchange="filterBills()"><option value="">All Payment Statuses</option><option>Unpaid</option><option>Partially Paid</option><option>Fully Paid</option></select>
   <select id="bf-range" onchange="toggleCustomRange();filterBills()"><option value="">All Dates</option><option value="thisMonth">This Month</option><option value="lastMonth">Last Month</option><option value="custom">Custom Date Range</option></select>
   <input type="date" id="bf-from" onchange="filterBills()" hidden>
   <input type="date" id="bf-to" onchange="filterBills()" hidden>
   <button class="btn btn-ghost reset" onclick="resetBills()">Reset</button>
  </div>
  <div class="panel tablewrap"><table><thead><tr><th>Invoice No.</th><th>Project</th><th>Client</th><th>Invoice Date</th><th>Due Date</th><th>Total</th><th>Received</th><th>Balance</th><th>Status</th><th>Actions</th></tr></thead><tbody id="invBody"></tbody></table></div>`;
}

function renderBillStats(){
  const el=document.getElementById('billStats'); if(!el)return;
  const list=issuedInvoices();
  const invoiced=list.reduce((a,i)=>a+calcInvoice(i).total,0);
  const received=list.reduce((a,i)=>a+paidFor(i.id),0);
  const overdue=list.filter(i=>balanceOf(i)>0.005&&i.due<TODAY).reduce((a,i)=>a+balanceOf(i),0);
  const thisMonth=list.filter(i=>i.date.slice(0,7)===TODAY.slice(0,7)).reduce((a,i)=>a+calcInvoice(i).total,0);
  el.innerHTML=stat(money(invoiced),'Total Invoiced')+stat(money(received),'Total Received')+stat(money(invoiced-received),'Balance Due')+stat(money(overdue),'Overdue')+stat(money(thisMonth),'This Month')+stat(projects.length,'Total Projects');
}

function renderProjectBilling(){
  const el=document.getElementById('projBillBody'); if(!el)return;
  el.innerHTML=projects.length?projects.map(p=>{
    const b=projectBilling(p);
    return `<tr><td><b>${esc(p.name)}</b><div style="color:var(--muted);font-size:11px">${p.id}</div></td>
    <td>${esc(p.client)}</td><td>${esc(p.type)}</td><td>${money(p.budget)}</td><td>${p.start}</td><td>${p.due}</td>
    <td>${badgeHTML(p.status)}</td><td>${money(b.invoiced)}</td><td>${money(b.received)}</td><td>${money(b.outstanding)}</td>
    <td>${badgeHTML(b.status)}</td>
    <td style="white-space:nowrap"><button class="btn btn-primary admin-only" style="padding:6px 10px;font-size:12px" onclick="openInvoiceForm('${p.id}')">Generate Invoice</button>${b.list.length?` <button class="btn btn-ghost" style="padding:6px 10px;font-size:12px" onclick="filterInvoicesByProject('${p.id}')">View Invoices (${b.list.length})</button>`:''}</td></tr>`;
  }).join(''):`<tr><td colspan="12" class="empty">No projects yet. Projects added in the Projects module appear here automatically.</td></tr>`;
}

function renderInvoiceTable(){
  const el=document.getElementById('invBody'); if(!el)return;
  const q=val('bf-q').toLowerCase(), st=val('bf-status'), pay=val('bf-pay'), range=val('bf-range'), from=val('bf-from'), to=val('bf-to');
  const rows=invoices.filter(inv=>{
    const p=projects.find(x=>x.id===inv.projectId)||{name:'',id:'',client:''};
    const s=invStatus(inv), paid=paidFor(inv.id), bal=calcInvoice(inv).total-paid;
    const ps=paid<=0.005?'Unpaid':(bal<=0.005?'Fully Paid':'Partially Paid');
    if(q&&![inv.no,p.name,p.id,p.client].some(x=>String(x||'').toLowerCase().includes(q)))return false;
    if(st&&s!==st)return false;
    if(pay&&ps!==pay)return false;
    if(range==='thisMonth'&&inv.date.slice(0,7)!==TODAY.slice(0,7))return false;
    if(range==='lastMonth'&&inv.date.slice(0,7)!==prevMonth(TODAY))return false;
    if(range==='custom'){if(from&&inv.date<from)return false; if(to&&inv.date>to)return false;}
    return true;
  });
  el.innerHTML=rows.length?rows.map(inv=>{
    const p=projects.find(x=>x.id===inv.projectId)||{name:'—',client:'—'};
    const c=calcInvoice(inv), paid=paidFor(inv.id), bal=c.total-paid, s=invStatus(inv);
    const actions=[
      `<button class="rowbtn" title="View invoice" onclick="viewInvoice('${inv.id}')">👁</button>`,
      canEdit(inv)?`<button class="rowbtn admin-only" title="Edit invoice" onclick="openInvoiceForm(null,'${inv.id}')">✏️</button>`:'',
      `<button class="rowbtn" title="Print / save as PDF" onclick="printInvoice('${inv.id}')">📄</button>`,
      canPay(inv)?`<button class="rowbtn admin-only" title="Record payment" onclick="openPaymentForm('${inv.id}')">💳</button>`:'',
      inv.status==='Draft'?`<button class="rowbtn admin-only" title="Delete draft" onclick="deleteInvoice('${inv.id}')">🗑</button>`:(inv.status!=='Cancelled'?`<button class="rowbtn admin-only" title="Cancel invoice" onclick="cancelInvoice('${inv.id}')">⛔</button>`:'')
    ].join('');
    return `<tr><td><b>${esc(inv.no)}</b></td><td>${esc(p.name)}</td><td>${esc(p.client)}</td><td>${inv.date}</td><td>${inv.due}</td><td>${money(c.total)}</td><td>${money(paid)}</td><td>${money(bal)}</td><td>${badgeHTML(s)}</td><td style="white-space:nowrap">${actions}</td></tr>`;
  }).join(''):`<tr><td colspan="10" class="empty">${invoices.length?'No invoices match your filters.':'No invoices yet. Click Generate Invoice on a project above to create the first one.'}</td></tr>`;
}

function filterBills(){ if(role==='dev'||currentPage!=='bills')return; renderBillStats(); renderProjectBilling(); renderInvoiceTable(); }
function refreshBills(){ if(currentPage==='bills')filterBills(); }
function toggleCustomRange(){const c=val('bf-range')==='custom';document.getElementById('bf-from').hidden=!c;document.getElementById('bf-to').hidden=!c;}
function resetBills(){['bf-q','bf-from','bf-to','bf-status','bf-pay','bf-range'].forEach(id=>document.getElementById(id).value='');toggleCustomRange();filterBills();}
function filterInvoicesByProject(pid){document.getElementById('bf-q').value=pid;filterBills();document.getElementById('bf-q').scrollIntoView({behavior:'smooth',block:'center'});}
function deleteInvoice(id){const inv=invoices.find(i=>i.id===id);if(!inv)return;if(!confirm('Delete draft '+inv.no+'? This cannot be undone.'))return;invoices=invoices.filter(i=>i.id!==id);refreshBills();showToast('Draft '+inv.no+' deleted.');}
function cancelInvoice(id){const inv=invoices.find(i=>i.id===id);if(!inv)return;if(!confirm('Cancel invoice '+inv.no+'? It will be excluded from totals but kept in the records.'))return;inv.status='Cancelled';refreshBills();showToast('Invoice '+inv.no+' cancelled.');}
function printInvoice(id){downloadInvoicePdf(id);}

function openInvoiceForm(projectId,invId){
  editingInvId=invId||null;
  const ex=invId?invoices.find(i=>i.id===invId):null;
  if(!ex&&!projects.length){showToast('Add a project in the Projects module first.');return;}
  draftItems=ex?ex.items.map(i=>({desc:i.desc,qty:i.qty,price:i.price})):[{desc:'',qty:1,price:0}];
  const pid=ex?ex.projectId:(projectId||'');
  const termsDefault=ex?(ex.terms||'Net 30'):'Net 30';
  const date=ex?ex.date:TODAY;
  const due=ex?ex.due:addDays(TODAY,30);
  const paid=ex?paidFor(ex.id):0;
  const rate=ex?ex.taxRate:billingSettings.taxRate;
  const disc=ex?ex.discount:0;
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:880px">
  <h3>${ex?'Edit Invoice '+esc(ex.no):'Create Invoice'}</h3>
  <div class="invsec" style="margin-top:0;border-top:none;padding-top:0"><div class="sectitle">1 · Project</div>
   <div class="formgrid"><div class="field"><label>Project</label><select id="iv-project" onchange="renderPartyInfo()"><option value="">Select a project…</option>${projects.map(p=>`<option value="${p.id}" ${p.id===pid?'selected':''}>${esc(p.name)} (${p.id})</option>`).join('')}</select></div></div>
   <div id="iv-party" style="margin-top:10px"></div>
  </div>
  <div class="invsec"><div class="sectitle">2 · Invoice details</div>
   <div class="formgrid">
    <div class="field"><label>Invoice number</label><input disabled value="${ex?esc(ex.no):'Auto-generated on save'}"></div>
    <div class="field"><label>Invoice date</label><input type="date" id="iv-date" value="${date}" onchange="syncDue()"></div>
    <div class="field"><label>Payment terms</label><select id="iv-terms" onchange="syncDue()">${TERMS.map(t=>`<option ${t.label===termsDefault?'selected':''}>${t.label}</option>`).join('')}</select></div>
    <div class="field"><label>Due date</label><input type="date" id="iv-due" value="${due}"></div>
    <div class="field"><label>Invoice status</label><input disabled value="${ex?invStatus(ex):'Set by the button you choose'}"></div>
   </div>
  </div>
  <div class="invsec"><div class="sectitle">3 · Line items</div>
   <div class="tablewrap"><table class="itemtbl"><thead><tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th><th></th></tr></thead><tbody id="iv-items"></tbody></table></div>
   <button class="btn btn-ghost" style="margin-top:8px" onclick="addInvItem()">+ Add another item</button>
  </div>
  <div class="invsec"><div class="sectitle">4 · Financial summary</div>
   <div class="sumgrid">
    <div class="formgrid">
     <div class="field"><label>Discount ($)</label><input type="number" min="0" step="0.01" id="iv-disc" value="${disc}" oninput="recalcInvForm()"></div>
     <div class="field"><label>Tax rate (%) — configurable</label><input type="number" min="0" max="100" step="0.01" id="iv-taxrate" value="${rate}" oninput="recalcInvForm()"></div>
     <div class="field"><label>Amount received now ($)</label><input type="number" min="0" step="0.01" id="iv-received" value="${paid}" ${ex?'disabled':''} oninput="recalcInvForm()"></div>
     <div class="field"><label>Payment method</label><select id="iv-method" ${ex?'disabled':''}>${PAY_METHODS.map(m=>`<option>${m}</option>`).join('')}</select></div>
    </div>
    <div class="totalsbox">
     <div class="trow"><span>Subtotal</span><b id="iv-sub"></b></div>
     <div class="trow"><span>Discount</span><b id="iv-discv"></b></div>
     <div class="trow"><span>Tax</span><b id="iv-tax"></b></div>
     <div class="trow grand"><span>Total invoice amount</span><b id="iv-total"></b></div>
     <div class="trow"><span>Amount received</span><b id="iv-recv"></b></div>
     <div class="trow grand"><span>Balance due</span><b id="iv-balance"></b></div>
    </div>
   </div>
   ${ex?'<div style="font-size:11.5px;color:var(--muted);margin-top:6px">Payments on existing invoices are added with Record Payment.</div>':''}
  </div>
  <div class="invsec"><div class="sectitle">5 · Additional information</div>
   <div class="formgrid">
    <div class="field"><label>Notes</label><textarea id="iv-notes" rows="2" placeholder="Internal or client-facing notes">${ex?esc(ex.notes):''}</textarea></div>
    <div class="field"><label>Terms &amp; conditions</label><textarea id="iv-tc" rows="2" placeholder="e.g. Late payments may incur charges">${ex?esc(ex.tc):''}</textarea></div>
    <div class="field"><label>Payment instructions</label><textarea id="iv-pi" rows="2" placeholder="e.g. Bank name, account, UPI ID">${ex?esc(ex.pi):''}</textarea></div>
   </div>
  </div>
  <div class="modalfoot">
   <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
   <button class="btn btn-ghost" onclick="saveInvoice(true)">Save as Draft</button>
   <button class="btn btn-primary" onclick="saveInvoice(false)">${ex?'Save Changes':'Generate Invoice'}</button>
  </div>
 </div></div>`;
  renderPartyInfo(); renderInvItems();
}

function renderPartyInfo(){
  const box=document.getElementById('iv-party'); if(!box)return;
  const p=projects.find(x=>x.id===val('iv-project'));
  if(!p){box.innerHTML='<div class="partyempty">Select a project to see its details and client information.</div>';return;}
  const c=clients.find(x=>x.name===p.client);
  box.innerHTML=`<div class="partygrid">
   <div class="partycard"><h5>Project</h5>${kv('Name',p.name)}${kv('Project ID',p.id)}${kv('Type',p.type)}${kv('Budget',money(p.budget))}${kv('Description',p.desc||'—')}</div>
   <div class="partycard"><h5>Client</h5>${c?kv('Name',c.name)+kv('Company',c.company)+kv('Email',c.email)+kv('Phone',c.phone)+kv('Billing address',c.address||'—'):`<div class="partyempty" style="padding:6px">No client record linked to "${esc(p.client)}". Add it in the Clients module.</div>`}</div>
  </div>`;
}

function syncDue(){const t=TERMS.find(x=>x.label===val('iv-terms'));const d=val('iv-date');if(t&&d)document.getElementById('iv-due').value=addDays(d,t.days);}

function renderInvItems(){
  const tb=document.getElementById('iv-items'); if(!tb)return;
  tb.innerHTML=draftItems.map((it,i)=>`<tr>
   <td><input type="text" value="${esc(it.desc)}" placeholder="e.g. UI design" oninput="setInvItem(${i},'desc',this.value)" style="width:100%;min-width:180px"></td>
   <td><input type="number" min="0" step="1" value="${it.qty}" oninput="setInvItem(${i},'qty',this.value)" style="width:76px"></td>
   <td><input type="number" min="0" step="0.01" value="${it.price}" oninput="setInvItem(${i},'price',this.value)" style="width:110px"></td>
   <td id="iv-amt-${i}" style="white-space:nowrap;font-weight:600">${money((Number(it.qty)||0)*(Number(it.price)||0))}</td>
   <td><button class="rowbtn" title="Remove item" ${draftItems.length===1?'disabled':''} onclick="removeInvItem(${i})">✖</button></td></tr>`).join('');
  recalcInvForm();
}
function setInvItem(i,f,v){
  draftItems[i][f]=f==='desc'?v:(Number(v)||0);
  setText('iv-amt-'+i,money((Number(draftItems[i].qty)||0)*(Number(draftItems[i].price)||0)));
  recalcInvForm();
}
function addInvItem(){draftItems.push({desc:'',qty:1,price:0});renderInvItems();}
function removeInvItem(i){if(draftItems.length>1){draftItems.splice(i,1);renderInvItems();}}

function recalcInvForm(){
  const sub=draftItems.reduce((a,i)=>a+(Number(i.qty)||0)*(Number(i.price)||0),0);
  const disc=Math.min(Math.max(Number(val('iv-disc'))||0,0),sub);
  const rate=Math.max(Number(val('iv-taxrate'))||0,0);
  const tax=(sub-disc)*rate/100;
  const total=sub-disc+tax;
  const recv=Math.max(Number(val('iv-received'))||0,0);
  setText('iv-sub',money(sub));
  setText('iv-discv','−'+money(disc));
  setText('iv-tax',money(tax)+' ('+rate+'%)');
  setText('iv-total',money(total));
  setText('iv-recv',money(recv));
  setText('iv-balance',money(total-recv));
}

function saveInvoice(asDraft){
  if(isSaving)return;
  ['iv-project','iv-date','iv-due','iv-disc','iv-taxrate','iv-received'].forEach(id=>fieldError(id,''));
  let ok=true;
  const fail=(id,msg)=>{fieldError(id,msg);ok=false;};
  const pid=val('iv-project');
  const p=projects.find(x=>x.id===pid);
  const date=val('iv-date'), due=val('iv-due');
  if(!p)fail('iv-project','Select a project.');
  if(!date)fail('iv-date','Invoice date is required.');
  if(!due)fail('iv-due','Due date is required.');
  else if(date&&due<date)fail('iv-due','Due date cannot be before the invoice date.');
  if(draftItems.some(i=>!i.desc.trim()||!(Number(i.qty)>0)||Number(i.price)<0)){ok=false;showToast('Each line item needs a description, a quantity above 0 and a valid price.');}
  const sub=draftItems.reduce((a,i)=>a+(Number(i.qty)||0)*(Number(i.price)||0),0);
  const disc=Number(val('iv-disc'))||0;
  const rate=Number(val('iv-taxrate'))||0;
  if(disc<0||disc>sub)fail('iv-disc','Discount must be between $0 and the subtotal.');
  if(rate<0||rate>100)fail('iv-taxrate','Tax rate must be between 0 and 100.');
  const total=sub-disc+(sub-disc)*rate/100;
  const existing=editingInvId?invoices.find(i=>i.id===editingInvId):null;
  const alreadyPaid=existing?paidFor(existing.id):0;
  const recv=existing?alreadyPaid:(Number(val('iv-received'))||0);
  if(recv<0)fail('iv-received','Amount cannot be negative.');
  else if(recv>total+0.005)fail('iv-received','Amount received cannot exceed the invoice total.');
  else if(asDraft&&recv>0)fail('iv-received','Record payments after the invoice is generated, not on a draft.');
  if(existing&&total<alreadyPaid-0.005){ok=false;showToast('Total cannot be lower than the amount already received ('+money(alreadyPaid)+').');}
  if(!ok)return;
  isSaving=true;
  const data={projectId:pid,clientName:p.client,date:date,due:due,terms:val('iv-terms'),status:asDraft?'Draft':'Sent',
    items:draftItems.map(i=>({desc:i.desc.trim(),qty:Number(i.qty),price:Number(i.price)})),
    discount:disc,taxRate:rate,notes:val('iv-notes').trim(),tc:val('iv-tc').trim(),pi:val('iv-pi').trim()};
  let msg;
  if(existing){Object.assign(existing,data);msg='Invoice '+existing.no+' updated successfully.';}
  else{
    const inv=Object.assign({id:'INV-'+Date.now(),no:nextInvNo()},data);
    invoices.push(inv);
    if(recv>0)payments.push({id:'PAY-'+(payCounter++),invId:inv.id,date:date,amount:recv,method:val('iv-method'),ref:'Received at invoice creation',notes:''});
    msg=asDraft?'Draft '+inv.no+' saved.':'Invoice '+inv.no+' generated successfully.';
  }
  editingInvId=null;
  isSaving=false;
  closeModal(); refreshBills(); showToast('✅ '+msg);
}

function openPaymentForm(id){
  const inv=invoices.find(i=>i.id===id); if(!inv)return;
  const p=projects.find(x=>x.id===inv.projectId)||{name:'—',client:'—'};
  const bal=balanceOf(inv);
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:540px">
  <h3>Record Payment</h3>
  <div class="partygrid">
   <div class="partycard">${kv('Invoice',inv.no)}${kv('Project',p.name)}${kv('Client',p.client)}</div>
   <div class="partycard">${kv('Invoice total',money(calcInvoice(inv).total))}${kv('Received so far',money(paidFor(inv.id)))}${kv('Balance due',money(bal))}</div>
  </div>
  <div class="formgrid" style="margin-top:12px">
   <div class="field"><label>Payment date</label><input type="date" id="pay-date" value="${TODAY}"></div>
   <div class="field"><label>Payment amount ($)</label><input type="number" id="pay-amount" min="0" step="0.01" value="${bal.toFixed(2)}"></div>
   <div class="field"><label>Payment method</label><select id="pay-method">${PAY_METHODS.map(m=>`<option>${m}</option>`).join('')}</select></div>
   <div class="field"><label>Transaction reference</label><input id="pay-ref" placeholder="e.g. UTR / UPI ref / cheque no."></div>
   <div class="field" style="grid-column:1/-1"><label>Notes</label><textarea id="pay-notes" rows="2"></textarea></div>
  </div>
  <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="savePayment('${inv.id}')">Save Payment</button></div>
 </div></div>`;
}

function savePayment(id){
  if(isSaving)return;
  const inv=invoices.find(i=>i.id===id); if(!inv)return;
  const bal=balanceOf(inv);
  ['pay-date','pay-amount'].forEach(x=>fieldError(x,''));
  const date=val('pay-date'), amt=Number(val('pay-amount'));
  let ok=true;
  if(!date){fieldError('pay-date','Payment date is required.');ok=false;}
  if(!(amt>0)){fieldError('pay-amount','Enter an amount greater than 0.');ok=false;}
  else if(amt>bal+0.005){fieldError('pay-amount','Amount exceeds the balance due of '+money(bal)+'. Overpayment is not allowed.');ok=false;}
  if(!ok)return;
  isSaving=true;
  payments.push({id:'PAY-'+(payCounter++),invId:id,date:date,amount:amt,method:val('pay-method'),ref:val('pay-ref').trim(),notes:val('pay-notes').trim()});
  isSaving=false;
  closeModal(); refreshBills(); showToast('✅ Payment of '+money(amt)+' recorded for '+inv.no+'.');
}

function viewInvoice(id){
  const inv=invoices.find(i=>i.id===id); if(!inv)return;
  const p=projects.find(x=>x.id===inv.projectId)||{name:'—',id:'—',type:'—',budget:0,client:'—',desc:''};
  const c=clients.find(x=>x.name===p.client);
  const calc=calcInvoice(inv), paid=paidFor(inv.id), bal=calc.total-paid;
  const pays=payments.filter(x=>x.invId===inv.id);
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" id="invPrint" style="max-width:840px">
  <div class="invhead"><div><h3 style="border:none;margin:0;padding:0">Invoice ${esc(inv.no)}</h3><div class="sub">Issued ${inv.date} · Due ${inv.due} · ${esc(inv.terms||'')}</div></div>${badgeHTML(invStatus(inv))}</div>
  <div class="partygrid" style="margin-top:12px">
   <div class="partycard"><h5>Project</h5>${kv('Name',p.name)}${kv('Project ID',p.id)}${kv('Type',p.type)}${kv('Budget',money(p.budget))}</div>
   <div class="partycard"><h5>Client</h5>${c?kv('Name',c.name)+kv('Company',c.company)+kv('Email',c.email)+kv('Phone',c.phone)+kv('Billing address',c.address||'—'):kv('Name',p.client)}</div>
  </div>
  <div class="tablewrap" style="margin-top:12px"><table><thead><tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr></thead><tbody>${inv.items.map(i=>`<tr><td>${esc(i.desc)}</td><td>${i.qty}</td><td>${money(i.price)}</td><td>${money(i.qty*i.price)}</td></tr>`).join('')}</tbody></table></div>
  <div class="totalsbox" style="margin:12px 0 0 auto;max-width:320px">
   <div class="trow"><span>Subtotal</span><b>${money(calc.sub)}</b></div>
   <div class="trow"><span>Discount</span><b>−${money(calc.disc)}</b></div>
   <div class="trow"><span>Tax (${inv.taxRate||0}%)</span><b>${money(calc.tax)}</b></div>
   <div class="trow grand"><span>Total</span><b>${money(calc.total)}</b></div>
   <div class="trow"><span>Received</span><b>${money(paid)}</b></div>
   <div class="trow grand"><span>Balance due</span><b>${money(bal)}</b></div>
  </div>
  ${pays.length?`<div class="sectitle" style="margin-top:14px">Payments</div><div class="tablewrap"><table><thead><tr><th>Date</th><th>Method</th><th>Reference</th><th>Amount</th></tr></thead><tbody>${pays.map(x=>`<tr><td>${x.date}</td><td>${esc(x.method)}</td><td>${esc(x.ref||'—')}</td><td>${money(x.amount)}</td></tr>`).join('')}</tbody></table></div>`:''}
  ${(inv.notes||inv.tc||inv.pi)?`<div class="sectitle" style="margin-top:14px">Notes &amp; terms</div>${inv.notes?`<p class="note"><b>Notes:</b> ${esc(inv.notes)}</p>`:''}${inv.tc?`<p class="note"><b>Terms:</b> ${esc(inv.tc)}</p>`:''}${inv.pi?`<p class="note"><b>Payment instructions:</b> ${esc(inv.pi)}</p>`:''}`:''}
  <div class="modalfoot noprint">
   <button class="btn btn-ghost" onclick="closeModal()">Close</button>
   <button class="btn btn-ghost" onclick="downloadInvoicePdf('${inv.id}')">⬇ Download PDF</button><button class="btn btn-ghost" onclick="printInvoicePdf('${inv.id}')">🖨️ Print</button>
   ${canEdit(inv)?`<button class="btn btn-ghost admin-only" onclick="openInvoiceForm(null,'${inv.id}')">✏️ Edit</button>`:''}
   ${canPay(inv)?`<button class="btn btn-primary admin-only" onclick="openPaymentForm('${inv.id}')">💳 Record Payment</button>`:''}
  </div>
 </div></div>`;
}

/* ---------- payments ---------- */
const NP_METHODS=['Cash','UPI','Bank Transfer','NEFT','RTGS','IMPS','Cheque','Credit Card','Debit Card','Other'];
let advAllocs=[];
let allocCounter=1;
let proofDraft=null;
let payPage=1;
const PAY_PAGE_SIZE=8;
let payFilters={q:'',type:'',method:'',project:'',client:'',range:'',from:'',to:'',sort:'date-desc'};

function pType(p){return p.type||(p.invId?'Against Invoice':'Direct Payment')}
function pInv(p){return invoices.find(x=>x.id===p.invId)||null}
function pProjectId(p){if(p.projectId)return p.projectId;const i=pInv(p);return i?i.projectId:''}
function pProject(p){return projects.find(x=>x.id===pProjectId(p))||{id:'\u2014',name:'\u2014',client:'\u2014',type:'\u2014',budget:0,status:'\u2014'}}
function pClient(p){return p.clientName||pProject(p).client||'\u2014'}
function methodGroup(m){if(['NEFT','RTGS','IMPS'].includes(m))return 'NEFT / RTGS / IMPS';if(['Credit Card','Debit Card','Card'].includes(m))return 'Credit / Debit Card';if(['Cash','UPI','Bank Transfer','Cheque'].includes(m))return m;return 'Other'}
function activePayments(){return payments.filter(p=>!p.reversed)}
function advAllocated(advId){return advAllocs.filter(a=>a.advId===advId&&!a.reversed).reduce((s,a)=>s+a.amount,0)}
function advAvailable(p){return p.amount-advAllocated(p.id)}
function openAdvances(){return activePayments().filter(p=>pType(p)==='Advance Payment')}
function nowStamp(){return new Date().toISOString().slice(0,16).replace('T',' ')}
function auditAdd(p,action,detail){p.audit=p.audit||[];p.audit.push({at:nowStamp(),by:currentUserName(),action:action,detail:detail||''})}
function nextPayId(){return 'PMT-'+String(payCounter++).padStart(4,'0')}

function partyBlockHTML(pid){
  const p=projects.find(x=>x.id===pid);
  if(!p)return '<div class="partyempty">Select a project to see its details and client information.</div>';
  const c=clients.find(x=>x.name===p.client);
  return `<div class="partygrid"><div class="partycard"><h5>Project</h5>${kv('Name',p.name)}${kv('Project ID',p.id)}${kv('Type',p.type)}${kv('Budget',money(p.budget))}${kv('Status',p.status)}</div><div class="partycard"><h5>Client</h5>${c?kv('Name',c.name)+kv('Company',c.company)+kv('Email',c.email)+kv('Phone',c.phone)+kv('Billing address',c.address||'\u2014'):'<div class="partyempty" style="padding:6px">No client record linked. Add it in the Clients module.</div>'}</div></div>`;
}

function paymentsHTML(){
  payFilters={q:'',type:'',method:'',project:'',client:'',range:'',from:'',to:'',sort:'date-desc'};
  payPage=1;
  if(role==='dev')return `<div class="pagehead"><div><h2>Payments</h2><p>Track incoming payments, manage project collections, record advances and monitor transactions.</p></div></div><div class="panel placeholder"><div class="ico">\ud83d\udd12</div><h3>Access restricted</h3><p>Your role does not have permission to view Payments. Ask an administrator for access.</p></div>`;
  const projOpts=projects.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');
  const cliOpts=clients.map(c=>`<option>${esc(c.name)}</option>`).join('');
  return `<div class="pagehead"><div><h2>Payments</h2><p>Track incoming payments, manage project collections, record advances and monitor transactions.</p></div>
  <button class="btn btn-primary admin-only" onclick="openNewPayment()">+ Record Payment</button></div>
  <div class="stats" id="payStats"></div>
  <div class="sectitle" style="margin:4px 2px 8px">Recent Transactions</div>
  <div class="panel tablewrap"><table><thead><tr><th>Payment ID</th><th>Client</th><th>Project</th><th>Amount</th><th>Method</th><th>Date</th><th>Type</th><th></th></tr></thead><tbody id="payRecent"></tbody></table></div>
  <div class="sectitle" style="margin:14px 2px 8px">Payment Records</div>
  <div class="panel filters">
   <input type="text" id="pf-q" placeholder="Search payment ID, reference, project, client, invoice…" oninput="payFilterChanged()">
   <select id="pf-type" onchange="payFilterChanged()"><option value="">All Payment Types</option><option>Against Invoice</option><option>Direct Payment</option><option>Advance Payment</option></select>
   <select id="pf-method" onchange="payFilterChanged()"><option value="">All Methods</option><option>Cash</option><option>UPI</option><option>Bank Transfer</option><option>NEFT / RTGS / IMPS</option><option>Cheque</option><option>Credit / Debit Card</option><option>Other</option></select>
   <select id="pf-project" onchange="payFilterChanged()"><option value="">All Projects</option>${projOpts}</select>
   <select id="pf-client" onchange="payFilterChanged()"><option value="">All Clients</option>${cliOpts}</select>
   <select id="pf-range" onchange="payFilterChanged()"><option value="">All Dates</option><option value="today">Today</option><option value="week">This Week</option><option value="month">This Month</option><option value="lastMonth">Last Month</option><option value="custom">Custom Date Range</option></select>
   <input type="date" id="pf-from" onchange="payFilterChanged()" hidden>
   <input type="date" id="pf-to" onchange="payFilterChanged()" hidden>
   <select id="pf-sort" onchange="payFilterChanged()"><option value="date-desc">Sort: Newest first</option><option value="date-asc">Sort: Oldest first</option><option value="amount-desc">Sort: Highest amount</option><option value="amount-asc">Sort: Lowest amount</option></select>
   <button class="btn btn-ghost reset" onclick="resetPayFilters()">Reset</button>
  </div>
  <div class="panel tablewrap"><table><thead><tr><th>Payment ID</th><th>Project</th><th>Client</th><th>Invoice No.</th><th>Payment Type</th><th>Amount</th><th>Date</th><th>Method</th><th>Reference ID</th><th>Proof</th><th>Actions</th></tr></thead><tbody id="payBody"></tbody></table>
   <div class="paginate"><span id="payCount"></span><button class="btn btn-ghost" id="payPrev" onclick="payGoPage(-1)">\u2039 Prev</button><button class="btn btn-ghost" id="payNext" onclick="payGoPage(1)">Next \u203a</button></div>
  </div>
  <div class="sectitle" style="margin:14px 2px 8px">Project-Wise Payment Summary</div>
  <div class="panel tablewrap"><table><thead><tr><th>Project</th><th>Budget</th><th>Total Invoiced</th><th>Total Received</th><th>Direct Payments</th><th>Advance Received</th><th>Advance Allocated</th><th>Available Advance</th><th>Outstanding Invoice Balance</th></tr></thead><tbody id="payProjBody"></tbody></table></div>
  <div class="sectitle" style="margin:14px 2px 8px">Advance Balances</div>
  <div class="panel tablewrap"><table><thead><tr><th>Payment ID</th><th>Project</th><th>Client</th><th>Date</th><th>Original Advance</th><th>Allocated</th><th>Remaining</th><th>Action</th></tr></thead><tbody id="advBody"></tbody></table></div>
  <div class="sectitle" style="margin:14px 2px 8px">Advance Allocation History</div>
  <div class="panel tablewrap"><table><thead><tr><th>Allocation ID</th><th>Advance Payment</th><th>Invoice</th><th>Amount</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody id="allocBody"></tbody></table></div>
  <div class="sectitle" style="margin:14px 2px 8px">Payment Analytics</div>
  <div class="panel" id="payAnalytics"></div>
  <div class="panel" style="font-size:12.5px;color:var(--muted)"><b style="color:var(--text)">Bank reconciliation (future enhancement):</b> statement matching and verification are not connected yet. Recorded payments are not marked as verified.</div>`;
}

function refreshPayments(){
  if(currentPage!=='payments'||role==='dev')return;
  renderPayStats(); renderRecentPayments(); renderPayTable(); renderPayProjects(); renderPayAdvances(); renderPayAnalytics();
}

function renderPayStats(){
  const el=document.getElementById('payStats'); if(!el)return;
  const a=activePayments();
  const total=a.reduce((s,p)=>s+p.amount,0);
  const month=a.filter(p=>p.date.slice(0,7)===TODAY.slice(0,7)).reduce((s,p)=>s+p.amount,0);
  const against=a.filter(p=>pType(p)==='Against Invoice').reduce((s,p)=>s+p.amount,0);
  const direct=a.filter(p=>pType(p)==='Direct Payment').reduce((s,p)=>s+p.amount,0);
  const adv=openAdvances().reduce((s,p)=>s+advAvailable(p),0);
  el.innerHTML=stat(money(total),'Total Received')+stat(a.length,'Total Transactions')+stat(money(month),'This Month')+stat(money(against),'Against Invoices')+stat(money(direct),'Direct Payments')+stat(money(adv),'Advance Received (unallocated)');
}

function renderRecentPayments(){
  const el=document.getElementById('payRecent'); if(!el)return;
  const list=activePayments().slice(-5).reverse();
  el.innerHTML=list.length?list.map(p=>`<tr><td><b>${p.id}</b></td><td>${esc(pClient(p))}</td><td>${esc(pProject(p).name)}</td><td><b>${money(p.amount)}</b></td><td>${esc(p.method)}</td><td>${p.date}</td><td>${badgeHTML(pType(p))}</td><td><button class="btn btn-ghost" style="padding:4px 10px;font-size:12px" onclick="payDetails('${p.id}')">View Details</button></td></tr>`).join(''):`<tr><td colspan="8" class="empty">No payments recorded yet. Use + Record Payment to add the first one.</td></tr>`;
}

function payFilterChanged(){
  payFilters={q:val('pf-q'),type:val('pf-type'),method:val('pf-method'),project:val('pf-project'),client:val('pf-client'),range:val('pf-range'),from:val('pf-from'),to:val('pf-to'),sort:val('pf-sort')};
  payPage=1;
  document.getElementById('pf-from').hidden=payFilters.range!=='custom';
  document.getElementById('pf-to').hidden=payFilters.range!=='custom';
  renderPayTable();
}
function resetPayFilters(){['pf-q','pf-type','pf-method','pf-project','pf-client','pf-range','pf-from','pf-to'].forEach(id=>document.getElementById(id).value='');document.getElementById('pf-sort').value='date-desc';payFilterChanged();}
function payGoPage(d){payPage+=d;renderPayTable();}

function payFilterList(){
  const f=payFilters, q=f.q.trim().toLowerCase(), weekStart=addDays(TODAY,-6);
  const list=payments.filter(p=>{
    const pr=pProject(p), inv=pInv(p), cl=pClient(p), t=pType(p);
    if(q&&![p.id,p.ref,pr.name,pr.id,cl,inv?inv.no:''].some(x=>String(x||'').toLowerCase().includes(q)))return false;
    if(f.type&&t!==f.type)return false;
    if(f.method&&methodGroup(p.method)!==f.method)return false;
    if(f.project&&pr.id!==f.project)return false;
    if(f.client&&cl!==f.client)return false;
    if(f.range==='today'&&p.date!==TODAY)return false;
    if(f.range==='week'&&(p.date<weekStart||p.date>TODAY))return false;
    if(f.range==='month'&&p.date.slice(0,7)!==TODAY.slice(0,7))return false;
    if(f.range==='lastMonth'&&p.date.slice(0,7)!==prevMonth(TODAY))return false;
    if(f.range==='custom'){if(f.from&&p.date<f.from)return false;if(f.to&&p.date>f.to)return false;}
    return true;
  });
  const sorters={'date-desc':(a,b)=>b.date.localeCompare(a.date),'date-asc':(a,b)=>a.date.localeCompare(b.date),'amount-desc':(a,b)=>b.amount-a.amount,'amount-asc':(a,b)=>a.amount-b.amount};
  list.sort(sorters[f.sort]||sorters['date-desc']);
  return list;
}

function renderPayTable(){
  const el=document.getElementById('payBody'); if(!el)return;
  const list=payFilterList();
  const pages=Math.max(1,Math.ceil(list.length/PAY_PAGE_SIZE));
  if(payPage>pages)payPage=pages;
  if(payPage<1)payPage=1;
  const start=(payPage-1)*PAY_PAGE_SIZE;
  const slice=list.slice(start,start+PAY_PAGE_SIZE);
  el.innerHTML=slice.length?slice.map(p=>{
    const pr=pProject(p), inv=pInv(p);
    const acts=[
      `<button class="rowbtn" title="View details" onclick="payDetails('${p.id}')">\ud83d\udc41</button>`,
      `<button class="rowbtn" title="Receipt PDF" onclick="downloadReceiptPdf('${p.id}')">\ud83e\uddfe</button>`,
      p.proof?`<button class="rowbtn" title="View payment proof" onclick="payProof('${p.id}')">\ud83d\udcce</button>`:'',
      !p.reversed?`<button class="rowbtn admin-only" title="Edit payment" onclick="openEditPayment('${p.id}')">\u270f\ufe0f</button>`:'',
      !p.reversed?`<button class="rowbtn admin-only" title="Reverse payment" onclick="openReversePayment('${p.id}')">\u26d4</button>`:''
    ].join('');
    return `<tr class="${p.reversed?'reversedrow':''}"><td><b>${p.id}</b> ${p.reversed?badgeHTML('Reversed'):''}</td><td>${esc(pr.name)}</td><td>${esc(pClient(p))}</td><td>${inv?esc(inv.no):badgeHTML('Not Linked')}</td><td>${badgeHTML(pType(p))}</td><td><b>${money(p.amount)}</b></td><td>${p.date}</td><td>${esc(p.method)}</td><td>${esc(p.ref||'\u2014')}</td><td>${p.proof?'<span class="badge b-invoiced">\ud83d\udcce Attached</span>':'<span style="color:var(--muted)">\u2014</span>'}</td><td style="white-space:nowrap">${acts}</td></tr>`;
  }).join(''):`<tr><td colspan="11" class="empty">${payments.length?'No payments match your search or filters.':'No payments yet. Click + Record Payment to log the first collection.'}</td></tr>`;
  const countEl=document.getElementById('payCount');
  if(countEl)countEl.textContent=`Showing ${slice.length?start+1:0}\u2013${start+slice.length} of ${list.length} records`;
  document.getElementById('payPrev').disabled=payPage<=1;
  document.getElementById('payNext').disabled=payPage>=pages;
}

function renderPayProjects(){
  const el=document.getElementById('payProjBody'); if(!el)return;
  el.innerHTML=projects.length?projects.map(pr=>{
    const act=activePayments().filter(p=>pProjectId(p)===pr.id);
    const received=act.reduce((s,p)=>s+p.amount,0);
    const direct=act.filter(p=>pType(p)==='Direct Payment').reduce((s,p)=>s+p.amount,0);
    const advs=act.filter(p=>pType(p)==='Advance Payment');
    const advRec=advs.reduce((s,p)=>s+p.amount,0);
    const advAlloc=advs.reduce((s,p)=>s+advAllocated(p.id),0);
    const invs=issuedInvoices().filter(i=>i.projectId===pr.id);
    const invoiced=invs.reduce((s,i)=>s+calcInvoice(i).total,0);
    const outstanding=invs.reduce((s,i)=>s+balanceOf(i),0);
    return `<tr><td><b>${esc(pr.name)}</b><div style="color:var(--muted);font-size:11px">${pr.id}</div></td><td>${money(pr.budget)}</td><td>${money(invoiced)}</td><td>${money(received)}</td><td>${money(direct)}</td><td>${money(advRec)}</td><td>${money(advAlloc)}</td><td>${money(advRec-advAlloc)}</td><td>${money(outstanding)}</td></tr>`;
  }).join(''):`<tr><td colspan="9" class="empty">No projects yet.</td></tr>`;
}

function renderPayAdvances(){
  const el=document.getElementById('advBody'), al=document.getElementById('allocBody'); if(!el||!al)return;
  const list=openAdvances();
  el.innerHTML=list.length?list.map(p=>{
    const av=advAvailable(p);
    return `<tr><td><b>${p.id}</b></td><td>${esc(pProject(p).name)}</td><td>${esc(pClient(p))}</td><td>${p.date}</td><td>${money(p.amount)}</td><td>${money(advAllocated(p.id))}</td><td><b>${money(av)}</b></td><td style="white-space:nowrap">${av>0.005?`<button class="btn btn-primary admin-only" style="padding:5px 10px;font-size:12px" onclick="openAllocate('${p.id}')">Allocate to invoice</button>`:badgeHTML('Fully Allocated')}</td></tr>`;
  }).join(''):`<tr><td colspan="8" class="empty">No advance payments recorded.</td></tr>`;
  const allocs=advAllocs.slice().reverse();
  al.innerHTML=allocs.length?allocs.map(a=>{
    const inv=invoices.find(i=>i.id===a.invId)||{no:'\u2014'};
    return `<tr class="${a.reversed?'reversedrow':''}"><td><b>${a.id}</b></td><td>${a.advId}</td><td>${esc(inv.no)}</td><td>${money(a.amount)}</td><td>${a.date}</td><td>${a.reversed?badgeHTML('Reversed'):badgeHTML('Active')}</td><td>${a.reversed?'':`<button class="btn btn-ghost admin-only" style="padding:4px 10px;font-size:12px" onclick="reverseAllocation('${a.id}')">Reverse allocation</button>`}</td></tr>`;
  }).join(''):`<tr><td colspan="7" class="empty">No advance allocations yet.</td></tr>`;
}

function openAllocate(advId){
  const adv=payments.find(p=>p.id===advId); if(!adv)return;
  const avail=advAvailable(adv);
  const open=issuedInvoices().filter(i=>i.projectId===pProjectId(adv)&&balanceOf(i)>0.005);
  if(!open.length){showToast('No open invoices for this project to allocate the advance to.');return;}
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:520px">
   <h3>Allocate Advance to Invoice</h3>
   <div class="partygrid"><div class="partycard">${kv('Advance ID',adv.id)}${kv('Project',pProject(adv).name)}${kv('Client',pClient(adv))}</div><div class="partycard">${kv('Original advance',money(adv.amount))}${kv('Already allocated',money(advAllocated(adv.id)))}${kv('Available',money(avail))}</div></div>
   <div class="formgrid" style="margin-top:12px">
    <div class="field" style="grid-column:1/-1"><label>Invoice</label><select id="al-inv">${open.map(i=>`<option value="${i.id}">${esc(i.no)} \u00b7 balance ${money(balanceOf(i))}</option>`).join('')}</select></div>
    <div class="field"><label>Amount to allocate ($)</label><input type="number" id="al-amt" min="0" step="0.01" value="${Math.min(avail,balanceOf(open[0])).toFixed(2)}"></div>
   </div>
   <p style="font-size:12px;color:var(--muted);margin:8px 0 0">Allocation moves money already received. It does not add to Total Received.</p>
   <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveAllocation('${advId}')">Allocate</button></div>
  </div></div>`;
}

function saveAllocation(advId){
  if(isSaving)return;
  const adv=payments.find(p=>p.id===advId); if(!adv)return;
  fieldError('al-amt','');
  const inv=invoices.find(i=>i.id===val('al-inv'));
  const amt=Number(val('al-amt'));
  if(!inv){showToast('Select an invoice.');return;}
  const avail=advAvailable(adv);
  if(!(amt>0)){fieldError('al-amt','Enter an amount greater than 0.');return;}
  if(amt>avail+0.005){fieldError('al-amt','Cannot exceed the available advance of '+money(avail)+'.');return;}
  const bal=balanceOf(inv);
  if(amt>bal+0.005){fieldError('al-amt','Cannot exceed the invoice balance of '+money(bal)+'.');return;}
  isSaving=true;
  advAllocs.push({id:'ALC-'+String(allocCounter++).padStart(4,'0'),advId:advId,invId:inv.id,amount:amt,date:TODAY,by:currentUserName(),reversed:false});
  auditAdd(adv,'Advance allocated',money(amt)+' to '+inv.no);
  isSaving=false;
  closeModal(); refreshPayments(); refreshBills(); showToast('\u2705 '+money(amt)+' allocated to '+inv.no+'.');
}

function reverseAllocation(id){
  const a=advAllocs.find(x=>x.id===id); if(!a||a.reversed)return;
  if(!confirm('Reverse this allocation? The invoice balance will increase and the advance will become available again.'))return;
  a.reversed=true;
  const adv=payments.find(p=>p.id===a.advId); if(adv)auditAdd(adv,'Advance allocation reversed',money(a.amount));
  refreshPayments(); refreshBills(); showToast('Allocation '+a.id+' reversed.');
}

function renderPayAnalytics(){
  const el=document.getElementById('payAnalytics'); if(!el)return;
  const a=activePayments();
  const group=(keyFn)=>{const o={};a.forEach(p=>{const k=keyFn(p);o[k]=(o[k]||0)+p.amount});return Object.keys(o).map(k=>[k,o[k]]);};
  const months=group(p=>p.date.slice(0,7)).sort((x,y)=>x[0].localeCompare(y[0]));
  const methods=group(p=>methodGroup(p.method)).sort((x,y)=>y[1]-x[1]);
  const byType=group(p=>pType(p));
  const types=['Against Invoice','Direct Payment','Advance Payment'].map(t=>[t,(byType.find(x=>x[0]===t)||[t,0])[1]]);
  const projs=group(p=>pProject(p).name).sort((x,y)=>y[1]-x[1]);
  const barRows=entries=>{
    if(!entries.length)return '<div class="empty" style="padding:14px">No data yet.</div>';
    const max=Math.max(1,...entries.map(e=>e[1]));
    return entries.map(e=>`<div class="barrow"><span title="${esc(e[0])}">${esc(e[0])}</span><div class="bartrack"><div class="barfill" style="width:${(e[1]/max*100).toFixed(1)}%"></div></div><b>${money(e[1])}</b></div>`).join('');
  };
  el.innerHTML=`<div class="anacols"><div class="partycard"><h5>Monthly collections</h5>${barRows(months)}</div><div class="partycard"><h5>Payment method breakdown</h5>${barRows(methods)}</div><div class="partycard"><h5>Payment type breakdown</h5>${barRows(types)}</div><div class="partycard"><h5>Project-wise collections</h5>${barRows(projs)}</div></div>`;
}

function renderNewPayInvoiceOptions(){
  const sel=document.getElementById('np-inv'); if(!sel)return;
  const pid=val('np-project');
  const open=issuedInvoices().filter(i=>i.projectId===pid&&balanceOf(i)>0.005);
  sel.innerHTML=open.length?open.map(i=>`<option value="${i.id}">${esc(i.no)} \u00b7 due ${i.due} \u00b7 balance ${money(balanceOf(i))}</option>`).join(''):`<option value="">${pid?'No open invoices for this project':'Select a project first'}</option>`;
  renderNewPayInvoice();
}
function renderNewPayInvoice(){
  const box=document.getElementById('np-invinfo'); if(!box)return;
  const inv=invoices.find(i=>i.id===val('np-inv'));
  if(!inv){box.innerHTML='';return;}
  const total=calcInvoice(inv).total, rec=paidFor(inv.id), bal=total-rec;
  box.innerHTML=`<div class="partygrid"><div class="partycard">${kv('Invoice number',inv.no)}${kv('Invoice date',inv.date)}${kv('Due date',inv.due)}${kv('Status',invStatus(inv))}</div><div class="partycard">${kv('Invoice amount',money(total))}${kv('Previously received',money(rec))}${kv('Outstanding balance',money(bal))}</div></div><div style="font-size:11.5px;color:var(--muted);margin-top:6px">Payment cannot exceed the outstanding balance of ${money(bal)}.</div>`;
}
function newPayType(){const r=document.querySelector('input[name=np-type]:checked');return r?r.value:'Against Invoice'}
function setNewPayType(){document.getElementById('np-invsec').hidden=newPayType()!=='Against Invoice';renderNewPayInvoiceOptions();}
function renderNewPayParty(){document.getElementById('np-party').innerHTML=partyBlockHTML(val('np-project'));renderNewPayInvoiceOptions();}

function openNewPayment(projectId){
  if(!projects.length){showToast('Add a project in the Projects module first.');return;}
  proofDraft=null;
  const types=[
    ['Against Invoice','Client pays an existing invoice. The invoice balance is reduced automatically.'],
    ['Direct Payment','Money received for a project with no invoice. Stored as unallocated.'],
    ['Advance Payment','Money received before invoicing. Kept as a balance to allocate to an invoice later.']
  ];
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:840px">
   <h3>Record Payment</h3>
   <div class="invsec" style="margin-top:0;border-top:none;padding-top:0"><div class="sectitle">1 \u00b7 Payment type</div>
    <div class="typegrid">${types.map((t,i)=>`<label class="typecard"><input type="radio" name="np-type" value="${t[0]}" ${i===0?'checked':''} onchange="setNewPayType()"><div><b>${t[0]}</b><small>${t[1]}</small></div></label>`).join('')}</div>
   </div>
   <div class="invsec"><div class="sectitle">2 \u00b7 Project &amp; client</div>
    <div class="formgrid"><div class="field"><label>Project</label><select id="np-project" onchange="renderNewPayParty()"><option value="">Select a project\u2026</option>${projects.map(p=>`<option value="${p.id}" ${p.id===projectId?'selected':''}>${esc(p.name)} (${p.id})</option>`).join('')}</select></div></div>
    <div id="np-party" style="margin-top:10px"></div>
   </div>
   <div class="invsec" id="np-invsec"><div class="sectitle">3 \u00b7 Invoice</div>
    <div class="formgrid"><div class="field"><label>Select invoice</label><select id="np-inv" onchange="renderNewPayInvoice()"></select></div></div>
    <div id="np-invinfo" style="margin-top:10px"></div>
   </div>
   <div class="invsec"><div class="sectitle">4 \u00b7 Payment information</div>
    <div class="formgrid">
     <div class="field"><label>Payment amount ($)</label><input type="number" id="np-amount" min="0" step="0.01" placeholder="0.00"></div>
     <div class="field"><label>Payment date</label><input type="date" id="np-date" value="${TODAY}"></div>
     <div class="field"><label>Payment method</label><select id="np-method">${NP_METHODS.map(m=>`<option>${m}</option>`).join('')}</select></div>
     <div class="field"><label>Transaction / reference ID</label><input id="np-ref" placeholder="UTR / UPI ID / cheque no."></div>
     <div class="field" style="grid-column:1/-1"><label>Payment notes</label><textarea id="np-notes" rows="2"></textarea></div>
    </div>
   </div>
   <div class="invsec"><div class="sectitle">5 \u00b7 Payment proof / receipt (optional)</div>
    <input type="file" class="proofinput" accept=".pdf,.jpg,.jpeg,.png" onchange="pickProof(this,'np-proofbox')">
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">PDF, JPG, JPEG or PNG \u00b7 max 5 MB</div>
    <div id="np-proofbox"></div>
   </div>
   <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveNewPayment()">Save Payment</button></div>
  </div></div>`;
  setNewPayType(); renderNewPayParty(); renderProofBox('np-proofbox');
}

function saveNewPayment(){
  if(isSaving)return;
  const t=newPayType();
  ['np-project','np-inv','np-amount','np-date'].forEach(id=>fieldError(id,''));
  let ok=true;
  const fail=(id,m)=>{fieldError(id,m);ok=false;};
  const pid=val('np-project'), pr=projects.find(x=>x.id===pid);
  if(!pr)fail('np-project','Select a project.');
  const amt=Number(val('np-amount')), date=val('np-date');
  let inv=null;
  if(t==='Against Invoice'){
    inv=invoices.find(i=>i.id===val('np-inv'));
    if(!inv)fail('np-inv','Select an open invoice for this project.');
    else if(pr&&inv.projectId!==pid)fail('np-inv','This invoice does not belong to the selected project.');
    else if(amt>balanceOf(inv)+0.005)fail('np-amount','Amount exceeds the outstanding balance of '+money(balanceOf(inv))+'. Overpayment is not allowed.');
  }
  if(!(amt>0))fail('np-amount','Enter an amount greater than 0.');
  if(!date)fail('np-date','Payment date is required.');
  if(!ok)return;
  isSaving=true;
  const rec={id:nextPayId(),type:t,projectId:pid,clientName:pr.client,invId:inv?inv.id:null,amount:amt,date:date,method:val('np-method'),ref:val('np-ref').trim(),notes:val('np-notes').trim(),
    proof:proofDraft?{name:proofDraft.name,size:proofDraft.size,type:proofDraft.type,url:proofDraft.url}:null,createdAt:nowStamp(),createdBy:currentUserName(),reversed:false,reversal:null,audit:[]};
  auditAdd(rec,'Payment recorded',t+' \u00b7 '+money(amt));
  if(proofDraft)auditAdd(rec,'Payment proof uploaded',proofDraft.name);
  payments.push(rec);
  proofDraft=null;
  isSaving=false;
  closeModal(); refreshPayments(); refreshBills(); showToast('\u2705 Payment recorded successfully! '+rec.id);
}

function pickProof(input,boxId){
  const f=input.files&&input.files[0];
  if(!f){proofDraft=null;renderProofBox(boxId);return;}
  const ext=(f.name.split('.').pop()||'').toLowerCase();
  if(['pdf','jpg','jpeg','png'].indexOf(ext)<0){showToast('Only PDF, JPG, JPEG or PNG files are allowed.');input.value='';return;}
  if(f.size>5*1024*1024){showToast('File is too large. Maximum size is 5 MB.');input.value='';return;}
  proofDraft={name:f.name,size:f.size,type:ext,url:URL.createObjectURL(f)};
  renderProofBox(boxId);
}
function renderProofBox(boxId){
  const el=document.getElementById(boxId); if(!el)return;
  if(!proofDraft){el.innerHTML='<div style="color:var(--muted);font-size:12px;margin-top:6px">No file selected.</div>';return;}
  el.innerHTML=`<div class="proofpreview">${proofDraft.type!=='pdf'?`<img src="${proofDraft.url}" alt="Payment proof preview">`:'<div class="pdfbadge">PDF</div>'}<div><b>${esc(proofDraft.name)}</b><div style="color:var(--muted);font-size:11.5px">${(proofDraft.size/1024).toFixed(0)} KB</div><button class="btn btn-ghost" style="margin-top:6px;padding:4px 10px;font-size:12px" onclick="clearProof('${boxId}')">Remove</button></div></div>`;
}
function clearProof(boxId){proofDraft=null;document.querySelectorAll('input.proofinput').forEach(i=>i.value='');renderProofBox(boxId);}

function proofBlockHTML(p){
  if(!p.proof)return '<div class="partyempty" style="margin-top:12px">No payment proof attached.</div>';
  const isPdf=p.proof.type==='pdf';
  const thumb=p.proof.url&&!isPdf?`<img src="${p.proof.url}" alt="Payment proof">`:`<div class="pdfbadge">${isPdf?'PDF':'FILE'}</div>`;
  return `<div class="sectitle" style="margin-top:14px">Payment proof</div><div class="proofpreview">${thumb}<div><b>${esc(p.proof.name)}</b><div style="font-size:11.5px;color:var(--muted)">${p.proof.url?'Available in this session (prototype preview).':'Saved reference only. Upload again to preview.'}</div>${p.proof.url?`<a class="btn btn-ghost" style="margin-top:6px;padding:4px 10px;font-size:12px;display:inline-block;text-decoration:none" href="${p.proof.url}" target="_blank" download="${esc(p.proof.name)}">View / Download</a>`:''}</div></div>`;
}
function payProof(id){
  const p=payments.find(x=>x.id===id); if(!p)return;
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:520px"><h3>Payment Proof \u2014 ${p.id}</h3>${proofBlockHTML(p)}<div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Close</button></div></div></div>`;
}

function payDetails(id){
  const p=payments.find(x=>x.id===id); if(!p)return;
  const pr=pProject(p), inv=pInv(p), t=pType(p);
  const cl=clients.find(c=>c.name===pClient(p));
  let invBlock='';
  if(inv){
    const total=calcInvoice(inv).total, prev=paidFor(inv.id)-(p.reversed?0:p.amount), rem=balanceOf(inv);
    invBlock=`<div class="sectitle" style="margin-top:14px">Invoice information</div><div class="partygrid"><div class="partycard">${kv('Invoice number',inv.no)}${kv('Invoice amount',money(total))}${kv('Previous payments',money(prev))}</div><div class="partycard">${kv('Current payment',money(p.reversed?0:p.amount))}${kv('Remaining balance',money(rem))}${kv('Invoice status',invStatus(inv))}</div></div>`;
  }
  const audit=(p.audit||[]).map(a=>`<tr><td>${a.at}</td><td>${esc(a.by)}</td><td>${esc(a.action)}</td><td>${esc(a.detail)}</td></tr>`).join('')||'<tr><td colspan=4 class="empty">No activity recorded.</td></tr>';
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:860px">
   <div class="invhead"><div><h3 style="border:none;margin:0;padding:0">Payment ${p.id}</h3><div class="sub">${t} \u00b7 ${p.date} \u00b7 ${esc(p.method)}</div></div><div>${badgeHTML(t)} ${p.reversed?badgeHTML('Reversed'):badgeHTML('Received')}</div></div>
   <div class="sectitle" style="margin-top:14px">Payment summary</div>
   <div class="partygrid"><div class="partycard">${kv('Payment ID',p.id)}${kv('Payment type',t)}${kv('Amount',money(p.amount))}${kv('Payment date',p.date)}</div><div class="partycard">${kv('Payment method',p.method)}${kv('Reference ID',p.ref||'\u2014')}${kv('Payment status',p.reversed?'Reversed':'Received')}${kv('Notes',p.notes||'\u2014')}</div></div>
   <div class="sectitle" style="margin-top:14px">Project & client</div>
   ${partyBlockHTML(pr.id)}
   ${invBlock}
   ${proofBlockHTML(p)}
   <div class="sectitle" style="margin-top:14px">Record information</div>
   <div class="partygrid"><div class="partycard">${kv('Recorded by',p.createdBy||'\u2014')}${kv('Created',p.createdAt||'\u2014')}</div><div class="partycard">${kv('Last updated',lastUpdated(p))}${p.reversed?kv('Reversal reason',p.reversal.reason):''}</div></div>
   <div class="sectitle" style="margin-top:14px">Activity history</div>
   <div class="tablewrap"><table><thead><tr><th>When</th><th>By</th><th>Action</th><th>Detail</th></tr></thead><tbody>${audit}</tbody></table></div>
   <div class="modalfoot noprint">
    <button class="btn btn-ghost" onclick="closeModal()">Close</button>
    <button class="btn btn-ghost" onclick="payReceipt('${p.id}')">\ud83e\uddfe Receipt</button>
    ${!p.reversed?`<button class="btn btn-ghost admin-only" onclick="openEditPayment('${p.id}')">\u270f\ufe0f Edit</button><button class="btn btn-ghost admin-only" onclick="openReversePayment('${p.id}')">\u26d4 Reverse</button>`:''}
   </div>
  </div></div>`;
}
function lastUpdated(p){return p.audit&&p.audit.length?p.audit[p.audit.length-1].at:(p.createdAt||'\u2014')}

function payReceipt(id){
  const p=payments.find(x=>x.id===id); if(!p)return;
  const pr=pProject(p), inv=pInv(p), t=pType(p);
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" id="invPrint" style="max-width:660px">
   <div class="invhead"><div><div style="font-weight:800;font-size:18px;color:var(--primary-d)">MintX Solutions</div><div class="sub">MintX Management</div></div><div style="text-align:right"><div style="font-weight:700">Payment Receipt</div><div class="sub">Receipt date ${TODAY}</div></div></div>
   <div class="partygrid" style="margin-top:12px">
    <div class="partycard">${kv('Payment ID',p.id)}${kv('Client',pClient(p))}${kv('Project',pr.name)}${kv('Project ID',pr.id)}${kv('Invoice number',inv?inv.no:'Not linked')}</div>
    <div class="partycard">${kv('Payment type',t)}${kv('Payment date',p.date)}${kv('Payment method',p.method)}${kv('Reference ID',p.ref||'\u2014')}${kv('Recorded by',p.createdBy||'\u2014')}</div>
   </div>
   <div class="totalsbox" style="margin-top:12px"><div class="trow grand"><span>Amount received</span><b>${money(p.amount)}</b></div></div>
   ${p.notes?`<p class="note" style="margin-top:10px"><b>Notes:</b> ${esc(p.notes)}</p>`:''}
   ${p.reversed?`<p class="note" style="margin-top:10px;color:var(--danger)"><b>VOID:</b> reversed on ${p.reversal.date}. Reason: ${esc(p.reversal.reason)}</p>`:''}
   <p class="note" style="margin-top:14px;color:var(--muted)">This receipt confirms a payment received. It is not an invoice or a payment request.</p>
   <div class="modalfoot noprint"><button class="btn btn-ghost" onclick="closeModal()">Close</button><button class="btn btn-ghost" onclick="downloadReceiptPdf('${p.id}')">⬇ Download PDF</button><button class="btn btn-ghost" onclick="printReceiptPdf('${p.id}')">🖨️ Print</button></div>
  </div></div>`;
}

function openEditPayment(id){
  const p=payments.find(x=>x.id===id); if(!p||p.reversed)return;
  proofDraft=null;
  const methods=NP_METHODS.concat(NP_METHODS.includes(p.method)?[]:[p.method]);
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:600px">
   <h3>Edit Payment ${p.id}</h3>
   <div class="partygrid"><div class="partycard">${kv('Amount',money(p.amount))}${kv('Payment type',pType(p))}</div><div class="partycard">${kv('Invoice',pInv(p)?pInv(p).no:'Not linked')}${kv('Payment date',p.date)}</div></div>
   <div style="font-size:12px;color:var(--muted);margin:8px 0">Amount, type, invoice link and date are locked for audit integrity. To change them, reverse this payment and record a new one.</div>
   <div class="formgrid">
    <div class="field"><label>Payment method</label><select id="ep-method">${methods.map(m=>`<option ${m===p.method?'selected':''}>${m}</option>`).join('')}</select></div>
    <div class="field"><label>Transaction / reference ID</label><input id="ep-ref" value="${esc(p.ref||'')}"></div>
    <div class="field" style="grid-column:1/-1"><label>Payment notes</label><textarea id="ep-notes" rows="2">${esc(p.notes||'')}</textarea></div>
   </div>
   <div class="invsec"><div class="sectitle">Payment proof</div>${p.proof?`<div style="font-size:12.5px;margin-bottom:6px">Current: <b>${esc(p.proof.name)}</b></div>`:'<div style="font-size:12.5px;color:var(--muted);margin-bottom:6px">No proof attached.</div>'}<input type="file" class="proofinput" accept=".pdf,.jpg,.jpeg,.png" onchange="pickProof(this,'ep-proofbox')"><div id="ep-proofbox"></div></div>
   <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveEditPayment('${p.id}')">Save Changes</button></div>
  </div></div>`;
  renderProofBox('ep-proofbox');
}

function saveEditPayment(id){
  if(isSaving)return;
  const p=payments.find(x=>x.id===id); if(!p||p.reversed)return;
  const m=val('ep-method'), r=val('ep-ref').trim(), n=val('ep-notes').trim();
  const changes=[];
  if(m!==p.method)changes.push(['Payment method',p.method+' \u2192 '+m]);
  if(r!==(p.ref||''))changes.push(['Reference ID',(p.ref||'\u2014')+' \u2192 '+(r||'\u2014')]);
  if(n!==(p.notes||''))changes.push(['Notes','updated']);
  if(proofDraft)changes.push([p.proof?'Payment proof replaced':'Payment proof uploaded',proofDraft.name]);
  if(!changes.length){closeModal();showToast('No changes to save.');return;}
  isSaving=true;
  p.method=m; p.ref=r; p.notes=n;
  if(proofDraft){p.proof={name:proofDraft.name,size:proofDraft.size,type:proofDraft.type,url:proofDraft.url};proofDraft=null;}
  changes.forEach(c=>auditAdd(p,c[0],c[1]));
  isSaving=false;
  closeModal(); refreshPayments(); showToast('\u2705 Payment '+p.id+' updated. Change logged.');
}

function openReversePayment(id){
  const p=payments.find(x=>x.id===id); if(!p||p.reversed)return;
  const inv=pInv(p);
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:480px">
   <h3>Reverse Payment ${p.id}</h3>
   <div class="partycard">${kv('Amount',money(p.amount))}${kv('Client',pClient(p))}${kv('Type',pType(p))}${inv?kv('Invoice',inv.no):''}</div>
   <div style="font-size:12.5px;color:var(--muted);margin:10px 0">The payment stays in the records and is excluded from collection totals.${inv?' The invoice balance will be restored.':''}</div>
   <div class="field"><label>Reason for reversal (required)</label><textarea id="rv-reason" rows="3" placeholder="e.g. Cheque bounced / entered in error"></textarea></div>
   <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" style="background:var(--danger)" onclick="saveReversal('${p.id}')">Confirm Reversal</button></div>
  </div></div>`;
}

function saveReversal(id){
  if(isSaving)return;
  const p=payments.find(x=>x.id===id); if(!p||p.reversed)return;
  fieldError('rv-reason','');
  const reason=val('rv-reason').trim();
  if(!reason){fieldError('rv-reason','Enter a reason for the reversal.');return;}
  if(pType(p)==='Advance Payment'&&advAllocated(p.id)>0.005){showToast('Reverse this advance\u2019s allocations first (Advance Balances table).');return;}
  isSaving=true;
  p.reversed=true;
  p.reversal={date:TODAY,by:currentUserName(),reason:reason};
  auditAdd(p,'Payment reversed',reason);
  isSaving=false;
  closeModal(); refreshPayments(); refreshBills(); showToast('Payment '+p.id+' reversed. Balances updated.');
}

/* ---------- viewer identity ---------- */
function initials(n){return String(n).trim().split(' ').filter(Boolean).map(w=>w[0]).join('').slice(0,2).toUpperCase()}
function renderRoleSwitch(){
  const sel=document.getElementById('roleSwitch'); if(!sel)return;
  const cur=sel.value||'admin';
  sel.innerHTML='<option value="admin">View as: Administrator</option>'+teamMembers.map(m=>`<option value="${m.id}">View as: ${esc(m.name)} (${esc(m.role)})</option>`).join('');
  const exists=Array.from(sel.options).some(o=>o.value===cur);
  sel.value=exists?cur:'admin';
  if(!exists&&CURRENT_DEV)switchRole('admin');
}

/* ---------- expenses ---------- */
const EXP_CATS=['Software & Subscriptions','Hardware & Equipment','Office Rent','Utilities','Internet & Communication','Travel','Food & Accommodation','Employee Expenses','Marketing & Advertising','Maintenance','Professional Services','Project Development','Training & Education','Other'];
const EXP_METHODS=['Cash','Bank Transfer','UPI','Credit Card','Debit Card','Cheque','Other'];
const GENERAL='General / Company Expense';
const EXP_PAGE_SIZE=8;
let expenses=[];
let expCounter=1;
let expPayCounter=1;
let expPage=1;
let expFilters={q:'',status:'',cat:'',proj:'',method:'',vendor:'',range:'',from:'',to:''};

function exProjNameBy(pid){const p=projects.find(x=>x.id===pid);return p?p.name:GENERAL}
function exProjName(e){return exProjNameBy(e.projectId)}
function exVisible(){return role==='admin'?expenses:expenses.filter(e=>e.createdBy===currentUserName())}
function exActive(list){return list.filter(e=>!e.cancelled)}
function exDerive(e){const paid=e.payments.reduce((s,p)=>s+p.amount,0);const pending=Math.max(0,e.total-paid);return {paid:paid,pending:pending,status:pending<=0.005?'Paid':(paid>0?'Partially Paid':'Pending')}}
function exCompute(){const amt=Number(val('ex-amt'))||0,rate=Math.max(0,Number(val('ex-rate'))||0)/100,incl=val('ex-mode')==='incl';const base=incl?amt/(1+rate):amt;const tax=base*rate;return {base:base,tax:tax,total:base+tax}}
function exAudit(e,action,detail){e.audit=e.audit||[];e.audit.push({at:nowStamp(),by:currentUserName(),action:action,detail:detail||''})}
function exCard(n,l,sub){return `<div class="stat"><div class="n">${n}</div><div class="l">${l}</div>${sub?`<div style="font-size:11px;color:var(--muted);margin-top:4px">${sub}</div>`:''}</div>`}
function vendorList(){return [...new Set(expenses.map(e=>e.vendor).filter(Boolean))].sort()}
function paidByOptions(){return [ADMIN_NAME].concat(teamMembers.map(m=>m.name)).map(n=>`<option>${esc(n)}</option>`).join('')}
function csvCell(v){return '"'+String(v==null?'':v).split('"').join('""')+'"'}

function expensesHTML(){
  expFilters={q:'',status:'',cat:'',proj:'',method:'',vendor:'',range:'',from:'',to:''}; expPage=1;
  const projOpts=projects.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');
  return `<div class="pagehead"><div><h2>Expenses</h2><p>Track, manage, and monitor all company and project expenses.</p></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary" onclick="openExpenseForm()">+ Add Expense</button></div></div>
  <div class="stats" id="exStats"></div>
  <div class="sectitle" style="margin:4px 2px 8px">Recent Expenses</div>
  <div class="panel tablewrap"><table><thead><tr><th>Description</th><th>Project</th><th>Category</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead><tbody id="exRecent"></tbody></table></div>
  <div class="panel tablewrap" id="exApprPanel"><div class="sectitle">Pending Approvals</div><table><thead><tr><th>Expense ID</th><th>Description</th><th>Submitted by</th><th>Amount</th><th>Date</th><th>Action</th></tr></thead><tbody id="exApprBody"></tbody></table></div>
  <div class="sectitle" style="margin:14px 2px 8px">All Expenses</div>
  <div class="panel filters">
   <input type="text" id="exq" placeholder="Search ID, description, project, vendor, category…" oninput="expApply()">
   <select id="exstatus" onchange="expApply()"><option value="">All Payment Statuses</option><option>Paid</option><option>Partially Paid</option><option>Pending</option></select>
   <select id="excat" onchange="expApply()"><option value="">All Categories</option>${EXP_CATS.map(c=>`<option>${c}</option>`).join('')}</select>
   <select id="exproj" onchange="expApply()"><option value="">All Projects</option><option value="GEN">General / Company</option>${projOpts}</select>
   <select id="exmethod" onchange="expApply()"><option value="">All Payment Methods</option>${EXP_METHODS.map(m=>`<option>${m}</option>`).join('')}</select>
   <select id="exvendor" onchange="expApply()"><option value="">All Vendors</option>${vendorList().map(v=>`<option>${esc(v)}</option>`).join('')}</select>
   <select id="exrange" onchange="expApply()"><option value="">All Dates</option><option value="month">This Month</option><option value="lastMonth">Last Month</option><option value="custom">Custom Date Range</option></select>
   <input type="date" id="exfrom" onchange="expApply()" hidden>
   <input type="date" id="exto" onchange="expApply()" hidden>
   <button class="btn btn-primary" onclick="expApply()">Apply Filters</button>
   <button class="btn btn-ghost reset" onclick="resetExp()">Reset</button>
  </div>
  <div class="panel tablewrap"><table><thead><tr><th>Expense ID</th><th>Description</th><th>Project</th><th>Category</th><th>Vendor</th><th>Base</th><th>Tax</th><th>Total</th><th>Paid</th><th>Pending</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody id="exBody"></tbody></table>
   <div class="paginate"><span id="exCount"></span><button class="btn btn-ghost" id="exPrev" onclick="expGo(-1)">‹ Prev</button><button class="btn btn-ghost" id="exNext" onclick="expGo(1)">Next ›</button></div></div>
  <div class="sectitle" style="margin:14px 2px 8px">Project-Wise Expenses</div>
  <div class="panel tablewrap"><table><thead><tr><th>Project</th><th>Budget</th><th>Expense Count</th><th>Total</th><th>Paid</th><th>Pending</th><th>Remaining Budget</th></tr></thead><tbody id="exProjBody"></tbody></table></div>
  <div class="sectitle" style="margin:14px 2px 8px">Expense Analytics <select id="exYear" onchange="renderExpAnalytics()" style="margin-left:8px"></select></div>
  <div class="panel" id="exAnalytics"></div>
  <div class="panel" style="font-size:12.5px;color:var(--muted)">Expense payments are outgoing money and are kept separate from client payments in the Payments module.</div>`;
}

function refreshExpenses(){
  if(currentPage!=='expenses')return;
  const ap=document.getElementById('exApprPanel'); if(ap)ap.hidden=role!=='admin';
  renderExpStats(); renderExpRecent(); renderExpApprovals(); renderExpTable(); renderExpProjects(); renderExpAnalytics();
}

function renderExpStats(){
  const el=document.getElementById('exStats'); if(!el)return;
  const list=exActive(exVisible());
  const total=list.reduce((s,e)=>s+e.total,0);
  const paid=list.reduce((s,e)=>s+exDerive(e).paid,0);
  const pending=list.reduce((s,e)=>s+exDerive(e).pending,0);
  const month=list.filter(e=>e.date.slice(0,7)===TODAY.slice(0,7)).reduce((s,e)=>s+e.total,0);
  const last=list.filter(e=>e.date.slice(0,7)===prevMonth(TODAY)).reduce((s,e)=>s+e.total,0);
  const diff=last>0?Math.round((month-last)/last*100):null;
  el.innerHTML=exCard(money(total),'Total Expenses','incl. tax, excl. cancelled')+exCard(money(paid),'Paid Expenses')+exCard(money(pending),'Pending Expenses','includes partial balances')+exCard(money(month),'This Month',diff===null?'No last-month data yet':(diff>=0?'▲ ':'▼ ')+Math.abs(diff)+'% vs last month');
}

function renderExpRecent(){
  const el=document.getElementById('exRecent'); if(!el)return;
  const list=exActive(exVisible()).slice(-5).reverse();
  el.innerHTML=list.length?list.map(e=>`<tr><td>${esc(e.desc)}</td><td>${esc(exProjName(e))}</td><td>${esc(e.category)}</td><td><b>${money(e.total)}</b></td><td>${e.date}</td><td>${badgeHTML(exDerive(e).status)}</td></tr>`).join(''):`<tr><td colspan="6" class="empty">No expenses recorded yet.</td></tr>`;
}

function renderExpApprovals(){
  const el=document.getElementById('exApprBody'); if(!el)return;
  const list=exActive(expenses).filter(e=>e.approval==='Pending Approval');
  el.innerHTML=list.length?list.map(e=>`<tr><td><b>${e.id}</b></td><td>${esc(e.desc)}</td><td>${esc(e.createdBy)}</td><td>${money(e.total)}</td><td>${e.date}</td><td style="white-space:nowrap"><button class="btn btn-primary" style="padding:4px 10px;font-size:12px" onclick="setApproval('${e.id}','Approved')">Approve</button> <button class="btn btn-ghost" style="padding:4px 10px;font-size:12px" onclick="setApproval('${e.id}','Rejected')">Reject</button></td></tr>`).join(''):`<tr><td colspan="6" class="empty">No expenses waiting for approval.</td></tr>`;
}

function expApply(){
  expFilters={q:val('exq'),status:val('exstatus'),cat:val('excat'),proj:val('exproj'),method:val('exmethod'),vendor:val('exvendor'),range:val('exrange'),from:val('exfrom'),to:val('exto')};
  expPage=1;
  const c=expFilters.range==='custom';
  document.getElementById('exfrom').hidden=!c; document.getElementById('exto').hidden=!c;
  renderExpTable();
}
function resetExp(){['exq','exstatus','excat','exproj','exmethod','exvendor','exrange','exfrom','exto'].forEach(id=>document.getElementById(id).value='');expApply();}
function expGo(d){expPage+=d;renderExpTable();}

function exFilterList(){
  const f=expFilters, q=(f.q||'').trim().toLowerCase();
  return exVisible().filter(e=>{
    const d=exDerive(e);
    if(q&&![e.id,e.desc,exProjName(e),e.vendor,e.category].some(x=>String(x||'').toLowerCase().includes(q)))return false;
    if(f.status&&d.status!==f.status)return false;
    if(f.cat&&e.category!==f.cat)return false;
    if(f.proj==='GEN'&&e.projectId)return false;
    if(f.proj&&f.proj!=='GEN'&&e.projectId!==f.proj)return false;
    if(f.method&&e.method!==f.method)return false;
    if(f.vendor&&e.vendor!==f.vendor)return false;
    if(f.range==='month'&&e.date.slice(0,7)!==TODAY.slice(0,7))return false;
    if(f.range==='lastMonth'&&e.date.slice(0,7)!==prevMonth(TODAY))return false;
    if(f.range==='custom'){if(f.from&&e.date<f.from)return false;if(f.to&&e.date>f.to)return false;}
    return true;
  }).sort((a,b)=>b.date.localeCompare(a.date));
}

function renderExpTable(){
  const el=document.getElementById('exBody'); if(!el)return;
  const list=exFilterList(), pages=Math.max(1,Math.ceil(list.length/EXP_PAGE_SIZE));
  if(expPage>pages)expPage=pages; if(expPage<1)expPage=1;
  const start=(expPage-1)*EXP_PAGE_SIZE, slice=list.slice(start,start+EXP_PAGE_SIZE);
  const admin=role==='admin';
  el.innerHTML=slice.length?slice.map(e=>{
    const d=exDerive(e);
    const acts=[
      `<button class="rowbtn" title="View details" onclick="viewExpense('${e.id}')">👁</button>`,
      (admin&&!e.cancelled)?`<button class="rowbtn" title="Edit expense" onclick="openEditExpense('${e.id}')">✏️</button>`:'',
      (admin&&!e.cancelled&&e.approval==='Approved'&&d.pending>0.005)?`<button class="rowbtn" title="Record payment" onclick="openExpPay('${e.id}')">💳</button>`:'',
      e.attach?`<button class="rowbtn" title="View receipt" onclick="expReceipt('${e.id}')">📎</button>`:'',
      (admin&&!e.cancelled)?`<button class="rowbtn" title="Cancel expense" onclick="cancelExpense('${e.id}')">⛔</button>`:''
    ].join('');
    return `<tr class="${e.cancelled?'reversedrow':''}"><td><b>${e.id}</b></td><td>${esc(e.desc)}</td><td>${esc(exProjName(e))}</td><td>${esc(e.category)}</td><td>${esc(e.vendor||'—')}</td><td>${money(e.baseAmt)}</td><td>${money(e.taxAmt)}</td><td><b>${money(e.total)}</b></td><td>${money(d.paid)}</td><td>${money(d.pending)}</td><td>${e.date}</td><td>${e.cancelled?badgeHTML('Cancelled'):badgeHTML(d.status)}<div style="margin-top:4px">${badgeHTML(e.approval)}</div></td><td style="white-space:nowrap">${acts}</td></tr>`;
  }).join(''):`<tr><td colspan="13" class="empty">${expenses.length?'No expenses match your search or filters.':'No expenses yet. Click + Add Expense to record the first one.'}</td></tr>`;
  document.getElementById('exCount').textContent=`Showing ${slice.length?start+1:0}–${start+slice.length} of ${list.length} expenses`;
  document.getElementById('exPrev').disabled=expPage<=1;
  document.getElementById('exNext').disabled=expPage>=pages;
}

function renderExpProjects(){
  const el=document.getElementById('exProjBody'); if(!el)return;
  const list=exActive(exVisible());
  const rows=[{name:GENERAL,budget:0,list:list.filter(e=>!e.projectId)}].concat(projects.map(p=>({name:p.name,budget:p.budget,list:list.filter(e=>e.projectId===p.id)})));
  el.innerHTML=rows.map(r=>{
    const total=r.list.reduce((s,e)=>s+e.total,0), paid=r.list.reduce((s,e)=>s+exDerive(e).paid,0), pending=r.list.reduce((s,e)=>s+exDerive(e).pending,0);
    return `<tr><td><b>${esc(r.name)}</b></td><td>${r.budget>0?money(r.budget):'—'}</td><td>${r.list.length}</td><td>${money(total)}</td><td>${money(paid)}</td><td>${money(pending)}</td><td>${r.budget>0?money(r.budget-total):'—'}</td></tr>`;
  }).join('');
}

function renderExpAnalytics(){
  const el=document.getElementById('exAnalytics'), ys=document.getElementById('exYear'); if(!el||!ys)return;
  const list=exActive(exVisible());
  const years=[...new Set(list.map(e=>e.date.slice(0,4)).concat([TODAY.slice(0,4)]))].sort();
  const cur=ys.value||TODAY.slice(0,4);
  ys.innerHTML=years.map(y=>`<option ${y===cur?'selected':''}>${y}</option>`).join('');
  const y=ys.value;
  const inYear=list.filter(e=>e.date.slice(0,4)===y);
  const group=(arr,kf)=>{const o={};arr.forEach(e=>{const k=kf(e);o[k]=(o[k]||0)+e.total});return Object.keys(o).map(k=>[k,o[k]]).sort((a,b)=>b[1]-a[1])};
  const months=group(inYear,e=>e.date.slice(0,7)).sort((a,b)=>a[0].localeCompare(b[0]));
  const statuses=['Paid','Partially Paid','Pending'].map(s=>[s,inYear.filter(e=>exDerive(e).status===s).reduce((a,e)=>a+e.total,0)]);
  const bars=entries=>{
    if(!entries.length)return '<div class="empty" style="padding:14px">No data for this year.</div>';
    const max=Math.max(1,...entries.map(e=>e[1]));
    return entries.map(e=>`<div class="barrow"><span title="${esc(e[0])}">${esc(e[0])}</span><div class="bartrack"><div class="barfill" style="width:${(e[1]/max*100).toFixed(1)}%"></div></div><b>${money(e[1])}</b></div>`).join('');
  };
  el.innerHTML=`<div class="anacols"><div class="partycard"><h5>Monthly expense trend</h5>${bars(months)}</div><div class="partycard"><h5>Category-wise expenses</h5>${bars(group(inYear,e=>e.category))}</div><div class="partycard"><h5>Project-wise expenses</h5>${bars(group(inYear,e=>exProjName(e)))}</div><div class="partycard"><h5>Payment status distribution</h5>${bars(statuses)}</div><div class="partycard"><h5>Vendor-wise expenses</h5>${bars(group(inYear.filter(e=>e.vendor),e=>e.vendor))}</div></div>`;
}

function exportExpenses(onlyPending){
  if(role!=='admin')return;
  let rows=exFilterList();
  if(onlyPending)rows=rows.filter(e=>!e.cancelled&&exDerive(e).pending>0.005);
  const head=['Expense ID','Description','Project','Category','Vendor','Base','Tax','Total','Paid','Pending','Date','Payment Status','Approval','Cancelled','Created By'];
  const lines=[head].concat(rows.map(e=>{const d=exDerive(e);return [e.id,e.desc,exProjName(e),e.category,e.vendor,e.baseAmt.toFixed(2),e.taxAmt.toFixed(2),e.total.toFixed(2),d.paid.toFixed(2),d.pending.toFixed(2),e.date,d.status,e.approval,e.cancelled?'Yes':'No',e.createdBy]}));
  const blob=new Blob([lines.map(r=>r.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download=(onlyPending?'mintx-pending-expenses-':'mintx-expenses-')+TODAY+'.csv';
  document.body.appendChild(a); a.click(); a.remove();
  showToast('✅ Exported '+rows.length+' expense records to CSV.');
}

function openExpenseForm(){
  proofDraft=null;
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:860px">
  <h3>Add Expense</h3>
  <div class="invsec" style="margin-top:0;border-top:none;padding-top:0"><div class="sectitle">1 · Expense information</div>
   <div class="formgrid">
    <div class="field"><label>Project</label><select id="ex-proj"><option value="">${GENERAL}</option>${projects.map(p=>`<option value="${p.id}">${esc(p.name)} (${p.id})</option>`).join('')}</select></div>
    <div class="field"><label>Expense description</label><input id="ex-desc" placeholder="e.g. Purchased development software"></div>
    <div class="field"><label>Category</label><select id="ex-cat">${EXP_CATS.map(c=>`<option>${c}</option>`).join('')}</select></div>
    <div class="field"><label>Amount ($)</label><input type="number" id="ex-amt" min="0" step="0.01" oninput="exCalc()"></div>
    <div class="field"><label>Tax treatment</label><select id="ex-mode" onchange="exCalc()"><option value="excl">Amount excludes tax (add tax)</option><option value="incl">Amount includes tax (extract tax)</option></select></div>
    <div class="field"><label>Tax / GST rate (%)</label><input type="number" id="ex-rate" min="0" max="100" step="0.01" value="0" oninput="exCalc()"></div>
    <div class="field"><label>Expense date</label><input type="date" id="ex-date" value="${TODAY}"></div>
   </div>
   <div class="totalsbox" style="margin-top:10px"><div class="trow"><span>Base amount</span><b id="ex-base">$0.00</b></div><div class="trow"><span>Tax</span><b id="ex-taxv">$0.00</b></div><div class="trow grand"><span>Final amount</span><b id="ex-total">$0.00</b></div></div>
  </div>
  <div class="invsec"><div class="sectitle">2 · Payment &amp; vendor</div>
   <div class="formgrid">
    <div class="field"><label>Vendor / supplier</label><input id="ex-vendor" list="ex-vendors" placeholder="Type or pick an existing vendor"><datalist id="ex-vendors">${vendorList().map(v=>`<option value="${esc(v)}">`).join('')}</datalist></div>
    <div class="field"><label>Paid by</label><select id="ex-paidby">${paidByOptions()}</select></div>
    <div class="field"><label>Payment method</label><select id="ex-method">${EXP_METHODS.map(m=>`<option>${m}</option>`).join('')}</select></div>
    <div class="field"><label>Amount paid now ($)</label><input type="number" id="ex-paidnow" min="0" step="0.01" value="0" oninput="exSyncStatus()"></div>
    <div class="field"><label>Payment date</label><input type="date" id="ex-paydate" value="${TODAY}"></div>
    <div class="field"><label>Transaction / reference ID</label><input id="ex-ref" placeholder="Optional"></div>
   </div>
   <div style="font-size:12px;color:var(--muted);margin-top:8px">Resulting payment status: <b id="ex-status">Pending</b></div>
  </div>
  <div class="invsec"><div class="sectitle">3 · Receipt (optional)</div>
   <input type="file" class="proofinput" accept=".pdf,.jpg,.jpeg,.png" onchange="pickProof(this,'ex-proofbox')">
   <div style="font-size:11.5px;color:var(--muted);margin-top:4px">PDF, JPG, JPEG or PNG · max 5 MB</div>
   <div id="ex-proofbox"></div>
  </div>
  <div class="invsec"><div class="sectitle">4 · Notes</div>
   <div class="formgrid"><div class="field"><label>Notes</label><textarea id="ex-notes" rows="2"></textarea></div><div class="field"><label>Internal comments</label><textarea id="ex-internal" rows="2"></textarea></div></div>
   <div style="font-size:12px;color:var(--muted);margin-top:6px">Created by ${esc(currentUserName())}${role==='admin'?' · approved automatically (administrator)':' · submitted for approval'}</div>
  </div>
  <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveExpense()">Save Expense</button></div>
 </div></div>`;
  exCalc(); renderProofBox('ex-proofbox');
}

function exCalc(){const c=exCompute(); setText('ex-base',money(c.base)); setText('ex-taxv',money(c.tax)); setText('ex-total',money(c.total)); exSyncStatus();}
function exSyncStatus(){const total=exCompute().total, paid=Number(val('ex-paidnow'))||0; const el=document.getElementById('ex-status'); if(el)el.textContent=paid<=0.005?'Pending':(paid>=total-0.005?'Paid':'Partially Paid');}

function saveExpense(){
  if(isSaving)return;
  ['ex-desc','ex-amt','ex-rate','ex-paidnow','ex-paydate'].forEach(id=>fieldError(id,''));
  let ok=true; const fail=(id,m)=>{fieldError(id,m);ok=false;};
  const desc=val('ex-desc').trim();
  if(!desc)fail('ex-desc','Description is required.');
  const amt=Number(val('ex-amt'));
  if(!(amt>0))fail('ex-amt','Enter a positive amount.');
  const rate=Number(val('ex-rate'))||0;
  if(rate<0||rate>100)fail('ex-rate','Tax rate must be between 0 and 100.');
  const c=exCompute();
  const paidNow=Number(val('ex-paidnow'))||0;
  if(paidNow<0)fail('ex-paidnow','Amount cannot be negative.');
  else if(paidNow>c.total+0.005)fail('ex-paidnow','Paid amount cannot exceed the total of '+money(c.total)+'.');
  else if(paidNow>0&&role!=='admin')fail('ex-paidnow','Payments are recorded by an administrator after approval.');
  if(paidNow>0&&!val('ex-paydate'))fail('ex-paydate','Payment date is required when a payment is recorded.');
  if(!ok)return;
  isSaving=true;
  const approval=role==='admin'?'Approved':'Pending Approval';
  const e={id:'EXP-'+String(expCounter++).padStart(4,'0'),desc:desc,projectId:val('ex-proj'),category:val('ex-cat'),vendor:val('ex-vendor').trim(),
    baseAmt:c.base,taxRate:rate,taxMode:val('ex-mode'),taxAmt:c.tax,total:c.total,date:val('ex-date'),method:val('ex-method'),paidBy:val('ex-paidby'),
    notes:val('ex-notes').trim(),internal:val('ex-internal').trim(),attach:proofDraft?{name:proofDraft.name,size:proofDraft.size,type:proofDraft.type,url:proofDraft.url}:null,
    payments:[],approval:approval,cancelled:false,createdBy:currentUserName(),createdAt:nowStamp(),updatedBy:currentUserName(),updatedAt:nowStamp(),audit:[]};
  exAudit(e,'Expense created',desc+' · '+money(c.total)+(approval==='Pending Approval'?' · submitted for approval':''));
  if(paidNow>0){
    e.payments.push({id:'EPY-'+String(expPayCounter++).padStart(4,'0'),amount:paidNow,date:val('ex-paydate'),method:e.method,ref:val('ex-ref').trim(),proof:null});
    exAudit(e,'Payment recorded',money(paidNow));
  }
  expenses.push(e); proofDraft=null; isSaving=false;
  closeModal(); refreshExpenses();
  showToast('✅ Expense '+e.id+' saved'+(approval==='Pending Approval'?' and sent for approval.':'.'));
}

function openExpPay(id){
  const e=expenses.find(x=>x.id===id); if(!e||e.cancelled)return;
  const d=exDerive(e);
  if(e.approval!=='Approved'){showToast('This expense must be approved before a payment can be recorded.');return;}
  if(d.pending<=0.005){showToast('This expense is already fully paid.');return;}
  proofDraft=null;
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:600px">
   <h3>Record Payment · ${e.id}</h3>
   <div class="partygrid"><div class="partycard">${kv('Expense ID',e.id)}${kv('Description',e.desc)}${kv('Vendor',e.vendor||'—')}</div><div class="partycard">${kv('Total expense',money(e.total))}${kv('Previously paid',money(d.paid))}${kv('Remaining balance',money(d.pending))}</div></div>
   <div class="formgrid" style="margin-top:12px">
    <div class="field"><label>Current payment amount ($)</label><input type="number" id="xp-amt" min="0" step="0.01" value="${d.pending.toFixed(2)}"></div>
    <div class="field"><label>Payment date</label><input type="date" id="xp-date" value="${TODAY}"></div>
    <div class="field"><label>Payment method</label><select id="xp-method">${EXP_METHODS.map(m=>`<option ${m===e.method?'selected':''}>${m}</option>`).join('')}</select></div>
    <div class="field"><label>Transaction / reference ID</label><input id="xp-ref"></div>
   </div>
   <div class="invsec"><div class="sectitle">Payment proof (optional)</div><input type="file" class="proofinput" accept=".pdf,.jpg,.jpeg,.png" onchange="pickProof(this,'xp-proofbox')"><div id="xp-proofbox"></div></div>
   <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveExpPay('${e.id}')">Save Payment</button></div>
  </div></div>`;
  renderProofBox('xp-proofbox');
}

function saveExpPay(id){
  if(isSaving)return;
  const e=expenses.find(x=>x.id===id); if(!e)return;
  const before=exDerive(e);
  fieldError('xp-amt',''); fieldError('xp-date','');
  const amt=Number(val('xp-amt'));
  if(!(amt>0)){fieldError('xp-amt','Enter an amount greater than 0.');return;}
  if(amt>before.pending+0.005){fieldError('xp-amt','Cannot exceed the remaining balance of '+money(before.pending)+'.');return;}
  if(!val('xp-date')){fieldError('xp-date','Payment date is required.');return;}
  isSaving=true;
  e.payments.push({id:'EPY-'+String(expPayCounter++).padStart(4,'0'),amount:amt,date:val('xp-date'),method:val('xp-method'),ref:val('xp-ref').trim(),
    proof:proofDraft?{name:proofDraft.name,size:proofDraft.size,type:proofDraft.type,url:proofDraft.url}:null});
  e.method=val('xp-method'); e.updatedBy=currentUserName(); e.updatedAt=nowStamp();
  const after=exDerive(e);
  exAudit(e,'Payment recorded',money(amt)+' · status now '+after.status);
  proofDraft=null; isSaving=false;
  closeModal(); refreshExpenses();
  showToast(after.status==='Paid'?'✅ Expense fully paid.':'✅ Payment recorded. Remaining balance '+money(after.pending)+'.');
}

function setApproval(id,st){
  if(role!=='admin')return;
  const e=expenses.find(x=>x.id===id); if(!e)return;
  if(st==='Rejected'&&!confirm('Reject expense '+e.id+'? It will not be eligible for payment.'))return;
  e.approval=st;
  exAudit(e,st==='Approved'?'Expense approved':'Expense rejected',e.desc);
  closeModal(); refreshExpenses();
  showToast(st==='Approved'?'✅ Expense '+e.id+' approved.':'Expense '+e.id+' rejected.');
}

function cancelExpense(id){
  if(role!=='admin')return;
  const e=expenses.find(x=>x.id===id); if(!e||e.cancelled)return;
  if(!confirm('Cancel expense '+e.id+'? It will be excluded from totals but kept in the records.'))return;
  e.cancelled=true;
  exAudit(e,'Expense cancelled','excluded from totals');
  closeModal(); refreshExpenses();
  showToast('Expense '+e.id+' cancelled.');
}

function openEditExpense(id){
  if(role!=='admin')return;
  const e=expenses.find(x=>x.id===id); if(!e||e.cancelled)return;
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:640px">
   <h3>Edit Expense ${e.id}</h3>
   <div class="formgrid">
    <div class="field"><label>Description</label><input id="ee-desc" value="${esc(e.desc)}"></div>
    <div class="field"><label>Project</label><select id="ee-proj"><option value="">${GENERAL}</option>${projects.map(p=>`<option value="${p.id}" ${p.id===e.projectId?'selected':''}>${esc(p.name)}</option>`).join('')}</select></div>
    <div class="field"><label>Category</label><select id="ee-cat">${EXP_CATS.map(c=>`<option ${c===e.category?'selected':''}>${c}</option>`).join('')}</select></div>
    <div class="field"><label>Vendor</label><input id="ee-vendor" value="${esc(e.vendor)}"></div>
    <div class="field" style="grid-column:1/-1"><label>Notes</label><textarea id="ee-notes" rows="2">${esc(e.notes)}</textarea></div>
    <div class="field" style="grid-column:1/-1"><label>Internal comments</label><textarea id="ee-internal" rows="2">${esc(e.internal)}</textarea></div>
   </div>
   <div style="font-size:12px;color:var(--muted);margin-top:8px">Amount, tax and payments are locked for audit integrity. Every change is logged in the activity history.</div>
   <div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveEditExpense('${e.id}')">Save Changes</button></div>
  </div></div>`;
}

function saveEditExpense(id){
  if(isSaving)return;
  const e=expenses.find(x=>x.id===id); if(!e)return;
  const nd=val('ee-desc').trim();
  if(!nd){fieldError('ee-desc','Description is required.');return;}
  const np=val('ee-proj'), nc=val('ee-cat'), nv=val('ee-vendor').trim(), nn=val('ee-notes').trim(), ni=val('ee-internal').trim();
  const changes=[];
  if(nd!==e.desc)changes.push(['Description',e.desc+' → '+nd]);
  if(np!==(e.projectId||''))changes.push(['Project',exProjNameBy(np)]);
  if(nc!==e.category)changes.push(['Category',e.category+' → '+nc]);
  if(nv!==(e.vendor||''))changes.push(['Vendor',(e.vendor||'—')+' → '+(nv||'—')]);
  if(nn!==(e.notes||''))changes.push(['Notes','updated']);
  if(ni!==(e.internal||''))changes.push(['Internal comments','updated']);
  if(!changes.length){closeModal();showToast('No changes to save.');return;}
  changes.forEach(c=>exAudit(e,'Expense edited',c[0]+': '+c[1]));
  Object.assign(e,{desc:nd,projectId:np,category:nc,vendor:nv,notes:nn,internal:ni,updatedBy:currentUserName(),updatedAt:nowStamp()});
  closeModal(); refreshExpenses(); showToast('✅ Expense '+e.id+' updated.');
}

function expReceipt(id){
  const e=expenses.find(x=>x.id===id); if(!e||!e.attach)return;
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:520px"><h3>Receipt · ${e.id}</h3>${proofBlockHTML({proof:e.attach})}<div class="modalfoot"><button class="btn btn-ghost" onclick="closeModal()">Close</button></div></div></div>`;
}

function viewExpense(id){
  const e=expenses.find(x=>x.id===id); if(!e)return;
  const d=exDerive(e), admin=role==='admin';
  const payRows=e.payments.map(p=>`<tr><td>${p.id}</td><td>${p.date}</td><td>${esc(p.method)}</td><td>${esc(p.ref||'—')}</td><td>${money(p.amount)}</td></tr>`).join('')||'<tr><td colspan="5" class="empty">No payments recorded yet.</td></tr>';
  const audit=(e.audit||[]).map(a=>`<tr><td>${a.at}</td><td>${esc(a.by)}</td><td>${esc(a.action)}</td><td>${esc(a.detail)}</td></tr>`).join('');
  const btns=[
    '<button class="btn btn-ghost" onclick="closeModal()">Close</button>',
    (admin&&!e.cancelled)?`<button class="btn btn-ghost" onclick="openEditExpense('${e.id}')">✏️ Edit</button>`:'',
    (admin&&!e.cancelled&&e.approval==='Approved'&&d.pending>0.005)?`<button class="btn btn-primary" onclick="openExpPay('${e.id}')">💳 Record Payment</button>`:'',
    (admin&&e.approval==='Pending Approval')?`<button class="btn btn-primary" onclick="setApproval('${e.id}','Approved')">Approve</button><button class="btn btn-ghost" onclick="setApproval('${e.id}','Rejected')">Reject</button>`:'',
    (admin&&!e.cancelled)?`<button class="btn btn-ghost" onclick="cancelExpense('${e.id}')">⛔ Cancel</button>`:''
  ].join('');
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:860px">
   <div class="invhead"><div><h3 style="border:none;margin:0;padding:0">Expense ${e.id}</h3><div class="sub">${esc(e.desc)}</div></div><div>${e.cancelled?badgeHTML('Cancelled'):badgeHTML(d.status)} ${badgeHTML(e.approval)}</div></div>
   <div class="sectitle" style="margin-top:14px">Expense overview</div>
   <div class="partygrid"><div class="partycard">${kv('Expense ID',e.id)}${kv('Category',e.category)}${kv('Project',exProjName(e))}${kv('Expense date',e.date)}</div><div class="partycard">${kv('Base amount',money(e.baseAmt))}${kv('Tax ('+e.taxRate+'%)',money(e.taxAmt))}${kv('Total amount',money(e.total))}${kv('Tax treatment',e.taxMode==='incl'?'Tax included':'Tax added')}</div></div>
   <div class="sectitle" style="margin-top:14px">Vendor & payment</div>
   <div class="partygrid"><div class="partycard">${kv('Vendor',e.vendor||'—')}${kv('Paid by',e.paidBy||'—')}${kv('Payment method',e.method)}</div><div class="partycard">${kv('Total amount',money(e.total))}${kv('Total paid',money(d.paid))}${kv('Remaining balance',money(d.pending))}${kv('Payment status',e.cancelled?'Cancelled':d.status)}</div></div>
   <div class="sectitle" style="margin-top:14px">Payment history</div>
   <div class="tablewrap"><table><thead><tr><th>Payment ID</th><th>Date</th><th>Method</th><th>Reference</th><th>Amount</th></tr></thead><tbody>${payRows}</tbody></table></div>
   ${e.attach?proofBlockHTML({proof:e.attach}):'<div class="partyempty" style="margin-top:12px">No receipt attached.</div>'}
   <div class="sectitle" style="margin-top:14px">Notes</div>
   <p class="note">${esc(e.notes||'—')}</p>
   ${admin?`<p class="note"><b>Internal:</b> ${esc(e.internal||'—')}</p>`:''}
   <div class="sectitle" style="margin-top:14px">Activity history</div>
   <div class="partycard" style="font-size:12px;margin-bottom:8px">${kv('Created by',e.createdBy)}${kv('Created',e.createdAt)}${kv('Last modified by',e.updatedBy||e.createdBy)}${kv('Last modified',e.updatedAt||e.createdAt)}</div>
   <div class="tablewrap"><table><thead><tr><th>When</th><th>By</th><th>Action</th><th>Detail</th></tr></thead><tbody>${audit}</tbody></table></div>
   <div class="modalfoot noprint">${btns}</div>
  </div></div>`;
}

/* ---------- edit & view actions ---------- */
const PROJECT_TYPES=['Web Development','Mobile Application','Software Development','UI/UX Design','Other'];
function selOpts(arr,cur){return arr.map(o=>`<option ${o===cur?'selected':''}>${esc(o)}</option>`).join('')}
function editShell(title,body,footer){return `<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" style="max-width:680px"><h3>${title}</h3>${body}<div class="modalfoot">${footer}</div></div></div>`}

function viewProject(id){
  const p=projects.find(x=>x.id===id); if(!p)return;
  const c=clients.find(x=>x.name===p.client);
  document.getElementById('modalRoot').innerHTML=editShell(esc(p.name),`<div class="sub" style="margin-bottom:10px">${p.id} · ${esc(p.type)}</div><div style="margin-bottom:10px">${badgeHTML(p.status)} ${badgeHTML(p.priority)}</div><div class="partygrid"><div class="partycard"><h5>Overview</h5>${kv('Client',p.client)}${kv('Tech stack',p.stack)}${kv('Team',teamLabel(p))}${kv('Team members',teamMemberNames(p))}${kv('Progress',p.progress+'%')}</div><div class="partycard"><h5>Schedule &amp; budget</h5>${kv('Start date',p.start)}${kv('Expected completion',p.due)}${kv('Budget',money(p.budget))}${kv('Client email',c?c.email:'—')}</div></div><div class="sectitle" style="margin-top:14px">Description</div><p class="note">${esc(p.desc||'No description added.')}</p>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Close</button>${role==='admin'?`<button class="btn btn-primary" onclick="openEditProject('${p.id}')">✏️ Edit project</button>`:''}`);
}
function openEditProject(id){
  if(role!=='admin')return; const p=projects.find(x=>x.id===id); if(!p)return;
  const body=`<div class="formgrid">
   <div class="field"><label>Project name</label><input id="pe-name" value="${esc(p.name)}"></div>
   <div class="field"><label>Client</label><select id="pe-client">${selOpts(clients.map(c=>c.name),p.client)}</select></div>
   <div class="field"><label>Type</label><select id="pe-type">${selOpts(PROJECT_TYPES,p.type)}</select></div>
   <div class="field"><label>Technology stack</label><input id="pe-stack" value="${esc(p.stack)}"></div>
   <div class="field"><label>Priority</label><select id="pe-priority">${selOpts(['Low','Medium','High','Urgent'],p.priority)}</select></div>
   <div class="field"><label>Status</label><select id="pe-status">${selOpts(['Planning','In Progress','Completed','Delayed','On Hold'],p.status)}</select></div>
   <div class="field"><label>Start date</label><input type="date" id="pe-start" value="${p.start}"></div>
   <div class="field"><label>Expected completion</label><input type="date" id="pe-due" value="${p.due}"></div>
   <div class="field"><label>Budget ($)</label><input type="number" id="pe-budget" min="0" step="0.01" value="${p.budget}"></div>
   <div class="field"><label>Progress (%)</label><input type="number" id="pe-progress" min="0" max="100" value="${p.progress}"></div>
   <div class="field"><label>Assigned team</label>${teamSelectHTML('pe-team',p.teamId)}</div>
   <div class="field" style="grid-column:1/-1"><label>Description</label><textarea id="pe-desc" rows="2">${esc(p.desc||'')}</textarea></div>
  </div>`;
  document.getElementById('modalRoot').innerHTML=editShell('Edit project · '+p.id,body,`<button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveEditProject('${p.id}')">Save Changes</button>`);
}
function saveEditProject(id){
  const p=projects.find(x=>x.id===id); if(!p)return;
  fieldError('pe-name',''); fieldError('pe-budget','');
  const name=val('pe-name').trim();
  if(!name){fieldError('pe-name','Project name is required.');return;}
  const budget=Number(val('pe-budget'))||0;
  if(budget<0){fieldError('pe-budget','Budget cannot be negative.');return;}
  const prevTeam=p.teamId;
  const t=teams.find(x=>x.id===val('pe-team'));
  Object.assign(p,{name:name,client:val('pe-client'),type:val('pe-type'),stack:val('pe-stack').trim()||'—',priority:val('pe-priority'),status:val('pe-status'),start:val('pe-start'),due:val('pe-due'),budget:budget,progress:Math.min(100,Math.max(0,Number(val('pe-progress'))||0)),team:t?t.name:'Unassigned',teamId:t?t.id:'',desc:val('pe-desc').trim()});
  if(t&&t.id!==prevTeam)t.members.forEach(m=>addNotification(m.name,'You were added to project "'+name+'" ('+t.name+')',null));
  closeModal(); renderPage(); showToast('✅ Project updated.');
}

function viewClient(id){
  const c=clients.find(x=>x.id===id); if(!c)return;
  const pc=projects.filter(p=>p.client===c.name).length;
  const ic=invoices.filter(i=>{const p=projects.find(x=>x.id===i.projectId);return p&&p.client===c.name}).length;
  document.getElementById('modalRoot').innerHTML=editShell(esc(c.name),`<div class="sub" style="margin-bottom:10px">${c.id} · ${esc(c.company||'—')}</div><div style="margin-bottom:10px">${badgeHTML(c.status)}</div><div class="partygrid"><div class="partycard"><h5>Contact</h5>${kv('Email',c.email)}${kv('Phone',c.phone)}${kv('Company',c.company)}</div><div class="partycard"><h5>Account</h5>${kv('Projects',pc)}${kv('Invoices',ic)}${kv('Registered',c.reg)}${kv('Billing address',c.address||'—')}</div></div><div class="sectitle" style="margin-top:14px">Notes</div><p class="note">${esc(c.notes||'No notes.')}</p>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Close</button>${role==='admin'?`<button class="btn btn-primary" onclick="openEditClient('${c.id}')">✏️ Edit client</button>`:''}`);
}
function openEditClient(id){
  if(role!=='admin')return; const c=clients.find(x=>x.id===id); if(!c)return;
  const body=`<div class="formgrid">
   <div class="field"><label>Client name</label><input id="ce-name" value="${esc(c.name)}" placeholder="e.g. Priya Sharma" oninput="liveValidateName('ce-name')"></div>
   <div class="field"><label>Email</label><input id="ce-email" value="${esc(c.email)}" placeholder="e.g. priya@company.com" oninput="liveValidateEmail('ce-email')"></div>
   <div class="field"><label>Phone</label><input id="ce-phone" value="${esc(c.phone)}" placeholder="e.g. 9876543210" oninput="liveValidatePhone('ce-phone')"></div>
   <div class="field"><label>Company</label><input id="ce-company" value="${esc(c.company)}"></div>
   <div class="field"><label>Type</label><select id="ce-type">${selOpts(['Corporate','SMB'],c.type)}</select></div>
   <div class="field"><label>Status</label><select id="ce-status">${selOpts(['Active','Inactive','Lead'],c.status)}</select></div>
   <div class="field" style="grid-column:1/-1"><label>Address</label><input id="ce-address" value="${esc(c.address||'')}"></div>
   <div class="field" style="grid-column:1/-1"><label>Notes</label><textarea id="ce-notes" rows="2">${esc(c.notes||'')}</textarea></div>
  </div>`;
  document.getElementById('modalRoot').innerHTML=editShell('Edit client · '+c.id,body,`<button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveEditClient('${c.id}')">Save Changes</button>`);
}
function saveEditClient(id){
  const c=clients.find(x=>x.id===id); if(!c)return;
  ['ce-name','ce-email','ce-phone'].forEach(x=>fieldError(x,''));
  let ok=true;
  const name=val('ce-name').trim(), email=val('ce-email').trim(), phone=val('ce-phone').trim();
  if(!name){fieldError('ce-name','Name is required.');ok=false;} else if(!isValidName(name)){fieldError('ce-name','Name can only contain letters and spaces.');ok=false;}
  if(email&&!isValidEmail(email)){fieldError('ce-email','Enter a valid email address (must contain @ and a domain).');ok=false;}
  if(phone&&!isValidPhone(phone)){fieldError('ce-phone','Phone number can only contain digits.');ok=false;}
  if(!ok)return;
  const old=c.name;
  Object.assign(c,{name:name,email:email,phone:phone,company:val('ce-company').trim(),type:val('ce-type'),status:val('ce-status'),address:val('ce-address').trim(),notes:val('ce-notes').trim()});
  if(old!==name){projects.forEach(p=>{if(p.client===old)p.client=name}); invoices.forEach(i=>{if(i.clientName===old)i.clientName=name}); payments.forEach(p=>{if(p.clientName===old)p.clientName=name});}
  closeModal(); renderPage(); showToast('✅ Client updated.');
}

function viewTeam(id){
  const m=teamMembers.find(x=>x.id===id); if(!m)return;
  const ap=projectsOf(m).length, at=tasks.filter(t=>t.assignee===m.name).length;
  document.getElementById('modalRoot').innerHTML=editShell(esc(m.name),`<div class="sub" style="margin-bottom:10px">${m.id} · ${esc(m.role)}</div><div style="margin-bottom:10px">${badgeHTML(m.status)} ${badgeHTML(m.role)}</div><div class="partygrid"><div class="partycard"><h5>Contact</h5>${kv('Email',m.email)}${kv('Phone',m.phone)}</div><div class="partycard"><h5>Workload</h5>${kv('Assigned projects',ap)}${kv('Assigned tasks',at)}</div></div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">Close</button>${role==='admin'?`<button class="btn btn-primary" onclick="openEditTeam('${m.id}')">✏️ Edit member</button>`:''}`);
}
function openEditTeam(id){
  if(role!=='admin')return; const m=teamMembers.find(x=>x.id===id); if(!m)return;
  const body=`<div class="formgrid">
   <div class="field"><label>Full name</label><input id="me-name" value="${esc(m.name)}" placeholder="e.g. Priya" oninput="liveValidateName('me-name')"></div>
   <div class="field"><label>Email</label><input id="me-email" value="${esc(m.email)}" placeholder="e.g. priya@mintx.com" oninput="liveValidateEmail('me-email')"></div>
   <div class="field"><label>Phone</label><input id="me-phone" value="${esc(m.phone)}" placeholder="e.g. 9876543210" oninput="liveValidatePhone('me-phone')"></div>
   <div class="field"><label>Role</label><select id="me-role">${selOpts(ROLES,m.role)}</select></div>
   <div class="field"><label>Status</label><select id="me-status">${selOpts(['Active','Inactive'],m.status)}</select></div>
  </div>`;
  document.getElementById('modalRoot').innerHTML=editShell('Edit team member · '+m.id,body,`<button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveEditTeam('${m.id}')">Save Changes</button>`);
}
function saveEditTeam(id){
  const m=teamMembers.find(x=>x.id===id); if(!m)return;
  ['me-name','me-email','me-phone'].forEach(x=>fieldError(x,''));
  let ok=true;
  const name=val('me-name').trim(), email=val('me-email').trim(), phone=val('me-phone').trim();
  if(!name){fieldError('me-name','Name is required.');ok=false;} else if(!isValidName(name)){fieldError('me-name','Name can only contain letters and spaces.');ok=false;}
  if(email&&!isValidEmail(email)){fieldError('me-email','Enter a valid email address (must contain @ and a domain).');ok=false;}
  if(phone&&!isValidPhone(phone)){fieldError('me-phone','Phone number can only contain digits.');ok=false;}
  if(!ok)return;
  const old=m.name;
  Object.assign(m,{name:name,email:email||'—',phone:phone||'—',role:val('me-role'),status:val('me-status')});
  if(old!==name){tasks.forEach(t=>{if(t.assignee===old)t.assignee=name}); expenses.forEach(e=>{if(e.createdBy===old)e.createdBy=name; if(e.paidBy===old)e.paidBy=name}); if(CURRENT_DEV===old)CURRENT_DEV=name;}
  closeModal(); renderPage(); showToast('✅ Team member updated.');
}

function openEditTask(id){
  if(role!=='admin')return; const t=tasks.find(x=>x.id===id); if(!t)return;
  const body=`<div class="formgrid">
   <div class="field"><label>Task name</label><input id="te2-name" value="${esc(t.name)}"></div>
   <div class="field"><label>Project</label><select id="te2-project">${selOpts(projects.map(p=>p.name),t.project)}</select></div>
   <div class="field"><label>Assignee</label><select id="te2-assignee">${selOpts(teamNames(),t.assignee)}</select></div>
   <div class="field"><label>Priority</label><select id="te2-priority">${selOpts(['Low','Medium','High','Urgent'],t.priority)}</select></div>
   <div class="field"><label>Status</label><select id="te2-status">${selOpts(['To Do','In Progress','Completed','Overdue'],t.status)}</select></div>
   <div class="field"><label>Deadline</label><input type="date" id="te2-due" value="${t.due}"></div>
   <div class="field" style="grid-column:1/-1"><label>Description</label><textarea id="te2-desc" rows="2">${esc(t.desc)}</textarea></div>
  </div><div style="font-size:12px;color:var(--muted);margin-top:8px">Changing the assignee notifies the new assignee.</div>`;
  document.getElementById('modalRoot').innerHTML=editShell('Edit task · '+t.id,body,`<button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveEditTask('${t.id}')">Save Changes</button>`);
}
function saveEditTask(id){
  const t=tasks.find(x=>x.id===id); if(!t)return;
  const name=val('te2-name').trim();
  if(!name){showToast('Task name is required.');return;}
  const newAsg=val('te2-assignee'), reassigned=newAsg!==t.assignee;
  Object.assign(t,{name:name,project:val('te2-project'),assignee:newAsg,priority:val('te2-priority'),status:val('te2-status'),due:val('te2-due'),desc:val('te2-desc').trim()||'—'});
  if(reassigned){t.isNew=true; t.assigned=TODAY; addNotification(newAsg,'Task assigned to you: '+name,t.id);}
  closeModal(); renderPage();
  showToast(reassigned?'✅ Task reassigned. '+newAsg+' has been notified.':'✅ Task updated.');
}

/* ---------- PDF bills & receipts ---------- */
const BS=String.fromCharCode(92);
function pdfText(s){return String(s==null?'':s).split('').map(c=>{const k=c.charCodeAt(0);return k>=32&&k<=126?c:'?'}).join('').split(BS).join(BS+BS).split('(').join(BS+'(').split(')').join(BS+')')}
function pdfCut(s,n){s=String(s==null?'':s);return s.length>n?s.slice(0,n-1)+'.':s}
function buildPdf(pages){
  const objs=[]; const add=s=>{objs.push(s);return objs.length};
  const fReg=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fBold=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  const catIdx=add(''), pagesIdx=add('');
  const kids=[];
  pages.forEach(lines=>{
    let y=800, body='';
    lines.forEach(l=>{
      if(l.rect){body+=l.g+' g '+(l.x||50)+' '+(y-l.h)+' 495 '+l.h+' re f 0 g\n'; y-=(l.gap||8); return;}
      const cells=l.cells||[{x:l.x||50,t:l.t,b:l.b}];
      cells.forEach(c=>{body+='BT /F'+(c.b?2:1)+' '+(l.s||10)+' Tf '+c.x+' '+y+' Td ('+pdfText(c.t)+') Tj ET\n'});
      y-=(l.gap||(l.s||10)+5);
    });
    const cIdx=add('<< /Length '+body.length+' >>\nstream\n'+body+'endstream');
    const pIdx=add('');
    objs[pIdx-1]='<< /Type /Page /Parent '+pagesIdx+' 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 '+fReg+' 0 R /F2 '+fBold+' 0 R >> >> /Contents '+cIdx+' 0 R >>';
    kids.push(pIdx+' 0 R');
  });
  objs[catIdx-1]='<< /Type /Catalog /Pages '+pagesIdx+' 0 R >>';
  objs[pagesIdx-1]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+kids.length+' >>';
  let out='%PDF-1.4\n'; const offs=[];
  objs.forEach((o,i)=>{offs.push(out.length); out+=(i+1)+' 0 obj\n'+o+'\nendobj\n';});
  const xref=out.length;
  out+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';
  offs.forEach(o=>{out+=String(o).padStart(10,'0')+' 00000 n \n';});
  out+='trailer\n<< /Size '+(objs.length+1)+' /Root '+catIdx+' 0 R >>\nstartxref\n'+xref+'\n%%EOF';
  return out;
}
function pdfHeader(title,no){return [{t:'MintX Solutions',s:18,b:true,gap:22},{t:'MintX Management',s:10,gap:12},{rect:true,g:0.75,h:1,gap:16},{t:title+'  '+no,s:14,b:true,gap:22}]}
function invoicePdfLines(inv){
  const p=projects.find(x=>x.id===inv.projectId)||{name:'-',id:'-',type:'-',client:''};
  const c=clients.find(x=>x.name===p.client)||{name:p.client||'-',company:'',email:'',phone:'',address:''};
  const t=calcInvoice(inv), paid=paidFor(inv.id), bal=t.total-paid;
  const L=pdfHeader('INVOICE',inv.no);
  L.push({t:'Invoice date: '+inv.date+'    Due date: '+inv.due+'    Terms: '+(inv.terms||'-'),s:10,gap:16});
  L.push({t:'Status: '+invStatus(inv),s:10,gap:22});
  L.push({t:'BILL TO',s:9,b:true,gap:14});
  L.push({t:c.name||'-',s:11,b:true,gap:14});
  [c.company,c.email,c.phone,c.address].forEach(v=>{if(v)L.push({t:v,s:10,gap:13})});
  L.push({t:'Project: '+p.name+' ('+p.id+')   Type: '+(p.type||'-'),s:10,gap:26});
  L.push({cells:[{x:50,t:'DESCRIPTION',b:true},{x:320,t:'QTY',b:true},{x:380,t:'UNIT PRICE',b:true},{x:480,t:'AMOUNT',b:true}],gap:8});
  L.push({rect:true,g:0.85,h:1,gap:12});
  inv.items.forEach(i=>L.push({cells:[{x:50,t:pdfCut(i.desc,44)},{x:320,t:String(i.qty)},{x:380,t:money(i.price)},{x:480,t:money(i.qty*i.price)}],gap:16}));
  L.push({rect:true,g:0.85,h:1,gap:16});
  const row=(k,v,b)=>L.push({cells:[{x:360,t:k,b:b},{x:480,t:v,b:b}],gap:16});
  row('Subtotal',money(t.sub)); row('Discount','-'+money(t.disc)); row('Tax ('+(inv.taxRate||0)+'%)',money(t.tax)); row('Total',money(t.total),true);
  row('Received',money(paid)); row('Balance due',money(bal),true);
  L.push({t:' ',gap:12});
  if(inv.notes)L.push({t:'Notes: '+pdfCut(inv.notes,100),s:9,gap:14});
  if(inv.tc)L.push({t:'Terms: '+pdfCut(inv.tc,100),s:9,gap:14});
  if(inv.pi)L.push({t:'Payment instructions: '+pdfCut(inv.pi,90),s:9,gap:14});
  L.push({t:'Thank you for your business.',s:10,b:true,gap:14});
  return L;
}
function receiptPdfLines(p){
  const pr=pProject(p), inv=pInv(p);
  const L=pdfHeader('PAYMENT RECEIPT',p.id);
  L.push({t:'Receipt date: '+TODAY+'    Payment date: '+p.date,s:10,gap:16});
  L.push({t:'Received from',s:9,b:true,gap:14});
  L.push({t:pClient(p),s:11,b:true,gap:14});
  L.push({t:'Project: '+pr.name+' ('+pr.id+')',s:10,gap:13});
  L.push({t:'Invoice: '+(inv?inv.no:'Not linked'),s:10,gap:13});
  L.push({t:'Payment type: '+pType(p),s:10,gap:13});
  L.push({t:'Payment method: '+p.method+'    Reference: '+(p.ref||'-'),s:10,gap:26});
  L.push({rect:true,g:0.85,h:1,gap:16});
  L.push({cells:[{x:360,t:'Amount received',b:true},{x:480,t:money(p.amount),b:true}],gap:16});
  L.push({rect:true,g:0.85,h:1,gap:18});
  if(p.notes)L.push({t:'Notes: '+pdfCut(p.notes,100),s:9,gap:14});
  L.push({t:'Recorded by: '+(p.createdBy||'-'),s:9,gap:14});
  if(p.reversed)L.push({t:'VOID: reversed on '+p.reversal.date+'. Reason: '+pdfCut(p.reversal.reason,80),s:10,b:true,gap:16});
  L.push({t:'This receipt confirms a payment received. It is not an invoice or a payment request.',s:9,gap:14});
  return L;
}
function pdfBlobUrl(text){return URL.createObjectURL(new Blob([text],{type:'application/pdf'}))}
function savePdf(name,text){
  const url=pdfBlobUrl(text);
  const a=document.createElement('a'); a.href=url; a.download=name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),5000);
  showToast('⬇ '+name+' is downloading. If nothing downloads, use Print instead.');
}
function printPdf(text){
  const url=pdfBlobUrl(text);
  const w=window.open(url,'_blank');
  if(!w){showToast('Pop-up blocked. Allow pop-ups for this page, then press Print again.');return;}
  setTimeout(()=>{try{w.focus();w.print();}catch(e){}},1000);
}
function downloadInvoicePdf(id){const inv=invoices.find(i=>i.id===id); if(inv)showBill('Invoice '+inv.no,invoiceBillHTML(inv),buildPdf([invoicePdfLines(inv)]),inv.no+'.pdf');}
function printInvoicePdf(id){const inv=invoices.find(i=>i.id===id); if(inv)printPdf(buildPdf([invoicePdfLines(inv)]));}
function downloadReceiptPdf(id){const p=payments.find(x=>x.id===id); if(p)showBill('Receipt '+p.id,receiptBillHTML(p),buildPdf([receiptPdfLines(p)]),p.id+'-receipt.pdf');}
function printReceiptPdf(id){const p=payments.find(x=>x.id===id); if(p)printPdf(buildPdf([receiptPdfLines(p)]));}

/* ---------- teams, notifications, PDF preview ---------- */
let teams=[];
let teamCounter=1;
function teamOf(p){return teams.find(t=>t.id===p.teamId)||null}
function teamLabel(p){const t=teamOf(p);return t?t.name:(p.team&&p.team!=='Unassigned'?p.team:'Unassigned')}
function teamMemberNames(p){const t=teamOf(p);return t?t.members.map(m=>m.name+' ('+m.role+(m.leader?', leader':'')+')').join(', '):'—'}
function projectsOf(m){return projects.filter(p=>{const t=teamOf(p);return t?t.members.some(x=>x.memberId===m.id):(p.team||'').includes(m.name)})}
function teamPreviewText(tid){
  const t=teams.find(x=>x.id===tid);
  if(!t)return teams.length?'Pick a team to see its leader and members.':'No teams yet. Create one in Team & Roles first.';
  const leader=t.members.find(m=>m.leader);
  return '<b>Leader:</b> '+esc(leader?leader.name:'—')+' &nbsp;·&nbsp; <b>Members:</b> '+t.members.map(m=>esc(m.name)+' ('+esc(m.role)+')').join(', ');
}
function teamPreview(id){const el=document.getElementById(id+'-prev'); if(el)el.innerHTML=teamPreviewText(document.getElementById(id).value)}
function teamSelectHTML(id,cur){
  return `<select id="${id}" onchange="teamPreview('${id}')"><option value="">No team assigned</option>${teams.map(t=>`<option value="${t.id}" ${t.id===cur?'selected':''}>${esc(t.name)} (${t.members.length} members)</option>`).join('')}</select><div id="${id}-prev" style="font-size:12px;color:var(--muted);margin-top:6px">${teamPreviewText(cur||'')}</div>`;
}
function teamsPanelHTML(){
  return `<div class="sectitle" style="margin:16px 2px 8px;display:flex;justify-content:space-between;align-items:center;gap:10px">Teams for projects ${role==='admin'?'<button class="btn btn-primary" onclick="openTeamForm()">+ Create Team</button>':''}</div><div class="teamgrid" id="teamCards"></div>`;
}
function renderTeamCards(){
  const el=document.getElementById('teamCards'); if(!el)return;
  el.innerHTML=teams.length?teams.map(t=>{
    const leader=t.members.find(m=>m.leader), pc=projects.filter(p=>p.teamId===t.id).length;
    return `<div class="teamcard"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>${esc(t.name)}</b><span class="badge b-active">${t.members.length} members</span></div>
     <div style="font-size:12px;color:var(--muted);margin:4px 0 8px">${esc(t.description||'No description')}</div>
     <div style="font-size:12.5px;margin-bottom:8px"><b>Team leader:</b> ${leader?esc(leader.name)+' ('+esc(leader.role)+')':'—'}</div>
     <div class="memberline">${t.members.map(m=>`<span class="permchip ${m.leader?'ok':'no'}">${esc(m.name)} · ${esc(m.role)}${m.leader?' ★':''}</span>`).join('')}</div>
     <div style="font-size:12px;color:var(--muted);margin-top:8px">Used by ${pc} project${pc===1?'':'s'}</div>
     ${role==='admin'?`<div style="display:flex;gap:6px;margin-top:10px"><button class="btn btn-ghost" style="padding:4px 10px;font-size:12px" onclick="openTeamForm('${t.id}')">✏️ Edit</button><button class="btn btn-ghost" style="padding:4px 10px;font-size:12px" onclick="deleteTeam('${t.id}')">🗑 Delete</button></div>`:''}</div>`;
  }).join(''):'<div class="partyempty" style="grid-column:1/-1">No teams yet. Create a team, then choose its leader and members.</div>';
}
function openTeamForm(teamId){
  if(role!=='admin')return;
  if(!teamMembers.length){showToast('Add team members in Team & Roles first.');return;}
  const t=teams.find(x=>x.id===teamId)||{name:'',description:'',members:[]};
  const rows=teamMembers.map(m=>{const s=t.members.find(x=>x.memberId===m.id);return `<tr>
    <td style="padding:8px 6px"><label style="cursor:pointer"><input type="checkbox" class="tm-pick" value="${m.id}" ${s?'checked':''} style="width:auto;margin-right:6px"><b>${esc(m.name)}</b></label><div style="font-size:11px;color:var(--muted);margin-left:22px">${esc(m.email)} · ${esc(m.role)}</div></td>
    <td style="padding:8px 6px"><select class="tm-role" data-id="${m.id}">${ROLES.map(r=>`<option ${((s?s.role:m.role)===r)?'selected':''}>${r}</option>`).join('')}</select></td>
    <td style="padding:8px 6px;text-align:center"><input type="radio" name="tm-leader" value="${m.id}" ${s&&s.leader?'checked':''}></td></tr>`}).join('');
  document.getElementById('modalRoot').innerHTML=editShell(teamId?'Edit team':'Create team',`<div class="formgrid">
    <div class="field"><label>Team name</label><input id="tf-name" value="${esc(t.name)}" placeholder="e.g. Website Squad"></div>
    <div class="field"><label>Description</label><input id="tf-desc" value="${esc(t.description||'')}"></div></div>
   <div class="sectitle" style="margin-top:12px">Members</div>
   <div class="tablewrap"><table><thead><tr><th>Person (from Team &amp; Roles)</th><th>Role in team</th><th style="text-align:center">Team leader</th></tr></thead><tbody>${rows}</tbody></table></div>
   <div style="font-size:12px;color:var(--muted);margin-top:8px">Tick the people to add, choose each person's role in this team, and mark exactly one team leader.</div>`,
   `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveTeam('${teamId||''}')">Save Team</button>`);
}
function saveTeam(teamId){
  fieldError('tf-name','');
  const name=val('tf-name').trim();
  if(!name){fieldError('tf-name','Team name is required.');return;}
  const picked=[...document.querySelectorAll('.tm-pick:checked')].map(x=>x.value);
  if(!picked.length){showToast('Select at least one team member.');return;}
  const leaderEl=document.querySelector('input[name="tm-leader"]:checked');
  if(!leaderEl||picked.indexOf(leaderEl.value)<0){showToast('Choose exactly one team leader from the selected members.');return;}
  const members=picked.map(mid=>{const m=teamMembers.find(x=>x.id===mid);const sel=document.querySelector('.tm-role[data-id="'+mid+'"]');return {memberId:mid,name:m.name,role:sel?sel.value:m.role,leader:mid===leaderEl.value};});
  const data={name:name,description:val('tf-desc').trim(),members:members};
  if(teamId){Object.assign(teams.find(x=>x.id===teamId),data);}
  else{teams.push(Object.assign({id:'TEAM-'+String(teamCounter++).padStart(3,'0')},data));}
  closeModal(); renderPage(); showToast('✅ Team '+(teamId?'updated':'created')+' with '+members.length+' member(s).');
}
function deleteTeam(id){
  const t=teams.find(x=>x.id===id); if(!t)return;
  if(!confirm('Delete team "'+t.name+'"? Projects keep their current team name.'))return;
  projects.forEach(p=>{if(p.teamId===id)p.teamId='';});
  teams=teams.filter(x=>x.id!==id);
  renderPage(); showToast('Team deleted.');
}

function needsAccept(n){
  if(!n.taskId)return false;
  const t=tasks.find(x=>x.id===n.taskId);
  return !!t&&!t.accepted&&t.assignee===currentUserName()&&/^New task assigned/.test(n.text);
}
function bellRefresh(){const p=document.getElementById('bellPanel'); const open=!!p.innerHTML; p.innerHTML=''; renderNav(); renderBellCount(); if(open)toggleBell();}
function markNotifRead(nid){const n=notifications.find(x=>x.id===nid); if(n)n.read=true; bellRefresh();}
function markAllRead(){const me=currentUserName(); notifications.forEach(n=>{if(n.to===me)n.read=true}); bellRefresh();}
function acceptFromNotif(nid){const n=notifications.find(x=>x.id===nid); if(!n)return; n.read=true; closeBell(); acceptTask(n.taskId);}

function previewPdf(title,filename,text){showBill(title,'',text,filename);}


/* ---------- badges, bill pages ---------- */
function badgeCount(id){
  const me=currentUserName();
  const re=id==='tasks'?/^New task assigned|^Task assigned to you/:(id==='documents'?/^New document in /:null);
  if(!re)return 0;
  return notifications.filter(n=>n.to===me&&!n.read&&re.test(n.text)).length;
}
function showBill(title,html,pdfText,filename){
  const url=pdfBlobUrl(pdfText);
  document.getElementById('modalRoot').innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal" id="invPrint" style="max-width:840px">
   <div class="noprint" style="font-size:12px;color:var(--muted);margin-bottom:10px">${esc(title)} · review the bill below, then Download PDF or Print.</div>
   <div class="billpaper">${html}</div>
   <div class="modalfoot noprint">
    <button class="btn btn-ghost" onclick="closeModal()">Close</button>
    <a class="btn btn-ghost" style="text-decoration:none" href="${url}" download="${esc(filename)}">⬇ Download PDF</a>
    <a class="btn btn-ghost" style="text-decoration:none" href="${url}" target="_blank" rel="noopener">↗ Open PDF</a>
    <button class="btn btn-primary" onclick="printBillHtml()">🖨️ Print</button>
   </div>
   <div class="noprint" style="font-size:11.5px;color:var(--muted);margin-top:8px">If Download or Print does nothing, this chat preview is blocking files. Open the published link in a normal browser tab and try again.</div>
  </div></div>`;
}
function invoiceBillHTML(inv){
  const p=projects.find(x=>x.id===inv.projectId)||{name:'-',id:'-',type:'-',client:''};
  const c=clients.find(x=>x.name===p.client)||{name:p.client||'-',company:'',email:'',phone:'',address:''};
  const t=calcInvoice(inv), paid=paidFor(inv.id), bal=t.total-paid;
  const rows=[['Subtotal',money(t.sub)],['Discount','-'+money(t.disc)],['Tax ('+(inv.taxRate||0)+'%)',money(t.tax)],['Total',money(t.total)],['Received',money(paid)],['Balance due',money(bal)]];
  return `<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
    <div><div style="font-size:20px;font-weight:800;color:#0f6b47">MintX Solutions</div><div style="font-size:12px;color:#555">MintX Management</div></div>
    <div style="text-align:right"><div style="font-size:16px;font-weight:700">INVOICE ${esc(inv.no)}</div><div style="font-size:12px;color:#555">Invoice date ${inv.date} · Due ${inv.due}</div><div style="font-size:12px;color:#555">Terms: ${esc(inv.terms||'-')} · Status: ${esc(invStatus(inv))}</div></div></div>
   <hr style="border:none;border-top:1px solid #ddd;margin:14px 0">
   <div style="display:flex;gap:28px;flex-wrap:wrap;font-size:13px">
    <div><b>Bill to</b><div>${esc(c.name)}</div><div>${esc(c.company||'')}</div><div>${esc(c.email||'')}</div><div>${esc(c.phone||'')}</div><div>${esc(c.address||'')}</div></div>
    <div><b>Project</b><div>${esc(p.name)} (${esc(p.id)})</div><div>Type: ${esc(p.type||'-')}</div></div></div>
   <table style="width:100%;border-collapse:collapse;margin-top:14px;font-size:13px">
    <thead><tr style="background:#eef8f2"><th style="text-align:left;padding:8px">Description</th><th style="text-align:right;padding:8px">Qty</th><th style="text-align:right;padding:8px">Unit price</th><th style="text-align:right;padding:8px">Amount</th></tr></thead>
    <tbody>${inv.items.map(i=>`<tr><td style="padding:8px;border-bottom:1px solid #e5e5e5">${esc(i.desc)}</td><td style="text-align:right;padding:8px;border-bottom:1px solid #e5e5e5">${i.qty}</td><td style="text-align:right;padding:8px;border-bottom:1px solid #e5e5e5">${money(i.price)}</td><td style="text-align:right;padding:8px;border-bottom:1px solid #e5e5e5">${money(i.qty*i.price)}</td></tr>`).join('')}</tbody></table>
   <div style="margin:12px 0 0 auto;max-width:300px;font-size:13px">${rows.map(r=>`<div style="display:flex;justify-content:space-between;padding:3px 0;${(r[0]==='Total'||r[0]==='Balance due')?'font-weight:700;border-top:1px solid #ccc;margin-top:4px':''}"><span>${r[0]}</span><span>${r[1]}</span></div>`).join('')}</div>
   ${(inv.notes||inv.tc||inv.pi)?`<div style="margin-top:14px;font-size:12px;color:#444">${inv.notes?'<div><b>Notes:</b> '+esc(inv.notes)+'</div>':''}${inv.tc?'<div><b>Terms:</b> '+esc(inv.tc)+'</div>':''}${inv.pi?'<div><b>Payment instructions:</b> '+esc(inv.pi)+'</div>':''}</div>`:''}
   <div style="margin-top:16px;font-weight:600">Thank you for your business.</div>`;
}
function receiptBillHTML(p){
  const pr=pProject(p), inv=pInv(p);
  return `<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
    <div><div style="font-size:20px;font-weight:800;color:#0f6b47">MintX Solutions</div><div style="font-size:12px;color:#555">MintX Management</div></div>
    <div style="text-align:right"><div style="font-size:16px;font-weight:700">PAYMENT RECEIPT ${esc(p.id)}</div><div style="font-size:12px;color:#555">Receipt date ${TODAY} · Payment date ${p.date}</div></div></div>
   <hr style="border:none;border-top:1px solid #ddd;margin:14px 0">
   <div style="display:flex;gap:28px;flex-wrap:wrap;font-size:13px">
    <div><b>Received from</b><div>${esc(pClient(p))}</div></div>
    <div><b>Project</b><div>${esc(pr.name)} (${esc(pr.id)})</div><div>Invoice: ${esc(inv?inv.no:'Not linked')}</div><div>Type: ${esc(pType(p))}</div></div></div>
   <table style="width:100%;border-collapse:collapse;margin-top:14px;font-size:13px">
    <tbody>
     <tr><td style="padding:8px;border-bottom:1px solid #e5e5e5">Payment method</td><td style="text-align:right;padding:8px;border-bottom:1px solid #e5e5e5">${esc(p.method)}</td></tr>
     <tr><td style="padding:8px;border-bottom:1px solid #e5e5e5">Reference ID</td><td style="text-align:right;padding:8px;border-bottom:1px solid #e5e5e5">${esc(p.ref||'-')}</td></tr>
     <tr><td style="padding:8px;border-bottom:1px solid #e5e5e5">Recorded by</td><td style="text-align:right;padding:8px;border-bottom:1px solid #e5e5e5">${esc(p.createdBy||'-')}</td></tr>
     <tr style="font-weight:700"><td style="padding:10px 8px">Amount received</td><td style="text-align:right;padding:10px 8px">${money(p.amount)}</td></tr>
    </tbody></table>
   ${p.notes?`<div style="margin-top:12px;font-size:12px;color:#444"><b>Notes:</b> ${esc(p.notes)}</div>`:''}
   ${p.reversed?`<div style="margin-top:12px;font-size:12px;color:#b3261e"><b>VOID:</b> reversed on ${p.reversal.date}. Reason: ${esc(p.reversal.reason)}</div>`:''}
   <div style="margin-top:16px;font-size:12px;color:#555">This receipt confirms a payment received. It is not an invoice or a payment request.</div>`;
}

/* ---------- login, users, print ---------- */
let users=[];
let userCounter=1;
let currentUser=null;
const ADMIN_ROLES=['Super Admin','Admin'];
function isAdminRole(r){return ADMIN_ROLES.indexOf(r)>=0}
function startApp(){ if(currentUser){renderNav();renderPage();return} showLogin(); }
function showLogin(){
  const el=document.getElementById('loginScreen'); el.hidden=false;
  const setup=users.length===0;
  el.innerHTML=LOGIN_ART+`<div class="logincard">
   <div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,var(--primary),var(--primary-d));color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800">M</span>
    <div><div style="font-weight:800;font-size:17px">MintX Management</div><div style="font-size:12px;color:var(--muted)">${setup?'Create the first administrator account':'Sign in to continue'}</div></div></div>
   ${setup?setupFormHTML():loginFormHTML()}
  </div>`;
}
function loginFormHTML(){
  return `<div class="field" style="margin-top:16px"><label>Username</label><input id="lg-user" autocomplete="username" placeholder="Your username" onkeydown="if(event.key==='Enter')doLogin()"></div>
   <div class="field"><label>Password</label><input type="password" id="lg-pass" autocomplete="current-password" placeholder="Your password" onkeydown="if(event.key==='Enter')doLogin()"></div>
   <div id="lg-msg" class="ferr" style="min-height:0;margin:6px 0 2px"></div>
   <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:6px" onclick="doLogin()">Login</button>
   <div style="font-size:11.5px;color:var(--muted);margin-top:12px">Accounts are created by an administrator and must be verified before the first sign-in.</div>`;
}
function setupFormHTML(){
  return `<div class="formgrid" style="margin-top:14px">
   <div class="field"><label>Full name</label><input id="su-name" placeholder="e.g. Hema Admin"></div>
   <div class="field"><label>Username</label><input id="su-user" placeholder="e.g. admin"></div>
   <div class="field"><label>Email</label><input id="su-email" placeholder="e.g. admin@company.com"></div>
   <div class="field"><label>Password</label><input type="password" id="su-pass" placeholder="At least 6 characters"></div>
   <div class="field"><label>Confirm password</label><input type="password" id="su-confirm"></div></div>
   <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:10px" onclick="createFirstAdmin()">Create administrator and sign in</button>`;
}
function checkUserFields(pre,opts){
  ['name','user','email','pass','confirm'].forEach(k=>fieldError(pre+'-'+k,''));
  let ok=true;
  const err=(k,m)=>{fieldError(pre+'-'+k,m); ok=false;};
  const name=val(pre+'-name').trim(), uname=val(pre+'-user').trim(), email=val(pre+'-email').trim();
  const pass=val(pre+'-pass'), conf=val(pre+'-confirm');
  if(!name)err('name','Full name is required.'); else if(!isValidName(name))err('name','Name can only contain letters and spaces.');
  if(!uname)err('user','Username is required.');
  else if(!/^[A-Za-z0-9._]{3,20}$/.test(uname))err('user','Use 3 to 20 letters, numbers, dots or underscores.');
  else if(users.some(u=>u.username.toLowerCase()===uname.toLowerCase()&&u.id!==opts.existingId))err('user','This username is already taken.');
  if(!email)err('email','Email is required.'); else if(!isValidEmail(email))err('email','Enter a valid email address (must contain @ and a domain).');
  if(opts.requirePassword||pass){
    if(pass.length<6)err('pass','Password must be at least 6 characters.');
    if(conf!==pass)err('confirm','Passwords do not match.');
  }
  return ok?{name:name,uname:uname,email:email,pass:pass}:null;
}
function createFirstAdmin(){
  const d=checkUserFields('su',{requirePassword:true}); if(!d)return;
  const u={id:'USR-'+String(userCounter++).padStart(3,'0'),name:d.name,username:d.uname,email:d.email,role:'Super Admin',status:'Active',verified:true,password:d.pass,createdBy:'Initial setup',createdAt:nowStamp()};
  users.push(u);
  teamMembers.push({id:'TM-'+(counters.tm++),name:u.name,email:u.email,phone:'—',role:u.role,status:'Active'});
  loginAs(u);
}
function doLogin(){
  fieldError('lg-user',''); fieldError('lg-pass','');
  const msg=document.getElementById('lg-msg'); if(msg)msg.textContent='';
  const uname=val('lg-user').trim(), pass=val('lg-pass');
  let ok=true;
  if(!uname){fieldError('lg-user','Username is required.');ok=false;}
  if(!pass){fieldError('lg-pass','Password is required.');ok=false;}
  if(!ok)return;
  const u=users.find(x=>x.username.toLowerCase()===uname.toLowerCase());
  if(!u){fieldError('lg-user','No account exists with this username.');return;}
  if(u.password!==pass){fieldError('lg-pass','Password is incorrect. Check it and try again.');return;}
  if(!u.verified){if(msg)msg.textContent='Your account is not verified yet. Ask an administrator to verify it.';return;}
  if(u.status!=='Active'){if(msg)msg.textContent='This account is inactive. Contact an administrator.';return;}
  loginAs(u);
}
function applyIdentity(u){
  const admin=isAdminRole(u.role);
  if(admin){role='admin'; CURRENT_DEV=''; ADMIN_NAME=u.name;}
  else{role='dev'; CURRENT_DEV=u.name;}
  document.body.className='role-'+(role==='dev'?'developer':'admin');
  document.getElementById('profAv').textContent=initials(u.name);
  document.getElementById('profName').textContent=u.name;
  document.getElementById('profRole').textContent=u.role;
  document.getElementById('roleSwitch').hidden=!admin;
}
function loginAs(u){
  currentUser=u;
  const el=document.getElementById('loginScreen'); el.hidden=true; el.innerHTML='';
  applyIdentity(u);
  currentPage='dashboard';
  renderNav(); renderBellCount(); renderPage();
  showToast('Welcome, '+u.name+'.');
}
function logout(){
  currentUser=null; role='admin'; CURRENT_DEV=''; ADMIN_NAME='Admin User';
  document.getElementById('bellPanel').innerHTML='';
  showLogin();
}

function userMgmtHTML(){
  if(role!=='admin')return '';
  return `<div class="sectitle" style="margin:18px 2px 8px;display:flex;justify-content:space-between;align-items:center;gap:10px">User Management <button class="btn btn-primary" onclick="openUserForm()">+ Add User</button></div>
   <div class="panel tablewrap"><table><thead><tr><th>Name</th><th>Username</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead><tbody id="userBody"></tbody></table></div>`;
}
function userStatusLabel(u){return !u.verified?'Pending verification':u.status}
function renderUserTable(){
  const el=document.getElementById('userBody'); if(!el)return;
  el.innerHTML=users.length?users.map(u=>{
    const me=currentUser&&currentUser.id===u.id;
    const acts=[
      !u.verified?`<button class="btn btn-primary" style="padding:4px 10px;font-size:12px" onclick="verifyUser('${u.id}')">✔ Verify</button>`:'',
      u.verified?`<button class="btn btn-ghost" style="padding:4px 10px;font-size:12px" ${me?'disabled':''} onclick="toggleUserStatus('${u.id}')">${u.status==='Active'?'Deactivate':'Activate'}</button>`:'',
      `<button class="btn btn-ghost" style="padding:4px 10px;font-size:12px" onclick="openUserForm('${u.id}')">✏️ Edit / reset password</button>`,
      `<button class="btn btn-ghost" style="padding:4px 10px;font-size:12px" ${me?'disabled':''} onclick="deleteUser('${u.id}')">🗑 Delete</button>`
    ].join(' ');
    return `<tr><td><b>${esc(u.name)}</b></td><td>@${esc(u.username)}</td><td>${esc(u.email)}</td><td>${badgeHTML(u.role)}</td><td>${badgeHTML(userStatusLabel(u))}</td><td style="white-space:nowrap">${acts}</td></tr>`;
  }).join(''):`<tr><td colspan="6" class="empty">No users yet. Click + Add User.</td></tr>`;
}
function openUserForm(id){
  if(role!=='admin')return;
  const u=id?users.find(x=>x.id===id):null;
  if(id&&!u)return;
  document.getElementById('modalRoot').innerHTML=editShell(u?'Edit user · @'+esc(u.username):'Add user',`<div class="formgrid">
    <div class="field"><label>Full name</label><input id="uf-name" value="${u?esc(u.name):''}" placeholder="e.g. Priya Sharma"></div>
    <div class="field"><label>Username</label><input id="uf-user" value="${u?esc(u.username):''}" placeholder="e.g. priya.s"></div>
    <div class="field"><label>Email</label><input id="uf-email" value="${u?esc(u.email):''}" placeholder="e.g. priya@company.com"></div>
    <div class="field"><label>Role</label><select id="uf-role">${selOpts(ROLES,u?u.role:'Developer')}</select></div>
    <div class="field"><label>${u?'New password (leave blank to keep current)':'Password'}</label><input type="password" id="uf-pass" placeholder="At least 6 characters"></div>
    <div class="field"><label>Confirm password</label><input type="password" id="uf-confirm"></div>
   </div>
   <div style="font-size:12px;color:var(--muted);margin-top:8px">New users stay unverified until an administrator clicks Verify. They cannot sign in before that.</div>`,
   `<button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveUser('${u?u.id:''}')">${u?'Save Changes':'Create User'}</button>`);
}
function saveUser(id){
  const u=id?users.find(x=>x.id===id):null;
  const d=checkUserFields('uf',{existingId:id,requirePassword:!u}); if(!d)return;
  const r=val('uf-role');
  if(u){
    const oldEmail=u.email;
    Object.assign(u,{name:d.name,username:d.uname,email:d.email,role:r});
    if(d.pass)u.password=d.pass;
    const m=teamMembers.find(x=>x.email===oldEmail); if(m)Object.assign(m,{name:d.name,email:d.email,role:r});
    if(currentUser&&currentUser.id===u.id)applyIdentity(u);
    showToast('✅ User updated.');
  } else {
    users.push({id:'USR-'+String(userCounter++).padStart(3,'0'),name:d.name,username:d.uname,email:d.email,role:r,status:'Active',verified:false,password:d.pass,createdBy:currentUserName(),createdAt:nowStamp()});
    if(!teamMembers.some(x=>x.email===d.email))teamMembers.push({id:'TM-'+(counters.tm++),name:d.name,email:d.email,phone:'—',role:r,status:'Active'});
    showToast('✅ User created. Verify them before they can sign in.');
  }
  closeModal(); renderPage();
}
function verifyUser(id){const u=users.find(x=>x.id===id); if(!u)return; u.verified=true; u.status='Active'; renderPage(); showToast('✅ '+u.name+' is verified and can sign in.');}
function toggleUserStatus(id){
  const u=users.find(x=>x.id===id); if(!u)return;
  if(currentUser&&currentUser.id===id){showToast('You cannot deactivate your own account.');return;}
  u.status=u.status==='Active'?'Inactive':'Active'; renderPage(); showToast(u.name+' is now '+u.status.toLowerCase()+'.');
}
function deleteUser(id){
  const u=users.find(x=>x.id===id); if(!u)return;
  if(currentUser&&currentUser.id===id){showToast('You cannot delete your own account.');return;}
  const otherAdmins=users.filter(x=>x.id!==id&&isAdminRole(x.role)&&x.verified&&x.status==='Active').length;
  if(isAdminRole(u.role)&&otherAdmins===0){showToast('At least one active administrator must remain.');return;}
  if(!confirm('Delete user @'+u.username+'? They will no longer be able to sign in.'))return;
  users=users.filter(x=>x.id!==id); renderPage(); showToast('User deleted.');
}
function printBillHtml(){
  const src=document.querySelector('#invPrint .billpaper'); if(!src)return;
  const w=window.open('','_blank');
  if(!w){showToast('Pop-up blocked. Allow pop-ups for this page, then press Print again.');return;}
  w.document.open();
  w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Bill</title><style>body{font-family:Arial,sans-serif;margin:28px;color:#111}table{font-size:13px}@page{margin:14mm}</style></head><body>'+src.outerHTML+'</body></html>');
  w.document.close();
  setTimeout(()=>{try{w.focus();w.print();}catch(e){}},400);
}

/* ---------- artwork ---------- */
const BANNER_ART='<svg class="bannerart" viewBox="0 0 320 150" aria-hidden="true"><defs><linearGradient id="bnLeft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4f8ee"/><stop offset="1" stop-color="#a9e6c8"/></linearGradient><linearGradient id="bnRight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fe3c2"/><stop offset="1" stop-color="#5cc898"/></linearGradient><linearGradient id="bnCard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f1fbf6"/></linearGradient><filter id="bnShadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#04261a" flood-opacity=".35"/></filter><radialGradient id="bnGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><ellipse cx="170" cy="60" rx="130" ry="60" fill="url(#bnGlow)"/><ellipse cx="158" cy="146" rx="118" ry="11" fill="#04261a" fill-opacity=".30"/><polygon points="70,134 92,145 92,99 70,88" fill="url(#bnLeft)"/><polygon points="92,145 114,134 114,88 92,99" fill="url(#bnRight)"/><polygon points="70,88 92,99 114,88 92,77" fill="#ffffff"/><polygon points="114,134 136,145 136,71 114,60" fill="url(#bnLeft)"/><polygon points="136,145 158,134 158,60 136,71" fill="url(#bnRight)"/><polygon points="114,60 136,71 158,60 136,49" fill="#ffffff"/><polygon points="158,134 180,145 180,87 158,76" fill="url(#bnLeft)"/><polygon points="180,145 202,134 202,76 180,87" fill="url(#bnRight)"/><polygon points="158,76 180,87 202,76 180,65" fill="#ffffff"/><polygon points="202,134 224,145 224,49 202,38" fill="url(#bnLeft)"/><polygon points="224,145 246,134 246,38 224,49" fill="url(#bnRight)"/><polygon points="202,38 224,49 246,38 224,27" fill="#ffffff"/><g filter="url(#bnShadow)"><rect x="16" y="18" width="112" height="66" rx="10" fill="url(#bnCard)"/></g><rect x="26" y="28" width="38" height="5" rx="2.5" fill="#1f9d63" fill-opacity=".55"/><rect x="26" y="38" width="20" height="3" rx="1.5" fill="#1f9d63" fill-opacity=".3"/><polyline points="26,70 46,58 62,64 80,44 100,50 116,36" fill="none" stroke="#1f9d63" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="116" cy="36" r="3.2" fill="#1f9d63"/><g filter="url(#bnShadow)"><circle cx="268" cy="34" r="19" fill="#ffffff"/></g><path d="M259 34 L266 41 L278 28" fill="none" stroke="#1f9d63" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><g filter="url(#bnShadow)"><rect x="250" y="62" width="54" height="30" rx="7" fill="url(#bnCard)"/></g><rect x="258" y="72" width="8" height="12" rx="2" fill="#5cc898"/><rect x="270" y="67" width="8" height="17" rx="2" fill="#1f9d63"/><rect x="282" y="76" width="8" height="8" rx="2" fill="#9fe3c2"/></svg>';
const LOGIN_ART='<svg class="bgart" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="lgbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3f7ec"/><stop offset="1" stop-color="#b9ecd3"/></linearGradient></defs><rect width="1600" height="900" fill="url(#lgbg)"/><g stroke="#1f9d63" stroke-opacity=".08" stroke-width="2"><path d="M0 150H1600M0 300H1600M0 450H1600M0 600H1600M0 750H1600M200 0V900M400 0V900M600 0V900M800 0V900M1000 0V900M1200 0V900M1400 0V900"/></g><circle cx="1330" cy="170" r="280" fill="#3fc583" fill-opacity=".14"/><circle cx="170" cy="760" r="230" fill="#1f9d63" fill-opacity=".12"/><g fill="#1f9d63"><rect x="1000" y="640" width="60" height="180" rx="8" fill-opacity=".12"/><rect x="1080" y="560" width="60" height="260" rx="8" fill-opacity=".16"/><rect x="1160" y="500" width="60" height="320" rx="8" fill-opacity=".2"/><rect x="1240" y="420" width="60" height="400" rx="8" fill-opacity=".24"/><rect x="1320" y="470" width="60" height="350" rx="8" fill-opacity=".18"/></g><polyline points="60,720 260,640 420,668 600,540 780,580 960,430 1140,470 1320,330 1540,300" fill="none" stroke="#1f9d63" stroke-opacity=".3" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1320" cy="330" r="12" fill="#1f9d63" fill-opacity=".35"/></svg>';

/* ---------- init ---------- */
startApp();
