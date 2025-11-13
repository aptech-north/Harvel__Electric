 const sections = document.querySelectorAll('.info-section');

  window.addEventListener('scroll', () => {
    const trigger = window.innerHeight * 0.8;

    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();

      // Agar section visible area me hai → animation ON
      if (rect.top < trigger && rect.bottom > 0) {
        sec.classList.add('show');
      } 
      // Agar section bahar chala gaya → animation reset
      else {
        sec.classList.remove('show');
      }
    });
  });




