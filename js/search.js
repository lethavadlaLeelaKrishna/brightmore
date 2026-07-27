function searchCourses(courses, query) {
  const normalized = query.toLowerCase();
  return courses.filter((course) => {
    return [course.title, course.category, course.instructor, course.description, ...(course.technologies || [])]
      .join(' ')
      .toLowerCase()
      .includes(normalized);
  });
}
