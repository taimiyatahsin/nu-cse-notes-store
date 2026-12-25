(function(){
  var base = document.querySelector('link[rel="canonical"]');
  var root = '/nu-cse-notes-store/';
  var items = [
    ['Home', root],
    ['Semester 1', root + 'subjects/semester-1/'],
    ['PDFs', root + 'tools/pdf-library/'],
    ['Suggestion', root + 'tools/exam-suggestion/'],
    ['CGPA', root + 'tools/cgpa-calculator/']
  ];
  function add(){
    if (document.querySelector('.main-pages-bar')) return;
    var nav = document.createElement('nav');
    nav.className = 'main-pages-bar';
    nav.setAttribute('aria-label', 'Main pages');
    items.forEach(function(it){
      var a = document.createElement('a');
      a.href = it[1]; a.textContent = it[0];
      if (location.pathname === it[1]) a.className = 'active';
      nav.appendChild(a);
    });
    document.body.appendChild(nav);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
