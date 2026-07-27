const courseLessonData = {
  title: 'Full Stack Web Development',
  modules: [
    {
      title: 'Module 1: Foundations',
      lessons: [
        { title: 'Welcome to the Course', description: 'Get oriented with the curriculum and learning path.', duration: '12 min', video: 'https://www.youtube.com/embed/aqvDTCpNsVA' },
        { title: 'HTML & CSS Basics', description: 'Build the first layer of responsive web pages.', duration: '18 min', video: 'https://www.youtube.com/embed/UB1O30fR-EE' }
      ]
    },
    {
      title: 'Module 2: Frontend Development',
      lessons: [
        { title: 'React Components', description: 'Create reusable pieces of user interfaces.', duration: '24 min', video: 'https://www.youtube.com/embed/w7ejDZ8SWv8' }
      ]
    }
  ]
};

let currentLessonIndex = 0;
let completedLessons = [];

function renderLearningView() {
  const modulesList = document.getElementById('modulesList');
  const videoPlayer = document.getElementById('videoPlayer');
  const lessonTitle = document.getElementById('lessonTitle');
  const lessonDescription = document.getElementById('lessonDescription');
  const progressBar = document.getElementById('learningProgressBar');
  const progressText = document.getElementById('learningProgressText');
  const completeLessonButton = document.getElementById('completeLesson');
  const nextLessonButton = document.getElementById('nextLesson');
  const prevLessonButton = document.getElementById('prevLesson');

  if (!modulesList || !videoPlayer || !lessonTitle || !lessonDescription) return;

  const allLessons = courseLessonData.modules.flatMap((module) => module.lessons);
  const currentLesson = allLessons[currentLessonIndex];
  const progressPercent = Math.round((completedLessons.length / allLessons.length) * 100);

  modulesList.innerHTML = courseLessonData.modules.map((module) => `
    <div class="mb-3">
      <h6 class="fw-bold">${module.title}</h6>
      <ul class="list-unstyled mt-2">
        ${module.lessons.map((lesson, index) => `
          <li class="mb-2 p-2 rounded-3 ${allLessons.indexOf(lesson) === currentLessonIndex ? 'bg-white/10' : ''}">
            <button class="btn btn-link p-0 text-white text-start" onclick="selectLesson(${allLessons.indexOf(lesson)})">${lesson.title}</button>
          </li>`).join('')}
      </ul>
    </div>`).join('');

  videoPlayer.innerHTML = `<iframe class="w-100 h-100" src="${currentLesson.video}" title="${currentLesson.title}" allowfullscreen></iframe>`;
  lessonTitle.textContent = currentLesson.title;
  lessonDescription.textContent = `${currentLesson.description} • ${currentLesson.duration}`;
  progressBar.style.setProperty('--progress', `${progressPercent}%`);
  progressText.textContent = `${progressPercent}%`;

  completeLessonButton.onclick = () => {
    if (!completedLessons.includes(currentLessonIndex)) {
      completedLessons.push(currentLessonIndex);
      const nextProgress = Math.round(((completedLessons.length / allLessons.length) * 100));
      saveProgress('brightmore-course', nextProgress);
      showToast('Lesson completed', 'success');
      renderLearningView();
    }
  };

  prevLessonButton.onclick = () => {
    currentLessonIndex = currentLessonIndex === 0 ? allLessons.length - 1 : currentLessonIndex - 1;
    renderLearningView();
  };

  nextLessonButton.onclick = () => {
    currentLessonIndex = (currentLessonIndex + 1) % allLessons.length;
    renderLearningView();
  };
}

function selectLesson(index) {
  currentLessonIndex = index;
  renderLearningView();
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('modulesList')) {
    renderLearningView();
  }
});
