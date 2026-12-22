(function(){
var b=document.querySelector('.burg'),m=document.getElementById('mob');
function zam(){m.classList.remove('on');b.setAttribute('aria-expanded',false)}
if(b){b.addEventListener('click',function(){var o=m.classList.toggle('on');b.setAttribute('aria-expanded',o)});
m.addEventListener('click',function(e){if(e.target==m||e.target.closest('a'))zam()});
document.addEventListener('keydown',function(e){if(e.key=='Escape')zam()});
window.addEventListener('scroll',function(){if(m.classList.contains('on')&&window.scrollY>40)zam()},{passive:true})}
var c=document.getElementById('cookies');
function zg(v){try{localStorage.setItem('bk-zgoda',v)}catch(e){}c.hidden=true}
document.querySelectorAll('[data-zgoda]').forEach(function(x){x.addEventListener('click',function(){zg(x.dataset.zgoda)})});
document.querySelectorAll('[data-cookies]').forEach(function(x){x.addEventListener('click',function(){c.hidden=false})});
var f=document.getElementById('form');if(f)f.addEventListener('submit',function(e){e.preventDefault();if(f.www&&f.www.value)return;var ok=true;
f.querySelectorAll('[required]').forEach(function(i){var v=i.type=='checkbox'?i.checked:(i.value.trim()!=''&&(i.type!='email'||/.+@.+\..+/.test(i.value)));i.setAttribute('aria-invalid',!v);if(!v)ok=false});
if(!ok){f.querySelector('[aria-invalid="true"]').focus();return}document.getElementById('info').classList.add('on')});
})();
