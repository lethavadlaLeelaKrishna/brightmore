document.addEventListener('DOMContentLoaded', () => {
  const featuredCourses = document.getElementById('featuredCourses');
  const instructorsGrid = document.getElementById('instructorsGrid');

  if (featuredCourses) {
    featuredCourses.innerHTML = '<div class="col-12"><div class="glass-card p-4 rounded-4 text-center">Featured course cards have been removed.</div></div>';
  }

  if (instructorsGrid) {
    instructorsGrid.innerHTML = '<div class="col-12"><div class="glass-card p-4 rounded-4 text-center">Instructor cards have been removed.</div></div>';
  }
});
