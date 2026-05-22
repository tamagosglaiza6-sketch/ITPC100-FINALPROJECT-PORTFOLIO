/* ═══════════════════════════════
   FILE UPLOAD HELPERS
═══════════════════════════════ */

function triggerUpload(id) {
  document.getElementById(id).click();
}

function loadPhoto(input, boxId) {
  if (!input.files || !input.files[0]) return;

  const reader = new FileReader();

  reader.onload = function(e) {
    const box = document.getElementById(boxId);

    // Remove existing image if any
    const existing = box.querySelector('img');
    if (existing) existing.remove();

    // Hide the plus sign
    const plus = box.querySelector('.plus');
    if (plus) plus.style.visibility = 'hidden';

    // Hide the circle hint (profile photo)
    const hint = box.querySelector('.circle-hint');
    if (hint) hint.style.visibility = 'hidden';

    // Create and insert the new image
    const img = document.createElement('img');
    img.src = e.target.result;
    box.insertBefore(img, box.firstChild);
  };

  reader.readAsDataURL(input.files[0]);
}

function removePhoto(e, boxId, inputId) {
  e.stopPropagation();

  const box = document.getElementById(boxId);

  // Remove the image
  const img = box.querySelector('img');
  if (img) img.remove();

  // Show the plus sign again
  const plus = box.querySelector('.plus');
  if (plus) plus.style.visibility = '';

  // Show the circle hint again (profile photo)
  const hint = box.querySelector('.circle-hint');
  if (hint) hint.style.visibility = '';

  // Reset the file input
  document.getElementById(inputId).value = '';
}

/* ═══════════════════════════════
   SCROLL REVEAL
═══════════════════════════════ */

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(function(el) {
  observer.observe(el);
});

/* ═══════════════════════════════
   ACTIVE NAV HIGHLIGHT
═══════════════════════════════ */

const sections = document.querySelectorAll('section, [id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function() {
  let current = '';

  sections.forEach(function(sec) {
    if (window.scrollY >= sec.offsetTop - 100) {
      current = sec.id;
    }
  });

  navLinks.forEach(function(a) {
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = 'var(--purple)';
    } else {
      a.style.color = '';
    }
  });
});