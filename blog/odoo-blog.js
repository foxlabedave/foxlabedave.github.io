/* Blog Fox Games pour la page Odoo /blog : lit posts.json sur GitHub Pages */
(function(){
var SRC='https://foxlabedave.github.io/blog/posts.json';
var el=document.getElementById('fg-blog');if(!el)return;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function date(d){return new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}
var posts=[];
function meta(p){return '<span class="fg-blog-meta">'+date(p.date)+(p.sponsored?' · <b>Sponsorisé</b>':'')+'</span>'}
function show(){
  var slug=decodeURIComponent(location.hash.slice(1)),p=posts.filter(function(x){return x.slug===slug})[0];
  if(p){
    el.innerHTML='<p class="fg-blog-back"><a href="#">Tous les articles</a></p><article class="fg-blog-post">'+meta(p)+'<h1>'+esc(p.title)+'</h1>'+(p.cover?'<img class="fg-blog-cover" src="'+esc(p.cover)+'" alt="">':'')+'<div class="fg-blog-body">'+p.body+'</div>'+(p.sponsored?'<div class="fg-note" style="margin-top:40px"><p>Cet article est sponsorisé : il a été rédigé dans le cadre d\'un partenariat avec la marque citée.</p></div>':'')+'</article>';
    window.scrollTo(0,0);document.title=p.title+' | Fox Games';return;
  }
  if(!posts.length){el.innerHTML='<p class="fg-blog-empty">Aucun article pour le moment.</p>';return}
  el.innerHTML='<div class="fg-blog-list">'+posts.map(function(p){
    return '<a class="fg-blog-card" href="#'+encodeURIComponent(p.slug)+'">'+((p.main||p.cover)?'<img src="'+esc(p.main||p.cover)+'" alt="" loading="lazy">':'<div class="fg-blog-ph"></div>')+'<h2>'+esc(p.title)+'</h2><p>'+esc(p.excerpt)+'</p>'+meta(p)+'</a>';
  }).join('')+'</div>';
}
fetch(SRC+'?'+Date.now()).then(function(r){return r.json()}).then(function(all){
  posts=all.filter(function(p){return p.published}).sort(function(a,b){return b.date.localeCompare(a.date)});show();
}).catch(function(){el.innerHTML='<p class="fg-blog-empty">Impossible de charger les articles.</p>'});
window.addEventListener('hashchange',show);
})();
