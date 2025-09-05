(function(){
  const nav = document.getElementById('siteNav');
  const links = Array.from(document.querySelectorAll('.nav-link'));
  const mobileLinks = Array.from(document.querySelectorAll('#mobileMenu a'));
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  const SCROLL_THRESHOLD = 50;

  function onScroll(){
    if(window.scrollY > SCROLL_THRESHOLD){
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  let ticking = false;
  window.addEventListener('scroll', ()=>{
    if(!ticking){
      window.requestAnimationFrame(()=>{ onScroll(); ticking = false; });
    }
    ticking = true;
  }, {passive:true});

  function setActive(targetText){
    links.forEach(a=> a.classList.toggle('active', a.textContent.trim() === targetText));
  }

  links.forEach(a=>{
    a.addEventListener('click', (e)=>{
      setActive(e.currentTarget.textContent.trim());
    });
  });

  hamburger.addEventListener('click', ()=>{
    const open = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!open));
    mobileMenu.style.display = open ? 'none' : 'block';
    mobileMenu.setAttribute('aria-hidden', String(open));
  });

  mobileLinks.forEach(a=>{
    a.addEventListener('click', (e)=>{
      mobileMenu.style.display = 'none';
      hamburger.setAttribute('aria-expanded','false');
      mobileMenu.setAttribute('aria-hidden','true');
      setActive(e.currentTarget.textContent.trim());
    });
  });

  onScroll();
})();
