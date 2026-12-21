import { withReadDeadline } from './readDeadline';

// A cached course can be displayed before the server confirms membership.
// Only a successful, well-formed response can confirm or deny access.
export async function fetchDashboardCourses(getCourses) {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await withReadDeadline(getCourses({ timeout: 6000 }), 6500);
      if (!Array.isArray(response.data?.courses) ||
          response.data.courses.some(course => !course?.courseId)) {
        throw new Error('Invalid course list');
      }
      return response.data.courses;
    } catch (error) {
      const status = error.response?.status;
      if (attempt || (status && status < 500 && status !== 408 && status !== 429)) throw error;
      await new Promise(resolve => setTimeout(resolve, 400));
    }
  }
}
