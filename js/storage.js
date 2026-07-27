const STORAGE_KEYS = {
  enrolled: 'enrolledCourses',
  wishlist: 'wishlistCourses',
  progress: 'courseProgress',
  theme: 'brightmoreTheme'
};

function readStorage(key, fallback = []) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function toggleWishlist(courseId) {
  const wishlist = readStorage(STORAGE_KEYS.wishlist, []);
  const exists = wishlist.includes(courseId);
  const next = exists ? wishlist.filter((item) => item !== courseId) : [...wishlist, courseId];
  writeStorage(STORAGE_KEYS.wishlist, next);
  return next;
}

function getWishlist() {
  return readStorage(STORAGE_KEYS.wishlist, []);
}

function enrollCourse(course) {
  const enrolled = readStorage(STORAGE_KEYS.enrolled, []);
  if (!enrolled.some((item) => item.id === course.id)) {
    enrolled.push({ id: course.id, title: course.title, price: course.price, progress: 0 });
    writeStorage(STORAGE_KEYS.enrolled, enrolled);
  }
}

function getEnrolledCourses() {
  return readStorage(STORAGE_KEYS.enrolled, []);
}

function saveProgress(courseId, progress) {
  const progressMap = readStorage(STORAGE_KEYS.progress, {});
  progressMap[courseId] = progress;
  writeStorage(STORAGE_KEYS.progress, progressMap);
}

function getProgress(courseId) {
  const progressMap = readStorage(STORAGE_KEYS.progress, {});
  return progressMap[courseId] || 0;
}

function applyTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'dark';
  document.body.classList.toggle('theme-light', savedTheme === 'light');
  document.body.classList.toggle('theme-dark', savedTheme === 'dark');
  const toggle = document.getElementById('themeToggle');
  if (toggle) toggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains('theme-light') ? 'dark' : 'light';
  localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
  applyTheme();
  showToast(`Theme switched to ${nextTheme}`, 'info');
}
