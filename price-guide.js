// Marshall Conservatory Conversions — shared script (Page 1 + Page 2)

// Footer year
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

// Page 2: guide-price card CTAs scroll to the always-visible calendar
// (handled by href="#calendar") and note which style was picked.
const tierLabel = document.querySelector('[data-selected-tier]');
document.querySelectorAll('[data-tier-cta]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tier = btn.getAttribute('data-tier-cta');
    if (tierLabel) tierLabel.textContent = `Your style: ${tier}. Pick a time below.`;
    try { sessionStorage.setItem('selectedTier', tier); } catch (e) { /* storage unavailable */ }
    // TODO: pass selected tier into the GHL calendar embed (hidden field / URL param) once configured in GoHighLevel
  });
});
