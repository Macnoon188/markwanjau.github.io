/* Jaspa OS Vol I — shared Jump-to-Page menu.
   Chapter list mirrors jaspa_os_journal_frontmatter.html. To publish a new page,
   add one entry below and the Jump menu updates on every Vol I page. */
(function(){
var P=[["Part I — The Beginning",[["#001","Why Jaspa Exists","engineering_log_001.html"],["#002","The Problem with Traditional AI Assistants","engineering_log_002.html"],["#003","Defining the Vision","engineering_log_003.html"],["#004","Architecture Before Intelligence","engineering_log_004.html"],["#005","The First Blueprint","engineering_log_005.html"]]],["Part II — Building the Cognitive Platform",[["#006","The Cognitive Router","engineering_log_006.html"],["#007","The Provider Registry","engineering_log_007.html"],["#008","The Execution Engine","engineering_log_008.html"],["#009","Thinking in Parallel","engineering_log_009.html"],["#010","The Reflection Layer","engineering_log_010.html"],["#011","The Personality Layer","engineering_log_011.html"],["#012","The Mode Manager","engineering_log_012.html"]]],["Part III — Knowledge Providers",[["#013","The Knowledge Engine","engineering_log_013.html"],["#014","Knowledge Fusion","engineering_log_014.html"],["#015","The Memory Provider","engineering_log_015.html"],["#016","The Trust and Evidence Framework","engineering_log_016.html"]]],["Part IV — Platform Governance",[["#017","The Extensibility Framework","engineering_log_017.html"],["#018","The Provider SDK","engineering_log_018.html"],["#019","The Acceptance Test Framework","engineering_log_019.html"],["#020","Cognitive Observability","engineering_log_020.html"],["#021","Cognitive Telemetry","engineering_log_021.html"],["#022","Architectural Self-Diagnostics","engineering_log_022.html"],["#023","The Provider Lifecycle","engineering_log_023.html"],["#024","Version Compatibility","engineering_log_024.html"],["#025","Failure Isolation","engineering_log_025.html"],["#026","Capability Health","engineering_log_026.html"],["#027","Engineering the Engineers","engineering_log_027.html"],["#028","Testing the Architecture","engineering_log_028.html"],["#029","The Architecture We Chose Not to Build","engineering_log_029.html"],["#030","Looking Beyond Version 1.0","engineering_log_030.html"],["#031","More Than Software","engineering_log_031.html"]]],["Part VI — Looking Forward",[["#033","Learning Providers","engineering_log_033.html"],["#034","Provider Marketplace","engineering_log_034.html"],["#035","Multi-Agent Collaboration","engineering_log_035.html"],["#036","Roadmap to Jaspa OS v2","engineering_log_036.html"],["#037","Reflections on Engineering a Cognitive Platform","engineering_log_037.html"]]],["Appendices",[["A","Glossary","appendix_a.html"],["B","Architecture Decision Record (ADR) Index","appendix_b.html"],["C","Engineering Principles","appendix_c.html"],["D","Acceptance Test Catalogue","appendix_d.html"],["E","Provider Manifest Specification","appendix_e.html"],["F","Canonical Data Model (CDM) Specification","appendix_f.html"],["G","Engineering Timeline","appendix_g.html"],["H","Diagram Index","appendix_h.html"]]]];
var file=(location.pathname.split('/').pop()||'').toLowerCase();
function toggleJumpMenu(btn){
  var menu=document.getElementById('jumpMenu');
  if(!menu)return;
  menu.classList.toggle('open');btn.classList.toggle('open');
  document.addEventListener('click',function closeOnOutside(e){
    if(!btn.contains(e.target)&&!menu.contains(e.target)){
      menu.classList.remove('open');btn.classList.remove('open');
      document.removeEventListener('click',closeOnOutside);
    }
  });
}
window.toggleJumpMenu=toggleJumpMenu;
var menu=document.getElementById('jumpMenu');
if(menu){
  var h='<a href="jaspa_os_journal_frontmatter.html"'+(file==='jaspa_os_journal_frontmatter.html'?' class="current"':'')+'>Cover &amp; Table of Contents</a>';
  P.forEach(function(p){
    h+='<div class="jump-part">'+p[0]+'</div>';
    p[1].forEach(function(c){
      var label=(/^#/.test(c[0])?c[0]:'Appendix '+c[0])+' '+c[1];
      h+='<a href="'+c[2]+'"'+(file===c[2].toLowerCase()?' class="current"':'')+'>'+label.replace(/&/g,'&amp;')+'</a>';
    });
  });
  h+='<a href="notebook_volumes.html" class="toc-link">\ud83d\udcda All Volumes</a>';
  menu.innerHTML=h;
}
})();
