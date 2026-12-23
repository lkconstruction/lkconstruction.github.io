// Single source of truth for the profile PDF and the website.
// Every value is taken from the SAIL-BSP Contract Award Letters / Work Completion Report photos in LK/.
window.LK = {
  firm: {
    name: "M/s L K Construction",
    proprietor: "Ganesh Singh",
    structure: "Proprietorship",
    msme: "Udyam-registered MSE (Micro – Services)",
    gem: "Registered on GeM",
    gstin: "22CORPS9994C3Z4",
    vendorCode: "1000058749 (Bhilai Steel Plant, SAIL)",
    address: "House No. 714, Street No. 08, Shanti Nagar, Supela, Bhilai, Durg, Chhattisgarh 490023",
    phone: "+91 94079 02194",
    phone2: "+91 87178 60687",
    email: "lkconstruction4@gmail.com",
  },
  // value in rupees; null = not legible on the copy we have.
  // doc: file name in site/docs (public copy, unchanged original) – leave out if no PDF yet.
  // rating: BSP Contractor Performance Evaluation, 5=Excellent 4=V.good 3=Good 2=Satisfactory 1=Poor,
  //         in the order of LK.ratingNames. recommended: "Yes" / null (left blank on the form).
  contracts: [
    { dept: "Water Management (WTP – Maroda)", work: "De-clogging of rapid sand gravity filters and de-sludging of coagulation tanks", po: "4270017530", awarded: "01.09.2025", period: "05.09.2025 – 04.08.2027", year: 2025, value: 4998357.03, status: "Ongoing", cat: "clean" },
    { dept: "Merchant Mill", work: "Technological cleaning and transport of scale, muck and scrap from tunnels, floors and building; sweeping", po: "4270017516", awarded: "16.08.2025", period: "01.11.2025 – 31.10.2027", year: 2025, value: 7457622.92, status: "Ongoing", cat: "clean", doc: "merchant-mill-4270017516.pdf" },
    { dept: "CAS & CWP", work: "Enabling in mechanical, electrical and planning jobs", po: "4270015490", awarded: "18.05.2024", period: "01.06.2024 – 31.05.2026", year: 2024, value: 6593765.92, executed: 7122021.52, status: "Completed", cat: "mech", doc: "cas-cwp-4270015490.pdf", completedOn: "31.05.2026", rating: [3,4,3,3,3,3,3,4], recommended: "Yes" },
    { dept: "Mechanical (MRD)", work: "Mechanical maintenance of EOT cranes", po: "4270014939", awarded: "09.01.2024", period: "24.01.2024 – 23.01.2027", year: 2024, value: 1935940.89, status: "Ongoing", cat: "mech", doc: "mrd-4270014939.pdf" },
    { dept: "Wagon Repair Shop (T&D)", work: "Assisting BSP staff in maintenance, overhauling, repairing, de-dusting and cleaning of wagons / plough cars; assistance in repair rooms, testing of units and material handling", po: "4270014588", awarded: "14.11.2023", period: "15.11.2023 – 14.11.2025", year: 2023, value: 5968359.72, status: "Completed", cat: "mech", doc: "wagon-repair-4270014588.pdf", completedOn: "30.11.2025", rating: [4,4,4,3,3,3,3,3], recommended: "Yes" },
    { dept: "Raw Material Plant-2 (RMP-2)", work: "Maintenance of various mechanical equipment", po: "4270014239", awarded: "16.08.2023", period: "01.09.2023 – 31.08.2024", year: 2023, value: 997860.38, status: "Completed", cat: "mech", doc: "rmp2-4270014239.pdf", completedOn: "24.09.2024", rating: [3,3,4,3,4,4,4,4], recommended: "Yes" },
    { dept: "Ore Handling Plant (OHP)", work: "Assistance in miscellaneous operational jobs during monsoon", po: "4270012314", awarded: "16.04.2022", period: "01.06.2022 – 30.11.2022", year: 2022, value: 1218799.44, status: "Completed", cat: "ops", doc: "ohp-4270012314.pdf", completedOn: "30.11.2022", rating: [3,2,2,3,3,3,3,3], recommended: null },
    { dept: "Raw Material Plant-II (RMP-II)", unit: "Raw Material Plant-2 (RMP-2)", work: "Cleaning and housekeeping of conveyor galleries of raw-material handling sections during monsoon", po: "4270009938", awarded: "09.07.2020", period: "15.07.2020 – 14.11.2020", year: 2020, value: 438768.00, status: "Completed", cat: "clean", doc: "rmp2-conveyor-4270009938.pdf", completedOn: "30.11.2020", rating: [3,3,3,4,3,3,3,3], recommended: "Yes" },
    { dept: "Nandini Mines (Rajhara)", work: "Housekeeping, cleaning and assistance in cooking jobs at the office building and canteen", po: "4270009683", awarded: "08.05.2020", period: "09.05.2020 – 08.05.2022", year: 2020, value: 2265883.50, status: "Completed", cat: "clean", doc: "nandini-mines-4270009683.pdf", completedOn: "08.05.2022", rating: [4,4,4,4,2,3,3,2], recommended: "Yes" },
    { dept: "Blast Furnaces", work: "Operational assistance jobs and other miscellaneous jobs at blast furnaces", po: "4270009134", awarded: "06.01.2020", period: "11.01.2020 – 10.01.2022", year: 2020, value: 11938967.50, executed: 12269663.43, status: "Completed", cat: "ops", doc: "bf-4270009134.pdf", completedOn: "30.06.2022", rating: [3,4,3,3,4,3,3,3], recommended: "Yes" },
    { dept: "CAS & CWP", work: "Various mechanical jobs and cleaning in CAS & CWP (compressor, cooler, strainer, filter and valve maintenance)", po: "4270008914", awarded: "22.11.2019", period: "23.11.2019 – 22.11.2021", year: 2019, value: 2229838.96, status: "Completed", cat: "mech", doc: "cas-cwp-4270008914.pdf", completedOn: "22.11.2021", rating: [4,3,3,3,3,3,4,4], recommended: "Yes" },
    { dept: "Wagon Repair Shop (T&D)", work: "Assisting in various miscellaneous jobs at the wagon repair shop: assisting BSP staff in maintenance, overhauling, repairing, de-dusting and cleaning of wagons / plough cars, testing of units and material handling", po: "4270008357", awarded: "27.09.2019", period: "15.10.2019 – 14.10.2021", year: 2019, value: 3934997.58, status: "Completed", cat: "mech", doc: "wagon-repair-4270008357.pdf", completedOn: "14.10.2021", rating: [4,3,4,4,4,4,4,4], recommended: "Yes" },
    { dept: "Blast Furnace No. 1 & 3", unit: "Blast Furnaces", work: "Operational assistance – cast house work: cast-house preparation, opening of cast, tapping of metal in ladles, slag disposal, housekeeping", po: "4270007556", awarded: "21.12.2018", period: "28.12.2018 – 27.12.2020", year: 2018, value: 3247514.50, status: "Completed", cat: "ops", doc: "bf-1-3-4270007556.pdf", docNote: "Award letter, schedule of work and BSP Work Completion Report", completedOn: "27.12.2020 (BSP Work Completion Report)" },
    { dept: "Sinter Plant-2", work: "Various maintenance jobs of mixing-bins area (dismantling, fabrication, erection and in-situ repair of structures, chutes, bunkers)", po: "4270007039", awarded: "11.06.2018", period: "12.06.2018 – 11.06.2019", year: 2018, value: 390365.04, status: "Completed", cat: "mech", doc: "sp2-4270007039.pdf", completedOn: "31.03.2019 (ahead of schedule)", rating: [5,5,5,5,5,5,5,5], recommended: null },
  ],
};

