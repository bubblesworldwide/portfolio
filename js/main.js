// ===================== 0. GRAB THE ELEMENTS WE NEED =====================

const $ = (selector) => document.querySelector(selector); // shortcut: $('#id') finds one element
const boot = $('#boot'); // the intro layer
const pct = $('#pct'); // the percentage number
const bar = $('#bar'); // the filling bar
const img = $('#pimg'); // the headshot inside the bubble
const photo = $('#photo'); // the box around the bubble (for the pop)

const lines = [...document.querySelectorAll('#term p')].map((line) => ({ // turns every terminal line into an object
  el: line, // the HTML element itself
  html: line.innerHTML, // its original HTML (with the <b> highlights)
  text: line.textContent, // its plain text (for typing letter by letter)
})); // end of lines list

// ===================== 1. SETTINGS =====================

const startAt = [500, 3200, 6000, 9000, 12200]; // when each line starts typing (milliseconds after the intro begins)
const SPEED = 45; // milliseconds per typed letter
const DURATION = 14500; // how long 0% to 100% takes
const HOLD = 1600; // how long we wait at 100% before the pop
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches; // true if the visitor turned off animations

let start = null; // time the intro started (set on the first frame)
let done = false; // becomes true once the bubble has popped
let frame = 0; // id of the current animation frame (so we can cancel it)

// ===================== 2. STACK STRIP =====================

$('#stack').innerHTML = [...stackStrip, ...stackStrip] // doubles the list (from projects.js) so the slide loops smoothly
  .map((skill) => `<span>${skill}</span>`) // wraps each skill in a <span>
  .join('<span aria-hidden="true">·</span>'); // puts a dot between them

// ===================== 3. FLOATING BUBBLES =====================

function makeBubbles(selector, count) { // fills a box with floating bubbles
  const field = $(selector); // finds the box
  field.innerHTML = ''; // clears old bubbles
  for (let i = 0; i < count; i++) { // repeats "count" times
    const b = document.createElement('span'); // creates a new bubble element
    const size = 10 + Math.random() * 46; // random size between 10px and 56px
    b.className = 'fb'; // gives it the floating-bubble style
    b.style.left = Math.random() * 100 + '%'; // random spot from left to right
    b.style.width = size + 'px'; // sets its width
    b.style.height = size + 'px'; // sets its height (same, so it's round)
    b.style.animationDuration = 12 + Math.random() * 12 + 's'; // takes 12–24 seconds to float up
    b.style.animationDelay = -Math.random() * 16 + 's'; // negative delay = starts mid-journey, so the screen isn't empty
    b.style.setProperty('--sway', Math.round(Math.random() * 80 - 40) + 'px'); // random sideways drift for the CSS
    field.appendChild(b); // adds the bubble to the page
  } // end of loop
} // end of makeBubbles

makeBubbles('#bootBubbles', 16); // 16 bubbles in the intro
makeBubbles('#heroBubbles', 9); // 9 bubbles on the home screen

// ===================== 4. TYPING THE TERMINAL =====================

function typeLines(ms) { // shows each line with the right number of letters for this moment
  lines.forEach((line, i) => { // goes through every line
    const letters = Math.floor((ms - startAt[i]) / SPEED); // how many letters should be visible right now
    if (letters < 0) { // this line's turn hasn't come yet
      line.el.classList.remove('on'); // keeps it hidden
      line.el.textContent = line.text; // resets its text
      return; // moves on to the next line
    } // end of "not yet"
    line.el.classList.add('on'); // makes the line visible
    if (letters >= line.text.length) { // the whole line has been typed
      if (line.el.dataset.full !== '1') { // only do this once
        line.el.innerHTML = line.html; // puts back the HTML with sky-blue highlights
        line.el.dataset.full = '1'; // remembers it's finished
      } // end of once
    } else { // still typing
      line.el.dataset.full = '0'; // marks it unfinished
      line.el.textContent = line.text.slice(0, letters); // shows only the first few letters
    } // end of typing
  }); // end of forEach
} // end of typeLines

// ===================== 5. PROGRESS + PHOTO =====================

