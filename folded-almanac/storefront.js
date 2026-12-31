'use strict';

// The mockup keeps a small bag on this device. No checkout or remote services.
const $ = (selector, root = document) => root.querySelector(selector);
const pieceById = id => bracelets.find(item => item.id === id);
const storageKey = 'cassia-fold.bag.v2';
let bag = [];
function readBag() {
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(raw)) {
      // Normalize earlier size codes before matching a new selection to a saved item.
      const legacySizes = {15:6, 16:6.5, 17:7, 18:7.5};
      bag = raw.filter(row => row && pieceById(row.id) && Number.isInteger(row.qty) && row.qty > 0)
        .map(({id,size,qty}) => ({id, size:legacySizes[size] ?? size, qty}))
        .filter(row => [6, 6.5, 7, 7.5].includes(row.size));
    }
  } catch { /* A private file tab can still keep a bag in memory. */ }
  updateCount();
}
function updateCount() {
  $('#bag-count').textContent = bag.reduce((acc, row) => acc + row.qty, 0);
}
function saveBag() {
  try { localStorage.setItem(storageKey, JSON.stringify(bag)); } catch {}
  updateCount();
}
function addToBag(id, size) {
  const row = bag.find(item => item.id === id && item.size === size);
  if (row) row.qty++;
  else bag.push({id, size, qty: 1});
  saveBag();
  openPanel('bag');
}
function displayBag() {
  const total = bag.reduce((acc,row) => acc + pieceById(row.id).price * row.qty, 0);
  $('#bag-contents').innerHTML = !bag.length ? '<p>Your bag is empty.</p>' :
    bag.map(({id,size,qty},i) => {
      const item = pieceById(id);
      return `<div class="bag-item">
        <img src="${item.image}" alt="">
        <div><h3><a href="${item.url}">${item.name}</a></h3>
        <span class="mono">${size}"</span>
        <div class="qty">
          <button data-row="${i}" data-delta="-1" aria-label="Remove one ${item.name}">−</button>
          ${qty}
          <button data-row="${i}" data-delta="1" aria-label="Add one ${item.name}">+</button>
        </div></div><span>$${item.price * qty}</span></div>`;
    }).join('') + `<div class="total"><span>Subtotal</span><span>$${total}</span></div>
      <p>${total >= 75 ? 'Your order qualifies for free US shipping.' : 'Free US shipping on orders $75+'}</p>`;
}
// Native buttons handle Enter and Space. A click keeps a hovered dropdown open.
const masthead = $('.masthead');
let activeDropdown = null;
let pinned = false;
let leaveTimer;

function closeDropdown(restoreFocus = false) {
  clearTimeout(leaveTimer);
  if (!activeDropdown) return;
  const trigger = $('.nav-trigger', activeDropdown);
  trigger.setAttribute('aria-expanded', 'false');
  $('.nav-panel', activeDropdown).hidden = true;
  activeDropdown = null;
  pinned = false;
  if (restoreFocus) trigger.focus();
}
function openDropdown(group, pin = false) {
  clearTimeout(leaveTimer);
  if (activeDropdown !== group) {
    closeDropdown();
    activeDropdown = group;
    $('.nav-trigger', group).setAttribute('aria-expanded', 'true');
    $('.nav-panel', group).hidden = false;
  }
  pinned = pin || pinned;
}
for (const group of masthead.querySelectorAll('.nav-dropdown')) {
  const trigger = $('.nav-trigger', group);
  group.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') openDropdown(group);
  });
  group.addEventListener('pointerleave', () => {
    if (!pinned && activeDropdown === group) {
      leaveTimer = setTimeout(() => closeDropdown(), 160);
    }
  });
  trigger.addEventListener('click', () => {
    if (activeDropdown === group && pinned) closeDropdown();
    else openDropdown(group, true);
  });
  trigger.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    openDropdown(group, true);
    const links = group.querySelectorAll('.nav-panel a, .nav-panel button');
    links[event.key === 'ArrowDown' ? 0 : links.length - 1].focus();
  });
  $('.nav-panel', group).addEventListener('click', event => {
    if (event.target.closest('a, button')) closeDropdown(!!event.target.closest('[data-panel]'));
  });
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && activeDropdown) {
    event.preventDefault();
    closeDropdown(activeDropdown.contains(document.activeElement));
  }
});
document.addEventListener('focusin', event => {
  if (!activeDropdown) return;
  if (!activeDropdown.contains(event.target)) closeDropdown();
  else if (event.target.closest('.nav-panel')) {
    clearTimeout(leaveTimer);
    pinned = true;
  }
});
document.addEventListener('click', event => {
  if (activeDropdown && !activeDropdown.contains(event.target)) closeDropdown();
});
window.addEventListener('resize', () => {
  if (activeDropdown && !activeDropdown.offsetWidth) closeDropdown();
});

function openPanel(name) {
  $('dialog[open]')?.close();
  if (name === 'bag') displayBag();
  document.getElementById(name).showModal();
}
document.addEventListener('click', event => {
  const control = event.target.closest('[data-panel],[data-close],[data-row]');
  if (control?.hasAttribute('data-panel')) openPanel(control.dataset.panel);
  if (control?.hasAttribute('data-close')) control.closest('dialog').close();
  if (control?.hasAttribute('data-row')) {
    const {row,delta} = control.dataset;
    bag[row].qty += Number(delta);
    bag = bag.filter(item => item.qty > 0);
    saveBag();
    displayBag();
    ($(`[data-row="${row}"][data-delta="${delta}"]`) || $('#bag .close')).focus();
  }
  if (event.target.nodeName === 'DIALOG') event.target.close();
});
readBag();
window.addEventListener('pageshow',readBag);
window.addEventListener('storage',readBag);
