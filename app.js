const vehicles=[
  {make:'Toyota Corolla',year:2021,plate:'AT 4021 KI',mileage:68420,next:'12.11.2026',status:'ПЛАНОВЕ ТО',tone:'soon'},
  {make:'Renault Master',year:2020,plate:'AT 1187 CE',mileage:92110,next:'18.11.2026',status:'У НОРМІ',tone:'ok'},
  {make:'Skoda Octavia',year:2022,plate:'AT 7305 BK',mileage:45680,next:'22.11.2026',status:'У НОРМІ',tone:'ok'},
  {make:'Ford Transit',year:2019,plate:'AT 5520 AX',mileage:110340,next:'25.11.2026',status:'КОНТРОЛЬ',tone:'soon'}
];
const services=[
  {date:'02.11.2026',title:'Заміна моторної оливи та фільтра',detail:'Toyota Corolla · 70 000 км',car:'AT 4021 KI',priority:'НАЙБЛИЖЧЕ',urgent:true},
  {date:'08.11.2026',title:'Перевірка гальмівної системи',detail:'Renault Master · плановий огляд',car:'AT 1187 CE',priority:'БЕЗПЕКА'},
  {date:'12.11.2026',title:'Комплексне технічне обслуговування',detail:'Skoda Octavia · 50 000 км',car:'AT 7305 BK',priority:'ПЛАНОВЕ'},
  {date:'14.11.2026',title:'Діагностика ходової частини',detail:'Ford Transit · контроль за пробігом',car:'AT 5520 AX',priority:'КОНТРОЛЬ'}
];
const rows=document.querySelector('#vehicle-rows');
function renderVehicles(query=''){
  const matches=vehicles.filter(v=>`${v.make} ${v.plate}`.toLowerCase().includes(query.toLowerCase()));
  rows.innerHTML=matches.map(v=>`<tr><td class="vehicle-name">${v.make}<small>Рік випуску ${v.year}</small></td><td><span class="plate">${v.plate}</span></td><td>${v.mileage.toLocaleString('uk-UA')} км</td><td>${v.next}</td><td><span class="state ${v.tone}">● ${v.status}</span></td></tr>`).join('')||'<tr><td colspan="5">За запитом нічого не знайдено.</td></tr>';
}
document.querySelector('#vehicle-count').textContent=String(vehicles.length).padStart(2,'0');
document.querySelector('#search').addEventListener('input',event=>renderVehicles(event.target.value));
document.querySelector('#service-list').innerHTML=services.map(s=>`<article class="service-row"><span class="service-date">${s.date}</span><span class="service-task">${s.title}<small>${s.detail}</small></span><span class="service-car">${s.car}</span><span class="priority ${s.urgent?'urgent':''}">${s.priority}</span></article>`).join('');
document.querySelector('#show-all').addEventListener('click',()=>document.querySelector('#service-list').scrollIntoView({behavior:'smooth',block:'center'}));
renderVehicles();
