export class ScheduleModel {
  month(year = 2026, monthIndex = 9) {
    const firstDay = new Date(year, monthIndex, 1);
    const days = new Date(year, monthIndex + 1, 0).getDate();
    const offset = (firstDay.getDay() + 6) % 7;
    return { year, monthIndex, days, offset };
  }
}
