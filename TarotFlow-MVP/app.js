const TOPICS=[['daily','今日指引','☀'],['love','感情关系','♡'],['career','事业选择','◇'],['state','当前状态','☾'],['decision','两难选择','⇄'],['free','自由探索','✦']];
const MAJORS=[
['愚者','The Fool','✧','新的开始、自由、尝试','允许自己从未知中学习','如果不担心结果，你最想尝试什么？'],
['魔术师','The Magician','∞','行动、资源、创造','你已经拥有推动事情的工具','现在可以主动使用哪一种资源？'],
['女祭司','The High Priestess','☽','直觉、沉静、未知','答案需要从安静观察中浮现','你忽略了内心哪一个微弱的声音？'],
['皇后','The Empress','♁','滋养、丰盛、成长','给重要的事更多时间与照料','什么值得你持续投入和培育？'],
['皇帝','The Emperor','♜','结构、边界、责任','清晰的规则会带来稳定','你需要建立什么边界？'],
['教皇','The Hierophant','⚿','传统、学习、指引','成熟经验可以成为参照','谁的经验值得你认真听取？'],
['恋人','The Lovers','♡','关系、价值、选择','真正的选择需要价值一致','这个选择符合你最重视的东西吗？'],
['战车','The Chariot','✦','方向、意志、推进','聚焦方向比用力更重要','你愿意停止分心并选择哪条路？'],
['力量','Strength','♌','勇气、耐心、温柔','稳定比强硬更有力量','你可以怎样温和而坚定？'],
['隐者','The Hermit','⌁','独处、寻找、智慧','暂时退后有助于看清全局','你需要为自己保留怎样的空间？'],
['命运之轮','Wheel of Fortune','⊕','周期、转折、变化','局势正在进入新的周期','变化中有什么机会正在出现？'],
['正义','Justice','⚖','平衡、因果、诚实','事实和责任需要被同时看见','怎样的决定对各方更诚实？'],
['倒吊人','The Hanged Man','♆','暂停、换位、放下','换一个角度比继续用力有效','如果暂时不行动，你会看到什么？'],
['死神','Death','☠','结束、转化、新生','需要结束旧阶段才能腾出空间','什么已经完成了它的使命？'],
['节制','Temperance','⚗','协调、整合、适度','把不同部分调到可持续的节奏','哪里需要减少极端、恢复平衡？'],
['恶魔','The Devil','♑','执着、欲望、束缚','看见依赖，选择才会重新出现','你以为无法摆脱的是什么？'],
['高塔','The Tower','ϟ','冲击、真相、重建','不稳定的结构正在显露问题','什么真相虽然不舒服却必须面对？'],
['星星','The Star','☆','希望、疗愈、方向','保持开放，恢复对未来的信任','什么愿景仍值得你相信？'],
['月亮','The Moon','☾','模糊、情绪、潜意识','不要在信息不足时急于定论','哪些担忧来自想象而非事实？'],
['太阳','The Sun','☀','清晰、活力、确认','局势具有积极而清楚的推动力','你可以怎样更坦率地表达自己？'],
['审判','Judgement','♬','觉醒、回应、复盘','过去经验正在召唤新的决定','你准备回应怎样的内在召唤？'],
['世界','The World','◎','完成、整合、展开','一个阶段正在形成完整结果','你想如何庆祝并进入下一阶段？']
];
const SUITS=[['权杖','Wands','♨','行动与创造'],['圣杯','Cups','♧','情感与关系'],['宝剑','Swords','♢','思考与决断'],['星币','Pentacles','⊙','现实与资源']];
const RANKS=[['王牌','Ace','起点'],['二','Two','平衡'],['三','Three','发展'],['四','Four','稳定'],['五','Five','冲突'],['六','Six','调整'],['七','Seven','考验'],['八','Eight','推进'],['九','Nine','积累'],['十','Ten','完成'],['侍从','Page','学习'],['骑士','Knight','行动'],['皇后','Queen','成熟'],['国王','King','掌控']];
const deck=[...MAJORS.map((x,i)=>({id:`major-${i}`,number:i,name:x[0],en:x[1],symbol:x[2],keywords:x[3],meaning:x[4],reflection:x[5]}))];
SUITS.forEach(([suit,en,symbol,domain])=>RANKS.forEach(([rank,rankEn,phase],i)=>deck.push({id:`${en}-${i}`,number:i+1,name:`${suit}${rank}`,en:`${rankEn} of ${en}`,symbol,keywords:`${domain}、${phase}`,meaning:`在${domain}的主题中，${phase}是此刻需要关注的核心。`,reflection:`关于${domain}，你正处于怎样的${phase}阶段？`})));
const REVERSED=['能量受阻，需要放慢速度重新理解。','当前信息尚不完整，不宜急于下结论。','这个主题可能更多发生在内心，需要诚实觉察。'];
const positions={single:['核心指引'],three:['现状','阻碍','建议']};
const state={topic:null,question:'',spread:'single',deck:[],drawn:[],phase:'idle'};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
function show(id){$$('.view').forEach(v=>v.classList.toggle('active',v.id===id));scrollTo({top:0,behavior:'smooth'})}
function shuffle(array){const a=[...array];for(let i=a.length-1;i>0;i--){const r=new Uint32Array(1);crypto.getRandomValues(r);const j=r[0]%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function toast(text){const t=$('#toast');t.textContent=text;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
function init(){
  $('#topics').innerHTML=TOPICS.map(([id,name,icon])=>`<button class="topic" data-topic="${id}">${icon}　${name}</button>`).join('');
  $$('.topic').forEach(b=>b.onclick=()=>{$$('.topic').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');state.topic=b.dataset.topic;$('#beginButton').disabled=false});
  $('#beginButton').onclick=()=>show('questionView');
  $$('.spread-card').forEach(b=>b.onclick=()=>{$$('.spread-card').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');state.spread=b.dataset.spread});
  $('#questionInput').oninput=handleQuestion;
  $('#acceptRewrite').onclick=()=>{$('#questionInput').value=$('#rewriteText').textContent;handleQuestion()};
  $('#confirmQuestion').onclick=()=>{state.question=$('#questionInput').value.trim();show('spreadView')};
  $('#enterRitual').onclick=enterRitual;$('#shuffleButton').onclick=startShuffle;
  $('#restartReading').onclick=reset;$('#saveReading').onclick=saveReading;
  $$('[data-back]').forEach(b=>b.onclick=()=>show(b.dataset.back));
  $$('[data-action="home"]').forEach(b=>b.onclick=reset);$$('[data-action="journal"]').forEach(b=>b.onclick=renderJournal);
  updateJournalCount();
}
function handleQuestion(){const value=$('#questionInput').value.trim();$('#charCount').textContent=value.length;$('#confirmQuestion').disabled=value.length<6;const closed=/^(他|她|我|这件事).*(会不会|能不能|是不是|有没有)|一定|百分之百/.test(value);$('#rewriteBox').classList.toggle('hidden',!closed||value.length<6);if(closed){const topic=TOPICS.find(x=>x[0]===state.topic)?.[1]||'这件事';$('#rewriteText').textContent=`我该如何理解${topic}目前的状态，以及接下来应该关注什么？`}}
function enterRitual(){state.phase='ready';state.drawn=[];state.deck=shuffle(deck).map(card=>({...card,reversed:crypto.getRandomValues(new Uint32Array(1))[0]%2===0}));$('#shuffleDeck').classList.remove('hidden');$('#cardFan').classList.add('hidden');$('#shuffleButton').classList.remove('hidden');$('#spreadSlots').classList.add('hidden');$('#ritualTitle').textContent='静心片刻';$('#ritualInstruction').textContent='记住你的问题，然后开始洗牌。';show('ritualView')}
function startShuffle(){state.phase='shuffling';$('#shuffleButton').classList.add('hidden');$('#shuffleDeck').classList.add('shuffling');$('#ritualTitle').textContent='正在洗牌';$('#ritualInstruction').textContent='缓慢呼吸，把注意力放回你的问题。';setTimeout(showFan,2200)}
function showFan(){state.phase='selecting';$('#shuffleDeck').classList.add('hidden');const fan=$('#cardFan');fan.classList.remove('hidden');const visible=window.innerWidth<650?16:24;fan.innerHTML=Array.from({length:visible},(_,i)=>{const mid=(visible-1)/2,angle=(i-mid)*3.2,y=Math.abs(i-mid)*1.3;return `<button class="fan-card" data-index="${i}" style="transform:rotate(${angle}deg) translateY(${y}px);z-index:${i}"></button>`}).join('');$$('.fan-card').forEach(c=>c.onclick=()=>drawCard(c));const slots=$('#spreadSlots');slots.innerHTML=positions[state.spread].map(p=>`<div class="slot">${p}</div>`).join('');slots.classList.remove('hidden');$('#ritualTitle').textContent=state.spread==='single'?'凭直觉选择一张牌':'依次选择三张牌';$('#ritualInstruction').textContent=`还需要选择 ${positions[state.spread].length} 张`}
function drawCard(el){if(state.phase!=='selecting'||el.classList.contains('chosen'))return;el.classList.add('chosen');const card=state.deck[Number(el.dataset.index)];const position=positions[state.spread][state.drawn.length];state.drawn.push({...card,position});const slot=$$('#spreadSlots .slot')[state.drawn.length-1];slot.classList.add('filled');slot.textContent=`${position} · 已选择`;const remaining=positions[state.spread].length-state.drawn.length;$('#ritualInstruction').textContent=remaining?`还需要选择 ${remaining} 张`:'牌面已锁定，准备翻开';if(!remaining){state.phase='locked';setTimeout(renderResult,900)}}
function renderResult(){const cards=state.drawn;$('#resultQuestion').textContent=state.question;$('#revealedCards').innerHTML=cards.map((c,i)=>`<div class="tarot-wrap"><div class="tarot-face ${c.reversed?'reversed':''}" style="animation-delay:${i*.22}s"><span class="card-number">${c.number}</span><span class="card-symbol">${c.symbol}</span><span class="card-ornament"></span><strong class="card-name">${c.name}</strong><small>${c.en}</small></div><div class="card-position">${c.position}</div><div class="orientation">${c.reversed?'逆位':'正位'}</div></div>`).join('');const lead=cards[cards.length-1];$('#readingTitle').textContent=cards.length===1?`${lead.name}带来的提醒`:'从现状走向下一步';$('#readingSummary').textContent=cards.length===1?(lead.reversed?REVERSED[lead.number%3]:lead.meaning):`这组三张牌把问题呈现为一个过程：先看清当前状态，再理解阻力，最后把注意力放回可以采取的行动。`;$('#readingGrid').innerHTML=cards.map(c=>`<div class="reading-item"><b>${c.position} · ${c.name}${c.reversed?'逆位':'正位'}</b><p>${c.reversed?REVERSED[c.number%3]:c.meaning}<br><br>关键词：${c.keywords}</p></div>`).join('');$('#reflectionQuestion').textContent=lead.reflection;state.phase='result';$('#saveReading').disabled=false;$('#saveReading').textContent='保存到塔罗日志';show('resultView')}
function saveReading(){const list=JSON.parse(localStorage.getItem('tarotflow-journal')||'[]');list.unshift({id:crypto.randomUUID(),date:new Date().toISOString(),topic:state.topic,question:state.question,spread:state.spread,cards:state.drawn});localStorage.setItem('tarotflow-journal',JSON.stringify(list.slice(0,50)));$('#saveReading').disabled=true;$('#saveReading').textContent='已保存';updateJournalCount();toast('已保存到塔罗日志')}
function updateJournalCount(){const list=JSON.parse(localStorage.getItem('tarotflow-journal')||'[]');$('#journalCount').textContent=list.length}
function renderJournal(){const list=JSON.parse(localStorage.getItem('tarotflow-journal')||'[]');$('#journalList').innerHTML=list.length?list.map(x=>`<article class="journal-entry"><time>${new Date(x.date).toLocaleDateString('zh-CN')}</time><div><h3>${escapeHtml(x.question)}</h3><p>${x.cards.map(c=>`${c.position}：${c.name}${c.reversed?'逆位':'正位'}`).join(' · ')}</p></div><button data-delete="${x.id}" aria-label="删除">×</button></article>`).join(''):'<div class="empty">还没有保存的阅读。<br>完成一次探索后，它会出现在这里。</div>';$$('[data-delete]').forEach(b=>b.onclick=()=>{const next=list.filter(x=>x.id!==b.dataset.delete);localStorage.setItem('tarotflow-journal',JSON.stringify(next));updateJournalCount();renderJournal()});show('journalView')}
function reset(){state.topic=null;state.question='';state.spread='single';state.drawn=[];state.phase='idle';$$('.topic').forEach(x=>x.classList.remove('selected'));$('#beginButton').disabled=true;$('#questionInput').value='';handleQuestion();$$('.spread-card').forEach((x,i)=>x.classList.toggle('selected',i===0));show('homeView')}
function escapeHtml(text){const d=document.createElement('div');d.textContent=text;return d.innerHTML}
init();
