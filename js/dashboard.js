async function initializeDashboard() {
  const overview = document.getElementById('overviewStats');
  const continueLearning = document.getElementById('continueLearning');
  const chart = document.getElementById('statsChart');
  if (!overview || !continueLearning) return;

  const enrolled = getEnrolledCourses();
  const courses = await fetchCourses();
  const enrolledCourses = courses.filter((course) => enrolled.some((item) => item.id === course.id));

  overview.innerHTML = `
    <div class="col-md-6"><div class="p-3 rounded-3 bg-white/10"><h6>Enrolled Courses</h6><h3>${enrolledCourses.length}</h3></div></div>
    <div class="col-md-6"><div class="p-3 rounded-3 bg-white/10"><h6>Hours Learned</h6><h3>24</h3></div></div>
    <div class="col-md-6"><div class="p-3 rounded-3 bg-white/10"><h6>Certificates</h6><h3>3</h3></div></div>
    <div class="col-md-6"><div class="p-3 rounded-3 bg-white/10"><h6>Completion Rate</h6><h3>78%</h3></div></div>`;

  continueLearning.innerHTML = enrolledCourses.length ? enrolledCourses.map((course) => `
    <div class="d-flex justify-content-between align-items-center border-bottom border-white/10 py-3">
      <div>
        <h6 class="mb-1">${course.title}</h6>
        <p class="small text-white-50 mb-0">Progress ${getProgress(course.id)}%</p>
      </div>
      <a href="learning.html" class="btn btn-brand btn-sm">Continue</a>
    </div>`).join('') : '<p class="text-white-50">Enroll in a course to begin learning.</p>';

  chart.innerHTML = '<div class="p-3 rounded-3 bg-white/10"><p class="mb-0">Weekly learning hours: 8.5</p><p class="mb-0">Learning streak: 14 days</p><p class="mb-0">Skill progress: 82%</p></div>';
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('overviewStats')) {
    initializeDashboard();
  }
});
