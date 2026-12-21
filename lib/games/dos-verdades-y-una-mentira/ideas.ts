import { IDEA_THEMES, IDEAS, type Idea, type IdeaTheme } from "./data/ideas";

/** Ideas of one theme, or the whole bank. */
export function ideaPool(theme?: IdeaTheme): Idea[] {
  return theme ? IDEAS.filter(idea => idea.tema === theme) : IDEAS.slice();
}
export function ideaThemeLabel(theme: IdeaTheme): string {
  return IDEA_THEMES.find(candidate => candidate.id === theme)!.label;
}
