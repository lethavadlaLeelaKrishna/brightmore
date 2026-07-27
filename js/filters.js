function buildFilterOptions(courses) {
  const categories = ['All', ...new Set(courses.map((course) => course.category))];
  const levels = ['All', ...new Set(courses.map((course) => course.level))];
  const categoryFilter = document.getElementById('categoryFilter');
  const levelFilter = document.getElementById('levelFilter');

  if (categoryFilter) {
    categoryFilter.innerHTML = categories.map((category) => `<option value="${category}">${category}</option>`).join('');
  }
  if (levelFilter) {
    levelFilter.innerHTML = levels.map((level) => `<option value="${level}">${level}</option>`).join('');
  }
}

function applyFilters(courses, filters) {
  return courses.filter((course) => {
    const categoryMatch = !filters.category || filters.category === 'All' || course.category === filters.category;
    const levelMatch = !filters.level || filters.level === 'All' || course.level === filters.level;
    const ratingMatch = !filters.rating || course.rating >= Number(filters.rating);
    return categoryMatch && levelMatch && ratingMatch;
  });
}

function sortCourses(courses, sortValue) {
  const sorted = [...courses];
  switch (sortValue) {
    case 'popular':
      sorted.sort((a, b) => b.students - a.students);
      break;
    case 'rated':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'priceLow':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'priceHigh':
      sorted.sort((a, b) => b.price - a.price);
      break;
    default:
      break;
  }
  return sorted;
}