LK.ratingNames = ["Compliance of procedures before start", "Resource mobilisation", "Quality of supervision", "Safety consciousness", "Response to user complaints", "Promptness in completing work", "Quality of execution", "Payment of wages / CPF, labour-law compliance"];
LK.ratingWords = { 5: "Excellent", 4: "Very good", 3: "Good", 2: "Satisfactory", 1: "Poor" };

LK.fmtINR = function (v) {               // 4998357.03 -> "₹ 49.98 L", 11938967.5 -> "₹ 119.39 L" (always lakh)
  if (v == null) return "—";
  return "₹ " + (v / 1e5).toFixed(2) + " L";
};
LK.fmtFull = function (v) {
  if (v == null) return "—";
  return "₹ " + v.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};
LK.stats = function () {
  const c = LK.contracts, vals = c.filter(x => x.value != null);
  const total = vals.reduce((s, x) => s + x.value, 0);
  const ongoing = c.filter(x => x.status === "Ongoing");
  const byYear = {};
  vals.forEach(x => byYear[x.year] = (byYear[x.year] || 0) + x.value);
  return {
    count: c.length, total, largest: Math.max(...vals.map(x => x.value)),
    ongoingCount: ongoing.length, ongoingValue: ongoing.reduce((s, x) => s + x.value, 0),
    depts: new Set(c.map(x => x.unit || x.dept)).size,
    firstYear: Math.min(...c.map(x => x.year)), byYear,
  };
};

// Static SVG bar chart of awarded value per year (one series, navy, value labels on top).
LK.yearChart = function (opts) {
  const o = Object.assign({ w: 640, h: 240, ink: "#14213d", muted: "#6b7280", grid: "#e5e7eb", bar: "#14213d", accent: "#e8a01e" }, opts || {});
  const s = LK.stats(), years = [];
  for (let y = s.firstYear; y <= 2025; y++) years.push(y);
  const max = Math.max(...years.map(y => s.byYear[y] || 0));
  const pl = 8, pr = 8, pt = 28, pb = 28, iw = o.w - pl - pr, ih = o.h - pt - pb, bw = iw / years.length;
  let g = `<svg viewBox="0 0 ${o.w} ${o.h}" width="100%" role="img" aria-label="Contract value awarded by year">`;
  g += `<line x1="${pl}" x2="${o.w - pr}" y1="${pt + ih}" y2="${pt + ih}" stroke="${o.grid}" stroke-width="1"/>`;
  years.forEach((y, i) => {
    const v = s.byYear[y] || 0, bh = v ? Math.max(3, ih * v / max) : 0;
    const x = pl + i * bw + bw * 0.22, w = bw * 0.56, top = pt + ih - bh;
    if (v) {
      const r = Math.min(4, w / 2);
      g += `<path class="bar" data-year="${y}" data-val="${v}" d="M${x},${pt + ih} V${top + r} Q${x},${top} ${x + r},${top} H${x + w - r} Q${x + w},${top} ${x + w},${top + r} V${pt + ih} Z" fill="${y === 2025 ? o.accent : o.bar}"><title>${y}: ${LK.fmtINR(v)}</title></path>`;
      g += `<text x="${x + w / 2}" y="${top - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${o.ink}">${LK.fmtINR(v).replace("₹ ", "₹")}</text>`;
    } else {
      g += `<text x="${x + w / 2}" y="${pt + ih - 8}" text-anchor="middle" font-size="11" fill="${o.muted}">–</text>`;
    }
    g += `<text x="${x + w / 2}" y="${o.h - 8}" text-anchor="middle" font-size="12" fill="${o.muted}">${y}</text>`;
  });
  return g + "</svg>";
};
