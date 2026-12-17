const profileButtons = document.querySelectorAll('.profile');
profileButtons.forEach(button => button.addEventListener('click', () => {
  profileButtons.forEach(item => item.classList.remove('selected'));
  button.classList.add('selected');
  document.getElementById('activeProfile').textContent = button.dataset.profile;
}));
document.querySelectorAll('.tool-toggle').forEach(button => button.addEventListener('click', () => {
  const tool = button.dataset.tool;
  alert(tool + ': ini masih pratinjau UI. Fungsi sistem nyata belum diaktifkan.');
}));
document.querySelectorAll('.launch').forEach(button => button.addEventListener('click', () => {
  alert('Tombol peluncur game masih demo. Versi Android native akan membutuhkan izin dan integrasi yang sesuai.');
}));
document.getElementById('addGame').addEventListener('click', () => {
  const name = prompt('Masukkan nama game (demo):');
  if (!name || !name.trim()) return;
  const card = document.createElement('article');
  card.className = 'game-card';
  const icon = document.createElement('div'); icon.className = 'game-icon blue'; icon.textContent = name.trim().slice(0,3).toUpperCase();
  const info = document.createElement('div'); const title = document.createElement('b'); title.textContent = name.trim();
  const sub = document.createElement('small'); sub.textContent = 'Game tambahan (demo)';
  info.append(title, sub);
  const launch = document.createElement('button'); launch.className = 'launch'; launch.textContent = 'Buka';
  launch.addEventListener('click', () => alert('Peluncur game masih demo.'));
  card.append(icon, info, launch); document.getElementById('games').append(card);
});
