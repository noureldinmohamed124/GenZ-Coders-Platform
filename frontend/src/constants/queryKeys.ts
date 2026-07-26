export const QueryKeys = {
  Programs: ["programs"] as const,
  Courses: (programId: number) => ["courses", programId] as const,
};
