

    
    // ==== IMAGE AUTO SLIDE ====
    const slides = document.querySelectorAll(".hero-slider img");
    let index = 0;
    setInterval(() => {
      slides[index].classList.remove("active");
      index = (index + 1) % slides.length;
      slides[index].classList.add("active");
    }, 4000);

    // ==== SCROLL ANIMATION ====
    const content = document.querySelector('.hero-content');
    const slider = document.querySelector('.hero-slider');

    function handleScroll() {
      const section = document.querySelector('.hero-section');
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        content.classList.add('active');
        slider.classList.add('active');
        window.removeEventListener('scroll', handleScroll); // sirf 1 baar chale
      }
    }

    window.addEventListener('scroll', handleScroll);
  


// === Hamburger Menu ===
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// === Dropdown Menu Toggle ===
document.querySelectorAll(".dropdown-parent > a").forEach(menu => {
  menu.addEventListener("click", (e) => {
    e.preventDefault(); // Stop default link
    const parent = menu.parentElement;

    // Close other dropdowns
    document.querySelectorAll(".dropdown-parent").forEach(item => {
      if (item !== parent) item.classList.remove("show");
    });

    parent.classList.toggle("show");
  });
});

// === Close dropdown when clicking outside ===
document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav-container")) {
    document.querySelectorAll(".dropdown-parent").forEach(item => {
      item.classList.remove("show");
    });
  }
});

// // === Auto-open dropdown for current page ===
// const currentPage = window.location.pathname.split("/").pop().toLowerCase();

// document.querySelectorAll(".dropdown-parent > .dropdown > li > a").forEach(link => {
//   const parentDropdown = link.closest(".dropdown-parent");
//   if (link.getAttribute("href").toLowerCase() === currentPage) {
//     parentDropdown.classList.add("show"); // Open parent dropdown
//     link.classList.add("active");         // Mark link active
//   }
// });



        // Harvel Electric product data
const portfolioData = [
  {
    id: 1,
    title: 'Smart Switches',
    description: 'Control your home with energy-efficient smart switches designed by Harvel Electric.',
    image: 'PICS/car4.jpg',
    tech: ['Smart Tech', 'Energy Saving', 'Wi-Fi'],
     link: 'switch.html'  
  },
  {
    id: 2,
    title: 'LED Lighting',
    description: 'Modern lighting solutions for homes and industries with durability and design.',
    image: 'PICS/light.jpg',
    tech: ['Eco Light', 'Durable', 'Long Life'],
    link: 'lights.html'  
  },
  {
    id: 3,
    title: 'Fans & Cooling',
    description:'Keep your home breezy with high-performance Harvel Electric Fans that combine powerful airflow with silent, energy-efficient operation.',
    image: 'PICS/pics/pics.html/fan1.jpeg',
    tech: ['High Speed', 'Silent Motor', 'Energy Efficient'],
    link: 'FAN.html'
  },
  {
    id: 4,
    title: 'Refrigerators',
    description: 'Experience smart cooling with Harvel Electric Refrigerators — designed for energy efficiency, modern style, and long-lasting freshness.',
    image: 'PICS/CAR.jpg',
    tech: ['Premium Quality', 'Affordable', 'Safe'],
    link: 'ref.html'
  }
];

// Carousel setup
let currentIndex = 0;
const carousel = document.getElementById('carousel');
const indicatorsContainer = document.getElementById('indicators');

function createCarouselItem(data, index) {
  const item = document.createElement('div');
  item.className = 'carousel-item';
  item.dataset.index = index;

  const techBadges = data.tech.map(t => `<span class="tech-badge">${t}</span>`).join('');

  item.innerHTML = `
    <div class="card">
      <div class="card-number">0${data.id}</div>
      <div class="card-image">
        <img src="${data.image}" alt="${data.title}">
      </div>
      <h3 class="card-title">${data.title}</h3>
      <p class="card-description">${data.description}</p>
      <div class="card-tech">${techBadges}</div>
      <a href="${data.link}" class="card-cta">Explore</a>


    </div>
  `;
  return item;
}

function initCarousel() {
  portfolioData.forEach((data, index) => {
    const item = createCarouselItem(data, index);
    carousel.appendChild(item);

    // Indicators
    const indicator = document.createElement('div');
    indicator.className = 'indicator';
    if (index === 0) indicator.classList.add('active');
    indicator.dataset.index = index;
    indicator.addEventListener('click', () => goToSlide(index));
    indicatorsContainer.appendChild(indicator);
  });
  updateCarousel();
}

function updateCarousel() {
  const items = document.querySelectorAll('.carousel-item');
  const indicators = document.querySelectorAll('.indicator');
  const total = items.length;

  items.forEach((item, index) => {
    let offset = index - currentIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const abs = Math.abs(offset);
    const sign = offset < 0 ? -1 : 1;

    item.style.transition = 'all 0.8s ease';
    if (abs === 0) {
      item.style.transform = 'translate(-50%, -50%) translateZ(0) scale(1)';
      item.style.opacity = '1';
      item.style.zIndex = '10';
    } else if (abs === 1) {
      item.style.transform = `translate(-50%, -50%) translateX(${sign * 400}px) translateZ(-200px) rotateY(${-sign * 30}deg) scale(0.85)`;
      item.style.opacity = '0.8';
      item.style.zIndex = '5';
    } else {
      item.style.transform = `translate(-50%, -50%) translateZ(-400px) scale(0.7)`;
      item.style.opacity = '0.4';
      item.style.zIndex = '1';
    }
  });

  indicators.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentIndex);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % portfolioData.length;
  updateCarousel();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + portfolioData.length) % portfolioData.length;
  updateCarousel();
}

function goToSlide(index) {
  currentIndex = index;
  updateCarousel();
}

// Initialize carousel
initCarousel();

// Auto slide every 5s
setInterval(nextSlide, 5000);

// Buttons (if you have them)
document.getElementById('nextBtn')?.addEventListener('click', nextSlide);
document.getElementById('prevBtn')?.addEventListener('click', prevSlide);

// FOOTER JV

const backToTopBtn = document.getElementById("backToTop");

window.onscroll = function () {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
};

backToTopBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};



// ref js
let selectedProduct = null;

function changeImage(element, imagePath){
  const img = element.closest('.card').querySelector('.card-img-top');
  img.src = imagePath;
}

// Videos Animation fan page
const videos = document.querySelectorAll('.left-video, .right-video');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
    else entry.target.classList.remove('show');
  });
}, { threshold: 0.2 });
videos.forEach(v => observer.observe(v));
  
