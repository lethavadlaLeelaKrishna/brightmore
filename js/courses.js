let allCourses = [];
let currentFilters = { category: 'All', level: 'All', rating: '', sort: 'featured' };

async function initializeCoursesPage() {
  const grid = document.getElementById('coursesGrid');
  const resultsCount = document.getElementById('resultsCount');
  if (!grid) return;

  allCourses = [];
  if (resultsCount) resultsCount.textContent = '0 courses found';
  grid.innerHTML = '<div class="col-12"><div class="glass-card p-5 rounded-4 text-center">Course listings have been removed from this page.</div></div>';
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('coursesGrid')) {
    initializeCoursesPage();
  }
});
