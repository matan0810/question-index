export interface UniversityGroup<T> {
  university: string;
  courses: T[];
}

/** Courses under their university, in the order each university first appears. */
export function byUniversity<T>(
  courses: readonly T[],
  university: (course: T) => string,
): UniversityGroup<T>[] {
  const groups = new Map<string, T[]>();
  for (const c of courses) {
    const name = university(c);
    const list = groups.get(name);
    if (list) list.push(c);
    else groups.set(name, [c]);
  }
  return [...groups].map(([name, list]) => ({ university: name, courses: list }));
}
