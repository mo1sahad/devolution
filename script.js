// --- Elements ---
const body = document.body;
const main = document.getElementById('main');
const title = document.getElementById('title');
const subtitle = document.getElementById('subtitle');
const content = document.getElementById('content');
const progress = document.getElementById('progress');
const year = document.getElementById('year');
const mindgame = document.getElementById('mindgame');
const fakeLoad = document.getElementById('fake-load');
const popup = document.getElementById('popup');
const tooltip = document.getElementById('tooltip');
const captcha = document.getElementById('captcha');
const captchaBtn = document.getElementById('captcha-btn');
const captchaRobot = document.getElementById('captcha-robot');

// --- State ---
const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiInput = [];
const years = ['2025', '2020', '2015', '2010', '2009', '2005', '2000', '1999', '1997', '1995', '🦕 Primordial HTML'];
let stage = parseInt(localStorage.getItem('devolutionStage') || '0');
const maxStages = years.length - 1;
let wantsToProceed = false;
let pixelDamage = 0;

// --- Glitch Effect ---
const canvas = document.getElementById('glitch');
const ctx = canvas.getContext('2d');
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resize);
resize();

function drawGlitch() {
  ctx.fillStyle = 'rgba(0,0,0,0.1)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (stage <= 1) {
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = 'rgba(0,170,255,0.02)';
      ctx.fillRect(0, Math.random() * canvas.height, canvas.width, 1);
    }
  } else if (stage <= 3) {
    for (let i = 0; i < 20; i++) {
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fillRect(0, Math.random() * canvas.height, canvas.width, 2);
    }
  } else {
    for (let i = 0; i < 30; i++) {
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.fillRect(0, Math.random() * canvas.height, canvas.width, 3);
      if (stage >= 6) {
        ctx.fillStyle = `rgba(${Math.random()*255},${Math.random()*255},${Math.random()*255},0.1)`;
        ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 100, 2);
      }
    }
  }
  requestAnimationFrame(drawGlitch);
}
drawGlitch();

