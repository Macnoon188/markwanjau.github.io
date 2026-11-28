/* Jaspa OS Vol II — shared chapter list.
   To publish a new chapter: add one line to CH below. The Jump menu and
   the "Turn Page →" button on every Vol II page update automatically. */
(function(){
var CH=[
  ["001","Why Jaspa Changed","I"],
  ["002","Lessons from Version 1","I"],
  ["003","The Capability Layer","I"],
  ["004","Evolution of the Architecture","I"],
  ["005","Kernel Responsibilities","II"],
  ["006","Kernel Boot Sequence","II"],
  ["007","Configuration System","II"],
  ["008","Capability Manager","II"],
  ["009","Execution Engine v2","II"],
  ["010","The Self-Healing Kernel","II"],
  ["011","Provider Abstraction Layer","III"],
  ["012","Provider Router","III"],
  ["013","Provider SDK","III"],
  ["014","Provider Registry","III"],
  ["015","Provider Policies","III"],
  ["016","Provider Health","III"]
];
var PARTS={"I":"From Cognitive Platform to Cognitive OS","II":"Kernel Architecture","III":"Provider Architecture"};
var file=(location.pathname.split('/').pop()||'').toLowerCase();
var cur=(file.match(/v2_engineering_log_(\d+)\.html/)||[])[1]||(file==='v2_journal_frontmatter.html'?'fm':'');
var menu=document.getElementById('jumpMenu');
if(menu){
  var h='<div class="jump-part">Volume II \u2014 Front Matter</div><a href="v2_journal_frontmatter.html"'+(cur==='fm'?' class="current"':'')+'>Cover &amp; Table of Contents</a>',last='';
  CH.forEach(function(c){
    if(c[2]!==last){h+='<div class="jump-part">Part '+c[2]+' \u2014 '+(PARTS[c[2]]||'')+'</div>';last=c[2];}
    h+='<a href="v2_engineering_log_'+c[0]+'.html"'+(cur===c[0]?' class="current"':'')+'>#'+c[0]+' '+c[1]+'</a>';
  });
  h+='<a href="notebook_volumes.html" class="toc-link">\ud83d\udcda All Volumes</a><a href="jaspa_os_journal_frontmatter.html" class="toc-link">\ud83d\udcd3 Volume I \u2014 Table of Contents</a>';
  menu.innerHTML=h;
}
var idx=-1;CH.forEach(function(c,i){if(c[0]===cur)idx=i;});
var btns=document.querySelectorAll('.turn-wrap .turn-btn');
if(btns.length>1){
  var nb=btns[btns.length-1];
  if(idx>-1&&idx<CH.length-1){nb.classList.remove('disabled');nb.removeAttribute('aria-disabled');nb.setAttribute('href','v2_engineering_log_'+CH[idx+1][0]+'.html');}
  if(idx>0){btns[0].setAttribute('href','v2_engineering_log_'+CH[idx-1][0]+'.html');}
}
})();
