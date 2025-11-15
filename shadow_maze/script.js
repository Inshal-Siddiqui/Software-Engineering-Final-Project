// small interactive touches: smooth scroll and simple header shadow on scroll
document.addEventListener('DOMContentLoaded', function(){
  // smooth scroll for header links
  document.querySelectorAll('.nav a').forEach(a=>{
    a.addEventListener('click', e=>{
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // header shadow on scroll
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 10) header.style.boxShadow = "0 6px 22px rgba(0,0,0,0.6)";
    else header.style.boxShadow = "none";
  });
});
