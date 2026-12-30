{
const $=i=>document.getElementById(i),D='일월화수목금토';
const S=[['주일예배','1부 오전 11시<br>2부 오후 2시',[0],'매주 일요일'],['새벽예배','오전 6시',[2,3,4,5,6],'화요일부터 토요일까지'],['저녁기도회','오후 8시',[2,4],'화요일, 목요일'],['수요예배','오후 7시 30분',[3],'매주 수요일'],['금요예배','오후 7시 30분',[5],'매주 금요일'],['성령 기름부음 및 치유 성회','오후 2시',[4],'매월 둘째 주 목요일']];
if($('rows'))$('rows').innerHTML=S.map(([n,t,d,w])=>`<li><div><h3>${n}</h3></div><span class="big">${t}</span><div class="days" aria-hidden="true">${[...D].map((c,i)=>`<i class="${d.includes(i)?'on':''}">${c}</i>`).join('')}</div><span class="when">${w}</span></li>`).join('');
const T=[[[0],660,'주일 1부 예배','오전 11시'],[[0],840,'주일 2부 예배','오후 2시'],[[2,3,4,5,6],360,'새벽예배','오전 6시'],[[2,4],1200,'저녁기도회','오후 8시'],[[3],1170,'수요예배','오후 7시 30분'],[[5],1170,'금요예배','오후 7시 30분'],[[4],840,'성령 기름부음 및 치유 성회','오후 2시',1]];
/* 한 번만 드리는 예배: 날짜, 시작 시각(분), 이름, 시간 */const ONCE=[['2026-12-31',1380,'송구영신예배','밤 11시']];const next=()=>{const k=new Date(Date.now()+324e5),m=k.getUTCHours()*60+k.getUTCMinutes();
for(let a=0;a<8;a++){const x=new Date(k.getTime()+a*864e5),w=x.getUTCDay(),d=x.getUTCDate();
const h=T.concat(ONCE.filter(o=>o[0]==x.toISOString().slice(0,10)).map(o=>[[w],...o.slice(1)])).filter(t=>t[0].includes(w)&&(a||t[1]>m)&&(!t[4]||(d>7&&d<15))).sort((p,q)=>p[1]-q[1])[0];
if(h){$('next').innerHTML=`<div><small>다음 예배</small><b>${h[2]}</b></div><span class="big">${a?a==1?'내일':`${x.getUTCMonth()+1}월 ${d}일 (${D[w]})`:'오늘'} ${h[3]}</span>`;return}}};
if($('next')){next();setInterval(next,60000)}
const v=document.querySelector('.hero video');
if(v&&matchMedia('(prefers-reduced-motion:reduce)').matches){v.autoplay=false;v.pause()}
// 첫 화면 공지: until 날짜가 지나면 저절로 사라집니다. 예: {until:'2027-01-01',title:'송구영신예배',text:'12월 31일(목) 밤 11시'}
const NOTICE=[{until:'2026-12-31',title:'송구영신예배',text:'12월 31일(목) 저녁 6시 30분 저녁식사 · 밤 11시 예배'}];
if($('notice')){const t=new Date(Date.now()+324e5).toISOString().slice(0,10),n=NOTICE.find(x=>t<=x.until);if(n){$('notice').querySelector('b').textContent=n.title;$('notice').querySelector('span').textContent=n.text;$('notice').hidden=false}}
const H='내 안에 계신 예수 그리스도의 권세와 이름으로 명령한다.';
if($('cmd'))$('cmd').innerHTML=['내 앞길을 막는 모든 장애의 악한 영은 파쇄되고 돌파될지어다.|나를 영적으로 육적으로 누르고 방해하는 모든 악한 영들은 돌파될지어다.','나의 사역과 삶에 은혜의 성문들은 열리고 돌파될지어다.|나와 가족들 앞에 놓인 모든 문제의 홍해 바다는 돌파될지어다.','내 안에 하나님과 나 사이를 방해하는 견고한 진은 파쇄될지어다.|내게 말씀대로 이루어지는 믿음과 생명의 씨는 돌파될지어다.','내 심령 안에 사랑과 긍휼을 막는 문은 열리고 돌파될지어다.|내 안에 하나님이 심지 않은 모든 것은 파쇄되고 돌파될지어다.','9가지 성령의 은사와 팔복의 심령은 회복되고 돌파될지어다.|하늘에 보화와 은밀한 곳에 숨은 재물과 재정의 통로는 돌파될지어다.','영을 분별하는 영 분별의 은사는 돌파되고 이를 막는 돌은 옮겨질지어다.|내 배에 생수의 강이 흐르고 영적 단비는 돌파될지어다.','내 가족들에게 역사하려는 질병의 악한 영들은 떠나가고 돌파될지어다.|조상의 혈통을 타고 들어온 우상숭배의 영은 나에게서 떠나갈지어다.|내 삶을 무너뜨리는 악한 영의 올무와 함정들은 파쇄되고 돌파될지어다.|성령으로 내 안에서 살아 계시어 도우시고 동행하시는 예수 그리스도의 이름으로 선포하고 명령하였습니다. 아멘.'].map(p=>`<p><b>${H}</b><br>${p.split('|').join('<br>')}</p>`).join('');
const NAVER_ID='',LAT=36.268937,LNG=127.271312;
const gmap=()=>{$('map').innerHTML='<iframe title="큰기쁨교회 위치 지도" loading="lazy" src="https://www.google.com/maps?q=%EC%B6%A9%EB%82%A8%20%EA%B3%84%EB%A3%A1%EC%8B%9C%20%EB%91%90%EB%A7%88%EB%A9%B4%20%ED%8C%A5%EA%B1%B0%EB%A6%AC%EB%A1%9C%20162-7&hl=ko&z=16&output=embed"></iframe>'};
if($('map')){if(NAVER_ID){window.navermap_authFailure=gmap;window.initMap=()=>{const p=new naver.maps.LatLng(LAT,LNG),m=new naver.maps.Map('map',{center:p,zoom:16,scrollWheel:false,zoomControl:true});new naver.maps.Marker({position:p,map:m,title:'큰기쁨교회'})};
const e=document.createElement('script');e.src='https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId='+NAVER_ID+'&callback=initMap';e.onerror=gmap;document.head.append(e)}else gmap()}
if($('copy'))$('copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText($('addr').textContent);b.textContent='복사했습니다'}catch{b.textContent='주소를 길게 눌러 복사해 주세요'}setTimeout(()=>b.textContent='주소복사',2500)};
// 갤러리: 사진을 누르면 크게 보기
const G=[...document.querySelectorAll('.shots a')];
G.forEach(a=>a.querySelectorAll('b,small').forEach(t=>t.textContent=t.textContent.normalize('NFC')));
if(G.length){const d=$('show'),img=d.querySelector('img'),cap=d.querySelector('p');let k=0;
const go=i=>{k=(i+G.length)%G.length;const t=[...G[k].querySelectorAll('b,small')].map(x=>x.textContent).join(', ');img.src=G[k].href;img.alt=t;cap.textContent=t};
G.forEach((a,i)=>a.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();go(i);d.showModal()});
$('prev').onclick=()=>go(k-1);$('nextp').onclick=()=>go(k+1);$('close').onclick=()=>d.close();$('prev').hidden=$('nextp').hidden=G.length<2;
d.onkeydown=e=>{if(e.key=='ArrowLeft')go(k-1);if(e.key=='ArrowRight')go(k+1)};
let x0=0;img.ontouchstart=e=>x0=e.touches[0].clientX;img.ontouchend=e=>{const m=e.changedTouches[0].clientX-x0;if(Math.abs(m)>50)go(m>0?k-1:k+1)}}
}