function render(percent) { // updates everything that depends on the percentage
  pct.textContent = percent; // the number
  bar.style.width = percent + '%'; // the bar
  const blur = (1 - percent / 100) * 18; // 18px blur at 0%, 0px at 100%
  const colour = 0.3 + 0.7 * percent / 100; // grey at 0%, full colour at 100%
  img.style.filter = `blur(${blur.toFixed(1)}px) saturate(${colour.toFixed(2)})`; // applies blur and colour
  img.style.transform = `scale(${(1.08 - 0.08 * percent / 100).toFixed(3)})`; // zooms out slightly as it sharpens
} // end of render

const ease = (t) => 1 - (1 - t) ** 1.6; // makes the counter start fast and slow down near 100

function tick(now) { // runs about 60 times per second
  if (done) return; // stops if the bubble already popped
  if (start === null) start = now; // remembers the first frame's time
  const ms = now - start; // time since the intro began
  const t = Math.min(ms / DURATION, 1); // progress from 0 to 1
  render(Math.round(ease(t) * 100)); // updates the percentage and photo
  typeLines(ms); // updates the terminal
  if (ms < DURATION + HOLD) frame = requestAnimationFrame(tick); // keeps going
  else pop(); // time's up: pop the bubble
} // end of tick

// ===================== 6. THE POP =====================

function droplets() { // sprays little coloured droplets out of the bubble
  const colours = ['#9BD4F5', '#C9B6F2', '#F7B8D0', '#F4D27A', '#F7FAFF']; // our palette
  for (let i = 0; i < 18; i++) { // 18 droplets
    const d = document.createElement('span'); // creates one
    const angle = Math.random() * Math.PI * 2; // random direction (0 to 360 degrees in radians)
    const distance = 120 + Math.random() * 160; // how far it flies
    d.className = 'drop'; // droplet style
    d.style.setProperty('--s', 4 + Math.random() * 9 + 'px'); // random size
    d.style.setProperty('--c', colours[i % colours.length]); // cycles through our colours
    d.style.setProperty('--x', Math.round(Math.cos(angle) * distance) + 'px'); // horizontal distance
    d.style.setProperty('--y', Math.round(Math.sin(angle) * distance) + 'px'); // vertical distance
    photo.appendChild(d); // adds it to the page
    setTimeout(() => d.remove(), 800); // removes it after its animation ends
  } // end of loop
} // end of droplets

function reveal() { // hides the intro and shows the site
  boot.classList.add('gone'); // fades the intro out
  document.body.classList.remove('booting'); // allows scrolling again
  document.body.classList.add('live'); // triggers the home screen animations
} // end of reveal

function pop() { // the big moment
  if (done) return; // only pop once
  done = true; // remembers it popped
  cancelAnimationFrame(frame); // stops the ticking
  render(100); // makes sure we show 100%
  typeLines(Infinity); // shows every line fully
  if (reduceMotion) { reveal(); return; } // no animation for people who turned it off
  photo.classList.add('pop'); // bubble swells
  setTimeout(() => { photo.classList.add('burst'); droplets(); }, 380); // then bursts with droplets
  setTimeout(reveal, 720); // then the site appears
} // end of pop

// ===================== 7. START / REPLAY =====================

function run() { // starts (or restarts) the intro
  done = false; // not popped yet
  start = null; // fresh start time
  photo.classList.remove('pop', 'burst'); // resets the bubble
  boot.classList.remove('gone'); // shows the intro again
  document.body.classList.add('booting'); // locks scrolling
  document.body.classList.remove('live'); // hides the home text again
  window.scrollTo(0, 0); // jumps to the top
  render(0); // back to 0%
  typeLines(-1); // hides all lines
  if (reduceMotion) { setTimeout(pop, 800); return; } // short version for reduced motion
  frame = requestAnimationFrame(tick); // starts the animation loop
} // end of run

$('#skip').addEventListener('click', pop); // "Skip intro" pops immediately
$('#replay').addEventListener('click', run); // "Replay intro" starts again
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !done) pop(); }); // Esc key also skips

// ===================== 8. PROJECT CARDS =====================

