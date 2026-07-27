async function initializeCourseDetail() {
  const container = document.getElementById('courseDetailContent');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const courseId = params.get('id');
  if (!courseId) {
    container.innerHTML = '<div class="glass-card p-5 rounded-4">No course selected.</div>';
    return;
  }

  try {
    const courses = await fetchCourses();
    const course = getCourseById(courses, courseId);
    if (!course) {
      container.innerHTML = '<div class="glass-card p-5 rounded-4">Course not found.</div>';
      return;
    }

    container.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-8">
          <div class="glass-card p-4 rounded-4">
            <img src="${course.image}" alt="${course.title}" class="w-100 rounded-4 mb-4" style="height: 300px; object-fit: cover;" />
            <h1 class="fw-bold">${course.title}</h1>
            <p class="text-white-50">${course.description}</p>
            <div class="d-flex flex-wrap gap-3 mb-3">
              <span class="badge bg-white/10">⭐ ${course.rating}</span>
              <span class="badge bg-white/10">👥 ${course.students.toLocaleString()}</span>
              <span class="badge bg-white/10">${course.level}</span>
              <span class="badge bg-white/10">${course.duration}</span>
            </div>
            <h5 class="fw-bold mt-4">What you will learn</h5>
            <ul class="text-white-50">
              <li>Build modern projects from scratch</li>
              <li>Use industry tools confidently</li>
              <li>Apply practical skills in real scenarios</li>
            </ul>
            <h5 class="fw-bold mt-4">Curriculum</h5>
            <div class="accordion" id="curriculumAccordion">
              <div class="accordion-item bg-transparent border-light">
                <h2 class="accordion-header"><button class="accordion-button bg-transparent text-white" type="button" data-bs-toggle="collapse" data-bs-target="#moduleOne">Module 1: Introduction</button></h2>
                <div id="moduleOne" class="accordion-collapse collapse show" data-bs-parent="#curriculumAccordion">
                  <div class="accordion-body text-white-50">Lesson 1 • 12 min</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="glass-card p-4 rounded-4">
            <h4 class="fw-bold">${formatPrice(course.price)}</h4>
            <p class="text-white-50">Includes lessons, exercises, and practical project work.</p>
            <button class="btn btn-brand w-100 mb-3 enroll-btn" data-course-id="${course.id}">Enroll Now</button>
            <button class="btn btn-outline-light w-100 wishlist-btn" data-course-id="${course.id}">Add to Wishlist</button>
          </div>
        </div>
      </div>`;

    container.querySelector('.enroll-btn')?.addEventListener('click', () => {
      enrollCourse(course);
      showToast(`Enrolled in ${course.title}`, 'success');
    });

    container.querySelector('.wishlist-btn')?.addEventListener('click', () => {
      toggleWishlist(course.id);
      showToast('Wishlist updated', 'info');
    });
  } catch (error) {
    container.innerHTML = `<div class="glass-card p-5 rounded-4">${error.message}</div>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('courseDetailContent')) {
    initializeCourseDetail();
  }
});