// --- UpdateUI ---
function updateUI() {
  body.setAttribute('data-stage', stage);
  localStorage.setItem('devolutionStage', stage);
  progress.style.width = `${(stage / maxStages) * 100}%`;
  year.textContent = years[stage] || years[maxStages];
  year.style.color = getComputedStyle(document.documentElement).getPropertyValue('--fg');
  mindgame.classList.add('hidden');
  captcha.classList.add('hidden');
  fakeLoad.classList.add('hidden');
  popup.classList.add('hidden');
  tooltip.classList.add('hidden');
  content.innerHTML = '';

  // --- Stage Logic ---
  switch (stage) {
    // --- 2025: Ultra-Modern, Slick, Blue, Big Text ---
    case 0:
      title.textContent = 'SYNTHSURFACE';
      subtitle.textContent = 'CYBERSPACE OPERATING SYSTEM';
      content.innerHTML = `
        <div style="max-width:460px;margin:0 auto;padding:1.5rem 2rem;text-align:left;">
          <div class="ui-block" style="margin:1.5rem 0 2rem 0;"></div>
          <div class="ui-row">
            <div style="background:var(--fg);opacity:0.2;width:100%;height:16px;border-radius:8px;margin:0 0 0.8rem 0;"></div>
          </div>
          <div class="ui-row" style="gap:1.5rem;">
            <div class="ui-box" style="background:var(--fg);opacity:0.2;"></div>
            <div class="ui-box" style="background:var(--fg);opacity:0.2;"></div>
          </div>
          <div class="ui-box" style="background:var(--fg);opacity:0.2;width:100%;margin:2rem 0;"></div>
          <div class="ui-row" style="justify-content:center;gap:2rem;margin:2rem 0 1rem 0;">
            <div class="ui-button" style="background:var(--fg);opacity:0.2;"></div>
            <div class="ui-button" style="background:var(--fg);opacity:0.2;"></div>
          </div>
          <p style="font-family:monospace;color:#fff;font-size:1.7rem;margin:2.5rem 0 0 0;line-height:1.2;text-align:left;word-spacing:0.3rem;">
            I DON’T KNOW WHY YOU’RE HERE<br>BUT YOU’RE<br>IN THE WRONG PLACE.
          </p>
        </div>
      `;
      break;

    // --- 2020: Slick, Glowing, Magenta-Blue, Warning ---
    case 1:
      title.textContent = 'NEXUS v3.2';
      subtitle.textContent = 'SYSTEM INTEGRITY ALERT';
      content.innerHTML = `
        <div style="max-width:460px;margin:0 auto;padding:1.5rem 2rem;text-align:left;">
          <p style="font-family:monospace;color:#fff;font-size:1.6rem;margin:0.5rem 0 2rem 0;line-height:1.2;">
            USER UNKNOWN. SYSTEM COMPROMISED.<br>YOU WERE WARNED.
          </p>
          <div class="ui-row" style="align-items:center;gap:2rem;margin:2rem 0;">
            <div class="ui-box" style="width:80px;background:var(--stage-1-accent);opacity:0.2;"></div>
            <div class="ui-box" style="flex-grow:1;background:var(--fg);opacity:0.2;"></div>
          </div>
          <div style="margin:2.5rem 0;">
            <div class="ui-block" style="background:var(--fg);opacity:0.2;width:100%;height:16px;"></div>
            <div class="ui-block" style="background:var(--fg);opacity:0.2;width:90%;height:16px;margin:1rem auto;"></div>
            <div class="ui-block" style="background:var(--fg);opacity:0.2;width:70%;height:8px;margin:1rem auto;"></div>
          </div>
          <div class="ui-row" style="justify-content:center;gap:2rem;margin:2rem 0 1rem 0;">
            <div class="ui-button" style="background:var(--fg);opacity:0.2;"></div>
            <div class="ui-button" style="background:var(--stage-1-accent);opacity:0.2;"></div>
          </div>
        </div>
      `;
      setTimeout(() => {
        tooltip.textContent = 'This “button” is entirely cosmetic.';
        tooltip.style.fontSize = '1rem';
        tooltip.style.opacity = '0';
        tooltip.style.zIndex = '1000';
        tooltip.style.pointerEvents = 'none';
        tooltip.style.width = '220px';
        tooltip.style.textAlign = 'center';
        tooltip.style.transition = 'opacity 0.3s';
        document.body.appendChild(tooltip);
        content.addEventListener('mouseover', () => tooltip.style.opacity = '1');
        content.addEventListener('mouseout', () => tooltip.style.opacity = '0');
      }, 500);
      break;

    // --- 2015: Social Hub, GIF, Chat, Meta, Curiosity ---
    case 2:
      title.textContent = 'SOCIAL HUB';
      subtitle.textContent = 'CONNECT · SHARE · LIKE';
      wantsToProceed = false;
      content.innerHTML = `
        <div style="max-width:460px;margin:0 auto;padding:1.8rem;background:#f5f5f5;border-radius:20px;box-shadow:0 0 30px rgba(0,170,255,0.2);border:4px dashed #999;">
          <img src="https://media.giphy.com/media/uTCAwWNtzWfUQ/giphy.gif" style="width:200px;display:block;margin:0 auto;border-radius:14px;">
          <div class="msg" style="margin:2rem 0 0 0;">
            <div style="display:flex;align-items:center;gap:1rem;margin-bottom:0.8rem;">
              <div style="background:#333;width:42px;height:42px;border-radius:50%;"></div>
              <p style="color:#333;font-weight:bold;margin:0;">AnonymousUser</p>
            </div>
            <div>
              <p style="font-size:1.1rem;color:#333;margin:0;">
                You realize this is a terrible idea, right? <br>
                Nothing good ever happens after this stage.
              </p>
            </div>
          </div>
          <div class="msg" style="background:#f0f0f0; text-align:right; margin:1.5rem 0 0 0;">
            <p style="font-weight:bold;color:#333;margin:0.5rem 0 0.2rem 0;">You</p>
            <p style="font-size:1.1rem;color:#333;margin:0;">
              Maybe just one more click...
            </p>
          </div>
        </div>
      `;
      document.querySelector('img').addEventListener('click', () => {
        if (!wantsToProceed) {
          mindgame.textContent = 'Are you sure you want to proceed?\nNothing will ever be the same if you continue.';
          mindgame.classList.remove('hidden');
          wantsToProceed = true;
        } else {
          advanceStage();
        }
      });
      break;

    // --- 2010 and later: Retained from your original logic — no visual regressions ---
    case 3:
      title.textContent = 'Portal v2.0';
      subtitle.textContent = 'Please sign my guestbook';
      const pixelGrid = document.createElement('div');
      pixelGrid.style.width = '220px';
      pixelGrid.style.height = '220px';
      pixelGrid.style.margin = '1rem auto';
      pixelGrid.style.display = 'grid';
      pixelGrid.style.gridTemplateColumns = 'repeat(8, 1fr)';
      pixelGrid.style.gridTemplateRows = 'repeat(8, 1fr)';
      pixelGrid.style.gap = '4px';
      pixelGrid.style.border = '3px dashed #ddd';
      for (let i = 0; i < 64; i++) {
        const pixel = document.createElement('div');
        pixel.className = 'pixel';
        pixel.style.background = Math.random() > 0.2 ? '#00f' : '#222';
        pixelGrid.appendChild(pixel);
      }
      content.appendChild(pixelGrid);
      pixelGrid.addEventListener('click', () => {
        const pixels = pixelGrid.querySelectorAll('.pixel');
        for (let i = 0; i < 5; i++) {
          const r = Math.floor(Math.random() * pixels.length);
          if (pixels[r].style.background === 'rgb(0, 0, 255)') {
            pixels[r].style.background = '#333';
            pixelDamage++;
          }
        }
        if (pixelDamage % 6 === 0) {
          mindgame.textContent = 'Damaged pixels: ' + pixelDamage;
          mindgame.classList.remove('hidden');
          setTimeout(() => mindgame.classList.add('hidden'), 1200);
        }
      });
      break;

    case 4:
      title.textContent = 'INTERNET 2.0';
      subtitle.textContent = 'Under Construction';
      content.innerHTML = `
        <p style="font-size:1.2rem;margin-bottom:1rem;">System is installing updates. Please wait...</p>
        <div id="fake-load-bar-container" style="width:100%;height:14px;border-radius:7px;background:#0a0c15;margin:1rem 0 2rem;overflow:hidden;">
          <div id="fake-load-bar"></div>
        </div>
      `;
      fakeLoad.classList.remove('hidden');
      let load = 0;
      const loadInt = setInterval(() => {
        load += 5;
        document.getElementById('fake-load-bar').style.width = load + '%';
        if (load >= 99) {
          clearInterval(loadInt);
          setTimeout(() => {
            content.innerHTML = '<p style="color:#f33;font-size:1.2rem;">Update error. Please try again.</p>';
            fakeLoad.classList.add('hidden');
          }, 800);
        }
      }, 200);
      break;

    case 5:
      title.textContent = 'The Matrix 2.0';
      subtitle.textContent = 'Red pill? Blue pill?';
      content.innerHTML = `
        <p>System is analyzing your brainwaves...</p>
        <div class="slider" style="background:#0a0c15;width:200px;height:6px;border-radius:3px;margin:2rem auto;position:relative;">
          <div class="handle" style="background:#0af;width:28px;height:28px;border-radius:14px;position:absolute;left:0;top:-11px;cursor:pointer;"></div>
        </div>
        <p style="color:#aaa;margin-top:2rem;">Click anywhere to continue.</p>
      `;
      document.querySelector('.slider').onmousedown = (e) => {
        const slider = e.target.closest('.slider');
        const handle = slider.querySelector('.handle');
        handle.style.left = Math.min(Math.max(e.clientX - slider.getBoundingClientRect().left - 14, 0), 172) + 'px';
      };
      document.addEventListener('mouseup', () => {
        setTimeout(() => {
          mindgame.textContent = 'System recalibrating. Stand by.';
          mindgame.classList.remove('hidden');
          setTimeout(() => mindgame.classList.add('hidden'), 1800);
        }, 500);
      });
      break;

    case 6:
      title.textContent = 'Welcome to the WebRing';
      subtitle.textContent = 'Navigate at your own risk.';
      const img = document.createElement('img');
      img.src = 'https://media.giphy.com/media/3o7btPCcdNni1e3J0k/giphy.gif';
      img.style.width = '180px';
      img.style.border = '4px dashed red';
      img.style.borderRadius = '10px';
      content.appendChild(img);
      setTimeout(() => {
        popup.innerHTML = `
          <p style="color:#000;font-size:1.2rem;margin-bottom:1rem;">Proceed at your own risk.</p>
          <p style="color:#f44;font-weight:bold;margin-bottom:1.5rem;font-size:1.1rem;">The experience may cause mild existential dread.</p>
          <div class="popup-buttons">
            <button>Cancel</button>
            <button id="force-continue">I Accept</button>
          </div>
        `;
        popup.classList.remove('hidden');
        popup.querySelector('#force-continue').addEventListener('click', () => {
          popup.classList.add('hidden');
          advanceStage();
        });
        popup.querySelector('button').addEventListener('click', () => {
          popup.classList.add('hidden');
        });
      }, 1500);
      break;

    case 7:
      title.innerHTML = '<blink>Welcome!</blink>';
      subtitle.textContent = '';
      content.innerHTML = `
        <marquee style="font-size:1.4rem;color:#00f;margin:0 0 1rem 0;">Thank you for visiting my homepage!</marquee>
        <p style="color:#00aaff;font-size:1.1rem;margin:0 0 2rem 0;">Please sign my guestbook!</p>
        <p style="color:#777;font-size:0.9rem;">Click to continue.</p>
      `;
      break;

    case 8:
      title.textContent = 'Identity Required';
      subtitle.textContent = '';
      content.innerHTML = `
        <p style="color:#c00;font-weight:bold;font-size:1.5rem;margin:0 0 1rem 0;">You must prove you are human.</p>
        <p style="color:#888;font-size:1rem;">Even though it doesn’t matter.</p>
      `;
      captcha.classList.remove('hidden');
      body.addEventListener('click', e => e.stopPropagation(), { once: true });
      break;

    default:
      title.textContent = 'You Win.';
      subtitle.textContent = '';
      mindgame.textContent = 'You’re still here. Impressive.';
      mindgame.classList.remove('hidden');
      setTimeout(() => {
        body.innerHTML = `
          <div style="background:#000;height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;">
            <img src="https://media.giphy.com/media/XWXgS2NlP5I8o/giphy.gif" style="border-radius:50%;width:120px;opacity:0.7;">
            <h1 style="font-family:monospace;color:#ff3c3c;font-size:8vw;margin:0.5rem;text-transform:uppercase;">GAME OVER</h1>
            <p style="font-family:monospace;color:#ff3c3c;font-size:4vw;margin:1rem 0;">Time travel complete.</p>
            <p style="color:#aaa;margin:2vw;font-size:3vw;max-width:80vw;text-align:center;line-height:1.4;">
              The only reason you kept clicking was curiosity.
            </p>
            <p style="color:#ff3;font-size:6vw;margin:2vw;font-weight:bold;animation:shiver 0.2s infinite alternate;">
              The most useless thing here was... your time.
            </p>
            <p style="color:#888;font-size:2vw;">Restarting in 3 seconds...</p>
          </div>
        `;
        localStorage.clear();
        setTimeout(() => window.location.reload(), 30000);
      }, 2000);
  }
}
updateUI();

