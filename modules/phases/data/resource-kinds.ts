import type { Resource } from "@/modules/roadmap/types";

export const resourceKindLabel: Record<Resource["kind"], string> = {
  docs: "Docs",
  course: "Course",
  video: "Video",
  book: "Book",
  tool: "Tool",
};
