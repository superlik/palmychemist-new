import type { Pharmacy } from "../data/pharmacies";

export function isCurrentlyOpen(pharmacy: Pharmacy): boolean {
  const now = new Date();
  const day = now.getDay();
  const hours = now.getHours() + now.getMinutes() / 60;
  
  // Sunday (0) and Saturday (6) - closed for most, open Saturday morning for Gimbletts
  if (day === 0) return false;
  if (day === 6 && pharmacy.slug !== "gimbletts") return false;
  
  // Weekdays
  const times = pharmacy.openingTimes[0];
  if (!times) return false;
  
  return hours >= times.start && hours < times.end;
}

export function getNextOpening(pharmacy: Pharmacy): string {
  const now = new Date();
  const day = now.getDay();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  
  // If before opening on a weekday
  if (day >= 1 && day <= 5) {
    const openTime = pharmacy.openingTimes[0]?.start || 9;
    if (hours < openTime) {
      const h = Math.floor(openTime);
      const m = Math.round((openTime - h) * 60);
      return `opens at ${h}:${m.toString().padStart(2, "0")}`;
    }
  }
  
  // If it's Sunday or Saturday (for most pharmacies)
  if (day === 0 || (day === 6 && pharmacy.slug !== "gimbletts")) {
    return "opens Monday at 9:00am";
  }
  
  // For Gimbletts on Saturday before noon
  if (day === 6 && pharmacy.slug === "gimbletts" && hours < 9.5) {
    return "opens at 9:30am";
  }
  
  // Default to next weekday
  return "opens Monday at 9:00am";
}