function media(p) { // decides what goes at the top of a featured card
  if (p.video) return `<video src="${p.video}" autoplay muted loop playsinline></video>`; // a looping silent clip
  if (p.image) return `<img src="${p.image}" alt="${p.title}" loading="lazy">`; // a photo (loads only when near the screen)
  return `<div class="cover"><span>${p.title}</span></div>`; // no media yet: soap-bubble cover with the title
} // end of media

$('#featured').innerHTML = featuredProjects.map((p, i) => ` 
  <article class="project reveal ${i % 2 ? 'flip' : ''}">
    <div class="project-media">${media(p)}</div>
    <div class="project-body">
      <p class="project-year">${p.year}</p>
      <h3>${p.title}</h3>
      <p class="project-summary">${p.summary}</p>
      <ul class="points">${p.points.map((pt) => `<li>${pt}</li>`).join('')}</ul>
      <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div>
      <div class="project-links">${p.links.map((l) => `<a class="btn btn-ghost small" href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join('')}</div>
    </div>
  </article>`).join(''); // builds one big card per featured project (every second card is flipped left/right)

$('#moreProjects').innerHTML = moreProjects.map((p) => `
  <article class="mini reveal">
    <h4>${p.title}</h4>
    <p>${p.summary}</p>
    <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div>
    ${p.link ? `<a class="mini-link" href="${p.link}" target="_blank" rel="noopener">View code ↗</a>` : ''}
  </article>`).join(''); // builds one small card per extra project (link only if there is one)

// ===================== 9. SKILLS + ANIME =====================

$('#skillGroups').innerHTML = skillGroups.map((g) => `
  <div class="skill reveal">
    <h3>${g.name}</h3>
    <div class="tags">${g.items.map((it) => `<span>${it}</span>`).join('')}</div>
  </div>`).join(''); // one card per skill group

$('#anime').innerHTML = animeList.map((a, i) => `
  <li><span class="rank">${i + 1}</span><div><b>${a.name}</b><p>${a.take}</p></div></li>`).join(''); // numbered tier list

$('#certs').innerHTML = certificates.map((c) => `
  <li class="cert reveal ${c.award ? 'award' : ''}"><span class="cert-year">${c.year}</span><b>${c.name}</b><span>${c.from}</span></li>`).join(''); // one card per certificate (awards get the gold style)

// ===================== 10. FADE IN ON SCROLL =====================

const watcher = new IntersectionObserver((entries) => { // watches elements entering the screen
  entries.forEach((entry) => { // for each element that changed
    if (entry.isIntersecting) { // it's now on screen
      entry.target.classList.add('in'); // CSS fades it in
      watcher.unobserve(entry.target); // stop watching it (only animate once)
    } // end of on screen
  }); // end of forEach
}, { threshold: 0.12 }); // triggers when 12% of the element is visible
document.querySelectorAll('.reveal').forEach((el) => watcher.observe(el)); // starts watching every .reveal element

// ===================== 11. PHONE MENU + COPY EMAIL =====================

const menuBtn = $('#menuBtn'); // the "menu" button
menuBtn.addEventListener('click', () => { // when tapped
  const open = $('#nav').classList.toggle('open'); // opens or closes the menu, and tells us which
  menuBtn.setAttribute('aria-expanded', open); // tells screen readers if it's open
  menuBtn.textContent = open ? 'close' : 'menu'; // changes the button word
}); // end of menu click
document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => { // tapping any menu link
  $('#nav').classList.remove('open'); // closes the menu
  menuBtn.setAttribute('aria-expanded', false); // updates screen readers
  menuBtn.textContent = 'menu'; // resets the word
})); // end of link clicks

const copyBtn = $('#copyEmail'); // the "Copy email" button
copyBtn.addEventListener('click', async () => { // when clicked
  try { // try to copy
    await navigator.clipboard.writeText(copyBtn.dataset.email); // copies the email address
    copyBtn.textContent = 'Copied ✓'; // shows it worked
  } catch { // if the browser blocks copying
    copyBtn.textContent = copyBtn.dataset.email; // just shows the address instead
  } // end of try
  setTimeout(() => (copyBtn.textContent = 'Copy email'), 2000); // resets after 2 seconds
}); // end of copy click

run(); // kick everything off when the page loads