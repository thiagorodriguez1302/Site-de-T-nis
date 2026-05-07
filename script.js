document.addEventListener('DOMContentLoaded', () => {
  // CUSTOM CURSOR
  const dot = document.getElementById('cursorDot');
  const outline = document.getElementById('cursorOutline');
  
  if(dot && outline) {
    document.addEventListener('mousemove', (e) => {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
      
      // Add a slight delay for the outline for a smooth effect
      setTimeout(() => {
        outline.style.left = e.clientX + 'px';
        outline.style.top = e.clientY + 'px';
      }, 50);
    });

    // Hover effect on interactive elements
    const interactives = document.querySelectorAll('a, button, .bento-item, .slam-card, .legend-card');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  // NAVBAR SCROLL EFFECT
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // SCROLL REVEAL ANIMATION
  const reveals = document.querySelectorAll('.reveal');
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal only once
      }
    });
  }, revealOptions);

  reveals.forEach(reveal => {
    revealObserver.observe(reveal);
  });

  // PARALLAX EFFECT FOR HERO IMAGE
  const heroBg = document.querySelector('.hero-bg');
  window.addEventListener('scroll', () => {
    if(heroBg && window.scrollY < window.innerHeight) {
      heroBg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.4}px)`;
    }
  });

  // INTERACTIVE SCOREBOARD LOGIC
  const scoreBtn = document.getElementById('addPointBtn');
  const scoreDisplay = document.getElementById('currentScore');
  const gameStatus = document.getElementById('gameStatus');
  
  if(scoreBtn && scoreDisplay) {
    const scores = ['0', '15', '30', '40', 'Deuce', 'Ad', 'Game'];
    let currentIndex = 0;

    scoreBtn.addEventListener('click', () => {
      currentIndex++;
      if (currentIndex >= scores.length) {
        currentIndex = 0; // Reset
      }
      
      scoreDisplay.textContent = scores[currentIndex];
      
      if(scores[currentIndex] === 'Game') {
        gameStatus.textContent = 'Winner!';
        setTimeout(() => {
          currentIndex = 0;
          scoreDisplay.textContent = scores[currentIndex];
          gameStatus.textContent = 'New Game';
        }, 2000);
      } else if (scores[currentIndex] === 'Deuce') {
        gameStatus.textContent = 'Tie Break';
      } else {
        gameStatus.textContent = 'In Play';
      }
    });
  }
});
