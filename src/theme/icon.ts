import { colors } from "../theme/colors";

const ICON_BADGE_BG = "rgba(59, 130, 246, 0.10)"; // colors.accent @ 10%
const stroke = `stroke="${colors.accent}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"`;

function badge(svgInner: string, size = 44) {
  return `
    <div style="
      width:${size}px;
      height:${size}px;
      border-radius:${Math.round(size * 0.32)}px;
      background:${ICON_BADGE_BG};
      display:flex;
      align-items:center;
      justify-content:center;
    ">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${svgInner}
      </svg>
    </div>
  `;
}

function inline(svgInner: string, size = 16, strokeColor?: string) {
  const svg = strokeColor
    ? svgInner.replace(
        new RegExp(stroke.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
        `stroke="${strokeColor}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"`,
      )
    : svgInner;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:inline-block;vertical-align:middle;margin-right:6px;">${svg}</svg>`;
}

const rocketPath = `
  <path ${stroke} d="M12 15c3.5-2 5-5.5 5-9.5-4 0-7.5 1.5-9.5 5"/>
  <path ${stroke} d="M9.5 13.5 5 15l1.5-4.5"/>
  <path ${stroke} d="M7.5 16.5c-1.2.4-2 1.6-2.5 4 2.4-.5 3.6-1.3 4-2.5"/>
  <circle ${stroke} cx="14.5" cy="7.5" r="1.4"/>
`;

const boltPath = `<path ${stroke} d="M13 3 6 13h5l-1 8 7-10h-5l1-8Z"/>`;

const shieldPath = `
  <path ${stroke} d="M12 3.5 5 6v5.5c0 4.4 3 7.8 7 9 4-1.2 7-4.6 7-9V6l-7-2.5Z"/>
  <path ${stroke} d="m9.25 12 2 2 3.5-3.75"/>
`;

const chartPath = `
  <path ${stroke} d="M4 20V4"/>
  <path ${stroke} d="M4 20h16"/>
  <path ${stroke} d="M8 16v-4"/>
  <path ${stroke} d="M12.5 16V8"/>
  <path ${stroke} d="M17 16v-6.5"/>
`;

const buildingPath = `
  <path ${stroke} d="M5 21V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v16"/>
  <path ${stroke} d="M15 21V9a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v12"/>
  <path ${stroke} d="M8.5 7.5h.01M11 7.5h.01M8.5 10.5h.01M11 10.5h.01M8.5 13.5h.01M11 13.5h.01"/>
  <path ${stroke} d="M3 21h18"/>
`;

const personPath = `
  <circle ${stroke} cx="12" cy="8" r="3.25"/>
  <path ${stroke} d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/>
`;

const clockPath = `
  <circle ${stroke} cx="12" cy="12" r="8"/>
  <path ${stroke} d="M12 8v4l2.5 2"/>
`;

const checkPath = `
  <circle ${stroke} cx="12" cy="12" r="8"/>
  <path ${stroke} d="M8.5 12.25l2.4 2.4 4.6-5"/>
`;

const starPath = `
  <path ${stroke} d="M12 4.5l2.1 4.4 4.8.7-3.5 3.4.8 4.8-4.2-2.3-4.2 2.3.8-4.8-3.5-3.4 4.8-.7L12 4.5Z"/>
`;

const boxPath = `
  <path ${stroke} d="M3.5 8.5 12 4l8.5 4.5v8L12 21l-8.5-4.5v-8Z"/>
  <path ${stroke} d="M3.5 8.5 12 13l8.5-4.5"/>
  <path ${stroke} d="M12 13v8"/>
`;

const calendarPath = `
  <rect ${stroke} x="4" y="5.5" width="16" height="15" rx="2"/>
  <path ${stroke} d="M8 3.5v4"/>
  <path ${stroke} d="M16 3.5v4"/>
  <path ${stroke} d="M4 10h16"/>
`;

const creditCardPath = `
  <rect ${stroke} x="3" y="6" width="18" height="13" rx="2"/>
  <path ${stroke} d="M3 10.5h18"/>
  <path ${stroke} d="M7 15h4"/>
`;

const bankPath = `
  <path ${stroke} d="M4 10.5 12 5l8 5.5"/>
  <path ${stroke} d="M5 10.5V19"/>
  <path ${stroke} d="M9 10.5V19"/>
  <path ${stroke} d="M15 10.5V19"/>
  <path ${stroke} d="M19 10.5V19"/>
  <path ${stroke} d="M3.5 19h17"/>
  <path ${stroke} d="M3.5 21.5h17"/>
`;

const copyPath = `
  <rect ${stroke} x="8" y="8" width="12" height="12" rx="2"/>
  <path ${stroke} d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>
`;

export const icons = {
  rocket: badge(rocketPath),
  bolt: badge(boltPath),
  shield: badge(shieldPath),
  chart: badge(chartPath),
  building: badge(buildingPath),
  person: badge(personPath),
  clock: badge(clockPath),
  check: badge(checkPath),
  star: badge(starPath),
  box: badge(boxPath),
  calendar: badge(calendarPath),
  creditCard: badge(creditCardPath),
  bank: badge(bankPath),
  copy: badge(copyPath),
};

export const inlineIcons = {
  rocket: inline(rocketPath),
  bolt: inline(boltPath),
  shield: inline(shieldPath),
  chart: inline(chartPath),
  building: inline(buildingPath),
  person: inline(personPath),
  clock: inline(clockPath),
  check: inline(checkPath, 16, colors.success),
  star: inline(starPath),
  box: inline(boxPath),
  calendar: inline(calendarPath),
  creditCard: inline(creditCardPath),
  bank: inline(bankPath),
  copy: inline(copyPath),
};

export type IconName = keyof typeof icons;