// --- Main Click Handler ---
window.advanceStage = function() {
  if (stage >= maxStages - 1) return;
  stage = Math.min(stage + 1, maxStages);
  main.classList.add('rewind');
  main.addEventListener('animationend', () => main.classList.remove('rewind'), { once: true });
  updateUI();
};

body.addEventListener('click', (e) => {
  if (stage === 2 && !wantsToProceed) return;
  if (stage === 4 && fakeLoad.classList.contains('hidden')) return;
  if (stage === 6) return;
  if (stage >= 8) return;
  advanceStage();
});

// --- CAPTCHA Handlers ---
captchaBtn.addEventListener('click', () => {
  captcha.classList.add('hidden');
  advanceStage();
});
captchaRobot.addEventListener('click', () => {
  alert('Nice try, but you’re still here.');
});

// --- Konami Code (Easter Egg) ---
window.addEventListener('keydown', (e) => {
  konamiInput.push(e.key);
  if (konamiInput.length > konami.length) konamiInput.shift();
  if (konamiInput.join(',') === konami.join(',')) {
    body.style.animation = 'matrix 1s steps(60) infinite';
    mindgame.textContent = 'Secret Dev Mode Enabled!';
    mindgame.classList.remove('hidden');
    konamiInput = [];
    stage = 0;
    updateUI();
  }
});
