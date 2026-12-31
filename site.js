document.documentElement.classList.add("js");
const menu = document.querySelector('.menu-toggle');
    const nav = document.getElementById('navlinks');
    const links = [...nav.querySelectorAll('a')];
    function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
    menu.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen))});
    links.forEach(link=>link.addEventListener('click',closeMenu));
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
    function markCurrent(){let current='home';for(const link of links){const section=document.querySelector(link.hash);if(section&&section.getBoundingClientRect().top<=120)current=section.id}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-4)current='awards';for(const link of links){if(link.hash==='#'+current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}}
    if(document.body.dataset.page==='home'){window.addEventListener('scroll',markCurrent,{passive:true});window.addEventListener('resize',markCurrent);markCurrent();}
    document.getElementById('year').textContent=String(new Date().getFullYear());
    // Optional images: the figures stay hidden when no matching file has been uploaded.
    document.querySelectorAll('.optional-photo img[data-src]').forEach(img=>{
      const figure=img.closest('figure');
      img.addEventListener('load',()=>{
        figure.hidden=false;
        if(figure.parentElement.classList.contains('project'))figure.parentElement.classList.add('has-photo');
      });
      img.addEventListener('error',()=>{figure.hidden=true;});
      img.src=img.dataset.src;
    });
    // Only show the PDF link if the actual file is available on the HTTP website.
    if(document.getElementById('resume-ready')&&(location.protocol==='https:'||location.protocol==='http:'))fetch('resume.pdf',{method:'HEAD'}).then(response=>{if(response.ok&&(response.headers.get('content-type')||'').includes('application/pdf')){document.getElementById('resume-ready').hidden=false;document.getElementById('resume-missing').hidden=true}}).catch(()=>{});
