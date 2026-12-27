import type { CourseDefinition } from '../engine/types';
import { course1 } from './course1';
import { course2 } from './course2';
import { course3a } from './course3a';
import { course3b } from './course3b';
import { course4 } from './course4';
import { course6a } from './course6a';
import { course6b } from './course6b';
import { course6c } from './course6c';
import { course7 } from './course7';

/** AI 实战工坊全套 9 门交互式课件注册表 */
export const COURSES: CourseDefinition[] = [
  course1,
  course2,
  course3a,
  course3b,
  course4,
  course6a,
  course6b,
  course6c,
  course7,
];

/** 按课程 ID 获取对应课程定义 */
export function getCourseById(id: string): CourseDefinition | undefined {
  return COURSES.find((course) => course.id === id);
}
