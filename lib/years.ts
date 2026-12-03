import { siteConfig } from "@/data/profile";

/** Completed years since January 2022. Safe to call from server components. */
export function getYearsOfExperience(now = new Date()): number {
  let years = now.getFullYear() - siteConfig.careerStartYear;
  if (now.getMonth() < siteConfig.careerStartMonthIndex) {
    years -= 1;
  }
  return Math.max(0, years);
}

export function formatYearsOfExperience(now = new Date()): string {
  return `${getYearsOfExperience(now)}+`;
}
