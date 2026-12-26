// Plugin-Menü schließen: Klick daneben oder Escape. Auf- und Zuklappen macht der Browser selbst.
const menue = document.querySelector('.menue');
document.addEventListener('click', e => { if (!menue.contains(e.target)) menue.open = false; });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || !menue.open) return;
  menue.open = false;
  menue.querySelector('summary').focus();
});
