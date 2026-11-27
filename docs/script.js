// ===================== 다크 모드 전환 =====================
// 버튼을 누르면 body에 'dark' 클래스를 붙였다 뗐다 해요.
// 실제 색상은 style.css의 body.dark 부분에서 정해요.

const toggleButton = document.getElementById('theme-toggle');

// 선택한 모드를 브라우저에 기억해 두기 (저장이 안 되는 환경이어도 오류가 나지 않게 try 사용)
function saveTheme(isDark) {
  try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
}
function loadTheme() {
  try { return localStorage.getItem('theme'); } catch (e) { return null; }
}

// 화면 모드를 적용하고 버튼 아이콘을 바꿔요
function applyTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  toggleButton.textContent = isDark ? '☀️' : '🌙';
}

// 처음 열 때: 이전에 고른 모드가 있으면 그대로 적용
applyTheme(loadTheme() === 'dark');

// 버튼을 누를 때마다 모드 전환
toggleButton.addEventListener('click', function () {
  const isDark = !document.body.classList.contains('dark');
  applyTheme(isDark);
  saveTheme(isDark);
});
