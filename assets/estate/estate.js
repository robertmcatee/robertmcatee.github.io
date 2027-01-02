/* The McAtee estate kit — injects the shared blocks from one source.
   A page opts in with placeholders:
     <div data-estate-ribbon></div>            the house ribbon, in place
     <div data-estate-ribbon data-font="georgia"></div>   ribbon in the Georgia stack (the readers)
     <div data-estate-footer></div>            the grouped footer map
     <div data-estate-footer data-feed-link="feed.xml"></div>   footer, colophon carrying a Feed stop
   A placeholder's inline style, if any, is carried onto the injected block
   (Super Flumina's menu band uses it for its negative margins). */
(function(){
  var RIBBON = '<div class="estate-ribbon{GEORGIA}"{STYLE}><a class="estate-ribbon-door" href="https://robertmcatee.net/">Robert M<span class="mc">C</span>Atee</a><span><a class="estate-ribbon-stop" href="https://robertmcatee.net/projects">Projects</a><a class="estate-ribbon-stop" href="https://robertmcatee.net/log">The Log</a></span></div>';
  var FOOTER = '<footer class="estate-footer"><div class="estate-footer-groups"><div class="estate-footer-group"><p class="estate-footer-title">THE RECORD</p><a href="https://robertmcatee.net/tobacco/" class="estate-footer-link">Tobacco Serif</a><a href="https://robertmcatee.net/biblia/" class="estate-footer-link">Biblia</a><a href="https://robertmcatee.net/bexarcollegeofarms/" class="estate-footer-link">The Roll of Arms</a><a href="https://robertmcatee.net/bexarcollegeofarms/records.html" class="estate-footer-link">Armorial Record Format</a><a href="https://robertmcatee.net/catechismus/" class="estate-footer-link">Catechismus</a><a href="https://robertmcatee.net/super-flumina/" class="estate-footer-link">Super Flumina</a><a href="https://www.tartanregister.gov.uk/tartanDetails?ref=12817" class="estate-footer-link">The M<span class="mc">C</span>Atee Tartan</a><a href="https://robertmcatee.net/style/" class="estate-footer-link">The House Style</a></div><div class="estate-footer-group"><p class="estate-footer-title">THE WORKSHOP</p><a href="https://robertmcatee.net/shellbeacon/" class="estate-footer-link">ShellBeacon · KJ5GBY</a><a href="https://robertmcatee.net/saigo/" class="estate-footer-link">Saigo</a><a href="https://github.com/robertmcatee/guile-web-server-example" class="estate-footer-link">The Guile Servers</a></div><div class="estate-footer-group"><p class="estate-footer-title">CIVIC TOOLS</p><a href="https://robertmcatee.net/funding/" class="estate-footer-link">Is the Government Funded?</a><a href="https://robertmcatee.net/pacemaker/" class="estate-footer-link">Pacemaker</a></div><div class="estate-footer-group"><p class="estate-footer-title">GAMES</p><a href="https://robertmcatee.net/cozycats/" class="estate-footer-link">Cozy Cats</a><a href="https://robertmcatee.net/pieces-of-eight/" class="estate-footer-link">Pieces of Eight</a><a href="https://robertmcatee.net/dailyoverworld/" class="estate-footer-link">Daily Overworld</a><a href="https://robertmcatee.net/the-tally/" class="estate-footer-link">The Tally</a> <a href="https://robertmcatee.net/loteria/" class="estate-footer-link">Lotería</a><a href="https://robertmcatee.net/tarot/" class="estate-footer-link">Tarot</a></div><div class="estate-footer-group"><p class="estate-footer-title">THEIR OWN</p><a href="https://robertmcatee.net/kajukenbo-family-tree/" class="estate-footer-link">Kajukenbo Family Tree</a><a href="https://gembeandwatson.com" class="estate-footer-link">Gembe &amp; Watson</a><a href="https://github.com/robertmcatee/vccc-2026-ti-pc-scheme" class="estate-footer-link">Nativity in the Christmas Block</a></div></div><p class="estate-colophon">Robert M<span class="mc">C</span>Atee · San Antonio, Texas · <a href="https://robertmcatee.net/" class="estate-colophon-link">robertmcatee.net</a></p></footer>';
  var FEED = ' \u00b7 <a href="__HREF__" class="estate-colophon-link">Feed</a>';
  function build(html){var t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstChild;}
  function run(){
    document.querySelectorAll('[data-estate-ribbon]').forEach(function(ph){
      var html = RIBBON;
      html = html.replace('{GEORGIA}', ph.getAttribute('data-font')==='georgia' ? ' estate-ribbon--georgia' : '');
      var st = ph.getAttribute('style');
      html = html.replace('{STYLE}', st ? ' style="'+st+'"' : '');
      ph.replaceWith(build(html));
    });
    document.querySelectorAll('[data-estate-footer]').forEach(function(ph){
      var html = FOOTER;
      var feed = ph.getAttribute('data-feed-link');
      if(feed){ html = html.replace('</p></footer>', FEED.replace('__HREF__', feed) + '</p></footer>'); }
      ph.replaceWith(build(html));
    });
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();
