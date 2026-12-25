(function(){
  function add(){
    if(document.querySelector('.share-page-btn'))return;
    var b=document.createElement('button');
    b.type='button';b.className='share-page-btn';b.textContent='Share';b.setAttribute('aria-label','Share this page');
    b.onclick=function(){
      var data={title:document.title,url:location.href};
      if(navigator.share){navigator.share(data).catch(function(){});}
      else if(navigator.clipboard){navigator.clipboard.writeText(location.href);b.textContent='Link copied';setTimeout(function(){b.textContent='Share'},1600);}
    };
    document.body.appendChild(b);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();
