const $=id=>document.getElementById(id);
let quiz=[],answers={},index=0,finished=false;
$('totalCount').textContent=QUESTION_BANK.length;
function shuffleArray(a){return [...a].sort(()=>Math.random()-.5)}
function begin(){
 let n=$('count').value; quiz=n==='all'?[...QUESTION_BANK]:QUESTION_BANK.slice(0,Number(n));
 if($('shuffle').checked)quiz=shuffleArray(quiz);
 answers={};index=0;finished=false;
 $('intro').classList.add('hidden');$('result').classList.add('hidden');$('quiz').classList.remove('hidden');
 render();
}
function render(){
 const item=quiz[index],chosen=answers[item.id];
 $('progressText').textContent=`السؤال ${index+1} من ${quiz.length}`;
 $('topicText').textContent=item.topic;
 $('answered').textContent=Object.keys(answers).length;
 $('progressBar').style.width=((index+1)/quiz.length*100)+'%';
 $('questionArea').innerHTML='';
 const card=document.createElement('div');card.className='question-card';
 const head=document.createElement('div');head.className='qhead';head.innerHTML=`<span>اختر إجابة واحدة</span><span>${index+1} / ${quiz.length}</span>`;
 const q=document.createElement('div');q.className='qtext';q.textContent=item.q;
 card.append(head,q);
 item.opts.forEach((opt,i)=>{
  const label=document.createElement('label');label.className='option'+(chosen===i?' selected':'');
  const radio=document.createElement('input');radio.type='radio';radio.name='answer';radio.checked=chosen===i;
  radio.addEventListener('change',()=>{answers[item.id]=i;render();});
  const span=document.createElement('span');span.textContent=String.fromCharCode(1571+i)+'. '+opt;
  label.append(radio,span);card.append(label);
 });
 $('questionArea').append(card);
 $('prevBtn').disabled=index===0;$('nextBtn').textContent=index===quiz.length-1?'العودة للمراجعة':'التالي';
}
function finish(){
 const unanswered=quiz.filter(x=>answers[x.id]===undefined).length;
 if(unanswered && !confirm(`لديك ${unanswered} سؤال دون إجابة. هل تريد إنهاء الامتحان؟`))return;
 finished=true;$('quiz').classList.add('hidden');$('result').classList.remove('hidden');
 const correct=quiz.filter(x=>answers[x.id]===x.a).length;
 const mark=Math.round(correct/quiz.length*100);
 $('mark').textContent=`${mark} / 100`;$('percent').textContent=`(${Math.round(correct/quiz.length*100)}%)`;
 $('message').textContent=mark>=90?'ممتاز! إتقان قوي لموضوعات الملخص.':mark>=75?'جيد جدًا، راجع الأسئلة التي أخطأت فيها.':mark>=60?'نتيجة جيدة، تحتاج إلى مراجعة بعض الموضوعات.':'أعد مراجعة الملخص ثم حاول مرة أخرى.';
 $('reviewArea').innerHTML='';
 quiz.forEach((x,i)=>{
  const ok=answers[x.id]===x.a;const div=document.createElement('div');div.className='review-item';
  const title=document.createElement('b');title.textContent=`${i+1}. ${x.q}`;
  const status=document.createElement('p');status.className=ok?'correct':'wrong';status.textContent=ok?'إجابة صحيحة':'إجابة غير صحيحة أو غير مجابة';
  const chosen=document.createElement('p');chosen.textContent='إجابتك: '+(answers[x.id]===undefined?'لم تجب':x.opts[answers[x.id]]);
  const right=document.createElement('p');right.className='explain';right.textContent='الإجابة الصحيحة: '+x.opts[x.a];
  div.append(title,status,chosen,right);$('reviewArea').append(div);
 });
}
$('startBtn').addEventListener('click',begin);
$('prevBtn').addEventListener('click',()=>{if(index>0){index--;render();}});
$('nextBtn').addEventListener('click',()=>{if(index<quiz.length-1){index++;render();}});
$('finishBtn').addEventListener('click',finish);
$('reviewBtn').addEventListener('click',()=>$('reviewArea').classList.toggle('hidden'));
$('retryBtn').addEventListener('click',()=>{$('result').classList.add('hidden');$('intro').classList.remove('hidden');});
