// Loads the shared nav partial and wires up interactive behavior
(function(){
  const placeholder = document.getElementById('site-nav-placeholder');
  if(!placeholder){ return; }

  // IMPORTANT: This uses fetch, which requires serving files via HTTP.
  // In VS Code, use the "Live Server" extension (right-click index.html -> Open with Live Server).
  fetch('partials/nav.html')
    .then(r => r.text())
    .then(html => {
      placeholder.innerHTML = html;
      setupNav();
    })
    .catch(err => {
      console.error('Failed to load nav partial:', err);
    });

  function setupNav(){
    const nav = document.querySelector('.site-nav');
    const toggle = document.querySelector('.nav-toggle');
    const list = document.querySelector('.nav-links');

    // 1) Scroll-based style change
    const applyScrolled = () => {
      if(window.scrollY > 10){
        nav.classList.add('scrolled');
      }else{
        nav.classList.remove('scrolled');
      }
    };
    applyScrolled();
    window.addEventListener('scroll', applyScrolled, { passive: true });

    // 2) Mobile menu toggle
    toggle?.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
      document.body.classList.toggle('no-scroll', !expanded);
    });

    // Close menu when a link is clicked (mobile UX)
    list?.addEventListener('click', (e) => {
      if(e.target.matches('a')){
        toggle?.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        document.body.classList.remove('no-scroll');
      }
    });

    // 3) Active link highlighting across pages
    highlightActiveLink(list);
  }

  function highlightActiveLink(list){
    const path = window.location.pathname.split('/').pop() || 'index.html';
    list?.querySelectorAll('a').forEach(a => {
      const href = a.getAttribute('href') || '';
      const target = (href.split('#')[0] || href).trim();
      if(target === path){
        a.setAttribute('aria-current', 'page');
      }
    });
  }
})();