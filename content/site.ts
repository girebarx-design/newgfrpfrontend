// All site copy and verified machinery specifications.

export const HERO = {
  eyebrow: "Composite Tech · Official India Partner · Pithampur, MP",
  title: "GFRP & FRP Rebar Production Lines",
  titleQuiet: "in India",
  sub: "The machine invoice is 10% of your plant budget. Power draw, line speed, and scrap decide the other 90%. We run Composite Tech lines at our own factory in Pithampur before we ever sold one.",
};

export const FACTS = [
  { value: "40+", label: "Countries operating lines" },
  { value: "₹5–10/kg", label: "CT conversion cost" },
  { value: "4 to 6 Bars", label: "Pulled simultaneously" },
  { value: "IS 18256", label: "Compliance standard" },
];

export const COUNTRIES_NOTE =
  "Composite Tech has production lines running in over 40 countries, including the USA, Spain and Mexico.";

export const HOME_ROWS = [
  {
    label: "Our bias",
    title: "We run the line we sell, six days a week",
    body: "When a line stops in Pithampur, our own rebar production stops. You get verified plant economics, not an equipment broker's pitch.",
  },
  {
    label: "Before buying",
    title: "Seventeen checks for any line, ours included",
    body: "Power meter draw, startup scrap weight, heater recovery at 250 °C, and puller slippage checks you can run before wiring an advance.",
  },
  {
    label: "Verify us",
    title: "Ring the factory in Moldova yourself",
    body: "Composite Tech's direct Moldova phone numbers and our Pithampur trial booking are open on the Visit page.",
  },
];

export const LINE_COMPARISON = [
  {
    param: "Strands running at once",
    cheap: "1 or 2 bars",
    ct: "4 to 6 bars (CT4 / CT6)",
  },
  {
    param: "Sustained output (12 mm)",
    cheap: "18–24 kg/hr",
    ct: "80–150 kg/hr",
  },
  {
    param: "Conversion cost (excl. raw material)",
    cheap: "₹25–₹35+ / kg",
    ct: "₹5–₹10 / kg",
  },
  {
    param: "Power efficiency",
    cheap: "Uninsulated heaters + bypass hydraulics",
    ct: "IR booster + insulated zones + servo drives",
  },
  {
    param: "Thermal curing & IS 18256",
    cheap: "Exposed band heaters; core under-cure risk",
    ct: "IR booster + insulated heating; >95% cure",
  },
  {
    param: "Pulling mechanism",
    cheap: "Point rollers (slip on multi-bar)",
    ct: "Synchronized caterpillar track puller",
  },
  {
    param: "Target buyers",
    cheap: "Local uncertified agro stakes",
    ct: "Highways, metro rail, precast & structural jobs",
  },
] as const;

export const FAILURE_MODES = [
  {
    num: "01",
    title: "The 3-minute die plug",
    body: "Pultrusion cannot pause for 15 minutes. If a cheap roller slips or roving wraps, wet resin inside a heated die crosslinks solid. Half an 8-hour shift goes into cooling, clearing, polishing, and re-stringing 60 roving ends.",
  },
  {
    num: "02",
    title: "Excessive annual electricity drain",
    body: "Uninsulated heaters radiate heat into shed air while continuously pressurized hydraulic packs draw constant base load, burning 2x to 3x higher power per kg than insulated servo-pulled lines.",
  },
  {
    num: "03",
    title: "100% dead-loss composite scrap",
    body: "Uncalibrated heaters leave soft cores (Tg below 100 °C) and dry voids that fail IS 18256 alkali retention. Unlike steel, cured GFRP scrap cannot be melted and re-rolled.",
  },
  {
    num: "04",
    title: "Zero process support after delivery",
    body: "Machinery fabricators copying frame photos have never run a rebar plant. When ambient humidity triggers voids or rib delamination, you troubleshoot alone at raw-material expense.",
  },
] as const;

export const HOME_FAQS = [
  {
    q: "Why do Composite Tech lines cost roughly double Indian or Chinese budget machines?",
    a: "A ₹18–25 lakh 1 or 2 strand machine limits 12 mm output to roughly 20 kg/hr while drawing fixed shed, operator, and HT power overheads, pushing conversion cost above ₹25–35/kg. A 4 or 6 strand Composite Tech line shares the same shed and crew across 4x to 6x output, keeping total conversion cost between ₹5 and ₹10 per kg and recovering the capex difference in months.",
  },
  {
    q: "Can a Composite Tech line meet BIS IS 18256:2023 requirements?",
    a: "Yes. Multi-zone heated curing with IR booster reaches >95% degree of cure and >100 °C Tg across heavy bar diameters, paired with staged impregnation and synchronized helical ribbing to pass IS 18256 tensile modulus (>50 GPa) and alkaline retention (>80%) benchmarks when run with structural epoxy or vinyl ester resin.",
  },
  {
    q: "How much total investment and shed space does a plant in India require?",
    a: "Plan 32 metres clear linear length inside a 4,000–6,000 sq ft industrial shed, 60–80 kVA three-phase HT sanction, an in-house QC testing lab for BIS audits, and 30 days of roving and resin working capital. Total viable project capitalization typically sits between ₹1.35 Cr and ₹1.65 Cr.",
  },
  {
    q: "Can I see a Composite Tech line running before buying?",
    a: "Yes. Credific Ventures operates a CT6 production line commercially in Sector 3, Pithampur (near Indore Airport, MP). Prospective plant owners can book a four-hour continuous run, bring a stopwatch and weighing scale, check electricity meter readings, and measure startup scrap directly on the shop floor.",
  },
] as const;

export const MACHINES = [
  {
    slug: "ct2",
    name: "CT2",
    kind: "straight" as const,
    seoTitle: "Composite Tech CT2 GFRP & FRP Rebar Machine (2-Bar Pultrusion Line)",
    role: "Straight rebar · two bars simultaneously",
    blurb: "The entry production line engineered to Composite Tech curing and puller standards. Compact footprint for regional plants starting with core diameters before scaling.",
    img: "/img/line-overview.jpg",
    imgAlt: "Composite Tech multi-zone pultrusion line full 3D layout from creel to winder",
    imgCap: "Full line layout · creel to dual winders",
    specs: [["2", "Bars at once"], ["3–20 mm", "Diameter range"], ["3-phase", "Industrial supply"], ["Caterpillar", "Haul-off puller"]],
  },
  {
    slug: "ct4",
    name: "CT4",
    kind: "straight" as const,
    seoTitle: "Composite Tech CT4 GFRP & FRP Rebar Machine (4-Bar Pultrusion Line)",
    role: "Straight rebar · four bars simultaneously",
    blurb: "The standard commercial configuration for private construction supply and highway barrier contracts, balancing capex against 80–95 kg/hr conversion efficiency.",
    img: "/img/line-pithampur-clean.jpg",
    imgAlt: "Composite Tech multi-strand GFRP rebar pultrusion line installed in Pithampur",
    imgCap: "Composite Tech straight-rebar pultrusion section",
    specs: [["4", "Bars at once"], ["3–20 mm", "Diameter range"], ["31.5 × 5.2 × 2.5 m", "Footprint L×W×H"], ["Caterpillar", "Haul-off puller"]],
  },
  {
    slug: "ct6",
    name: "CT6",
    kind: "straight" as const,
    seoTitle: "Composite Tech CT6 GFRP & FRP Rebar Machine (6-Bar Industrial Line)",
    role: "Straight rebar · six bars simultaneously",
    blurb: "The industrial flagship operating at our own Pithampur plant. Pulls six parallel bars inside the CT4 footprint to hold conversion cost between ₹5 and ₹10 per kg.",
    img: "/img/control-panel.jpg",
    imgAlt: "Powtran VFD drive readout panel on the Composite Tech CT6 line at Pithampur",
    imgCap: "Drive readout · Pithampur shop floor",
    specs: [["6", "Bars at once"], ["3–20 mm", "Diameter range"], ["35 kW", "Connected power"], ["380 V", "3-phase supply"]],
  },
  {
    slug: "bent",
    name: "CNC bent",
    kind: "bent" as const,
    seoTitle: "Composite Tech CNC Bent GFRP Stirrup & Hook Making Machine",
    role: "Bent elements · stirrups, hooks & shear links",
    blurb: "Dedicated CNC thermoforming line for factory-bent stirrups, U-bars, and L-hooks. Cured GFRP cannot be cold-bent on site, creating the highest-margin product tier.",
    img: "/img/store.jpg",
    imgAlt: "Coiled and formed GFRP reinforcement elements manufactured on Composite Tech lines",
    imgCap: "Structural epoxy GFRP elements ready for dispatch",
    specs: [["6–16 mm", "Diameter range"], ["CNC", "Bending control"], ["Programmable", "Shape memory"], ["Dedicated line", "Not an attachment"]],
  },
  {
    slug: "mesh",
    name: "CT1M / CT2M",
    kind: "mesh" as const,
    seoTitle: "Composite Tech CT1M & CT2M GFRP Reinforcing Mesh Production Line",
    role: "Mesh · continuous cross-wire bonded grid",
    blurb: "Automated continuous GFRP mesh production line with synchronized transverse wire feeding and thermal node curing for industrial floors, precast, and shotcrete.",
    img: "/img/composite-tech-production-line.jpg",
    imgAlt: "Composite Tech GFRP reinforcing mesh production roll emerging from line",
    imgCap: "Welded/bonded GFRP reinforcing mesh roll · Composite Tech",
    specs: [["1 or 2", "Mesh widths"], ["Programmable", "Grid spacing"], ["Roll or sheet", "Output form"], ["Dedicated line", "Not an attachment"]],
  },
] as const;

export const STATIONS = [
  ["01", "Creel", "Roving feeds from tensioned racks at the back of the line. Consistent tension prevents twist voids and holds cross-section tolerance."],
  ["02", "Roving preheater", "Drives moisture off glass roving before impregnation. Residual moisture turns into microscopic voids that fail alkali tests."],
  ["03", "Impregnation module", "Multi-stage resin wetting ensures every filament is coated with minimal air entrapment and tight fibre-resin ratio."],
  ["04", "Twisting and ribbing", "Helical wrap and profile applied prior to cure, electronically synced to pulling speed so rib pitch never drifts across speed changes."],
  ["05", "IR booster heater", "Short-wave infrared heats the bar from the glass core outward before surface gelation traps volatiles."],
  ["06", "Stationary curing zones", "Multi-zone heated sections holding steady 250 °C+ profiles across continuous shifts so core cure meets IS 18256 Tg requirements."],
  ["07", "Air & water cooling", "Controlled two-stage cooling sets external geometry without locking internal thermal stress into thick bars."],
  ["08", "Caterpillar puller", "Continuous flat-track clamping distributes grip uniformly across multiple bars, eliminating point slippage and surface scoring."],
  ["09", "Flying cut-off & winder", "Automatic length cutting for straight bars and compact dual coiling for 4–12 mm sizes to cut freight volume per truck."],
] as const;

export const BENT_STATIONS = [
  ["01", "Creel feed", "Unwinds continuous glass roving under controlled tension suited for tight-radius bending deformation."],
  ["02", "Roving preheater", "Removes surface moisture from fibres prior to resin contact so bent corners retain core strength."],
  ["03", "Resin bath", "Thorough epoxy or vinyl ester impregnation engineered for controlled gel viscosity during shaping."],
  ["04", "Linear haul-off & balance", "Meters wetted composite strand cleanly through weight-balancing guides ahead of forming."],
  ["05", "CNC bending station", "Programmable pin and table actuators form uncured wet rod into stirrups, L-hooks, and closed rectangles to drawing."],
  ["06", "Shape-retention curing", "Controlled heating chamber cures the bent profile without opening the corner radius or delaminating outer fibres."],
  ["07", "Automated trim & unload", "Trims tail ends cleanly and ejects finished stirrup batches ready for bar-bending schedules."],
] as const;

export const MESH_STATIONS = [
  ["01", "Multi-tier creel & dryer", "Feeds longitudinal rovings simultaneously across the working sheet width through moisture-removal heaters."],
  ["02", "Longitudinal impregnation", "Coats parallel longitudinal strands evenly with resin before matrix cross-linking begins."],
  ["03", "Transverse cross-wire feeder", "Feeds wetted perpendicular strands across the longitudinal web at programmable grid apertures (50 to 200 mm)."],
  ["04", "Thermal node pressing", "Presses intersecting uncured longitudinal and transverse strands together so nodes cure as one structural joint."],
  ["05", "Infrared & heated curing", "Sustainably cures both sheet webs and node intersections past 95% degree of cure without distortion."],
  ["06", "Cooling & flat caterpillar haul", "Maintains grid squareness and tight aperture tolerance across wide mesh mats without edge skew."],
  ["07", "Coiler or flat sheet shear", "Coils light floor mesh onto compact mandrels or shears thick structural precast panels to project length."],
] as const;

export const MATERIALS_NOTE =
  "Composite Tech lines run E-CR or E-glass roving (and basalt or carbon fibre) with structural epoxy, vinyl ester, or polyester resin systems.";

export const AUDIT_INTRO =
  "Three questions about you first. They decide how strict the rest of this needs to be.";

export const BUYER_CHECKS = [
  ["Cheapest possible start, or a setup built to grow", "One buys a machine. The other buys a viable plant. They are not the same purchase."],
  ["A brand that passes tenders, or generic rod", "Civil contractors demand NABL/BIS compliance before releasing retention money."],
  ["Do you intend to export, ever", "Export buyers audit cure, Tg, and lot scatter tightly. Build for those specs on day one."],
] as const;

export const AUDIT = [
  { group: "See it working", items: [
    ["Insist on a working production line, not a demo unit", "A short idle demonstration proves motors turn on. Watching real rebar run proves stability."],
    ["Watch production speed live for at least 30 minutes", "Time continuous multi-bar production at 12 mm or 16 mm, not a burst on thin 4 mm wire."],
    ["Time the cold start of the line", "Shift time lost heating up and stabilizing scrap comes straight out of your monthly margin."],
    ["Weigh scrap at startup and steady state", "Both numbers, on a floor scale in front of you. Cured composite scrap cannot be recycled."],
  ]},
  { group: "How the line is built", items: [
    ["Verify a dedicated roving preheater", "Moisture on glass roving before resin impregnation creates hidden internal voids."],
    ["Check temperature stability under load", "Not whether heaters briefly touch 250 °C empty, whether they hold it when wet bars draw heat."],
    ["Confirm core cure at rated speed", "Thick 12–20 mm bars cure last at the core. Check Tg and DSC cure results on bar pulled fast."],
    ["Automated length cutter vs tape measure", "Manual cutting produces length variation customers reject on construction sites."],
    ["Rib pitch synced to line speed", "Unsynced winding heads force operators to re-adjust pitch manually every speed change."],
    ["Independent multi-zone heating controllers", "Closed-loop zones handle exothermic spikes instead of blistering bar surfaces."],
  ]},
  { group: "What it costs to run", items: [
    ["Measure kWh/kg on the electric meter", "A 10 kW efficiency gap equals roughly ₹8–10 lakh annually in HT industrial electricity bills."],
    ["Inspect multi-bar puller slippage", "Point rollers slip when running 4 or 6 bars side by side, destroying rib pitch and surface."],
    ["Ask puller pad replacement life in writing", "Consumable polyurethane rollers or dies dictate maintenance stoppages."],
    ["Check coiled freight volume", "Compact automatic winders cut transport volume per tonne versus bulky oversized spools."],
    ["Calculate loaded conversion cost per kg", "Add shed rent, HT demand, labour, interest, and depreciation divided by real monthly kg."],
  ]},
  { group: "Who you are buying from", items: [
    ["Test bar tensile strength from the run you watched", "Specify IS 18256 anchored grips (ASTM D7205) on bars pulled during your visit."],
    ["Confirm factory manufacturing experience", "Ask which commercial rebar factory the supplier operates daily to validate process recipes."],
  ]},
] as const;

export const START = [
  ["Land and shed", "About 32 metres of unobstructed length for the line, plus storage for glass pallets and coils (4,000–6,000 sq ft total)."],
  ["Sanctioned power", "60–80 kVA three-phase industrial connection. File the HT application early because utility sanctions take the longest."],
  ["Raw materials", "Direct-draw E-CR glass roving and structural epoxy (or polyester for non-structural agro). Resin choice dictates compliance."],
  ["Operating team", "Two trained operators per shift plus one QC lab technician. Full operator training is supplied with installation."],
  ["Testing laboratory", "In-house muffle furnace, 0.1 mg balance, shear fixture, and water bath setup for BIS CM/L (IS 18256) audits."],
  ["Working capital & timeline", "Plan 14–18 months from decision to commercial payback, backed by 30 days of raw-material buffer."],
] as const;

export const DRIVERS = [
  ["Cold start to saleable metre", "Measure exact minutes from switch-on to the first meter you can invoice, multiplied across every shift."],
  ["Startup scrap weight", "Weighed directly on a digital scale. Scrap consumes ₹105/kg raw material plus disposal fees."],
  ["Diameter changeover time", "Multiply minutes lost switching dies and tensioners by monthly order size changes."],
  ["Steady-state scrap rate", "Track continuous split-strand and rib breaks across 4-hour runs, not 10-minute bursts."],
  ["Electricity per kilogram", "Read actual kWh/kg at the feeder panel rather than brochure heater wattage ratings."],
  ["Labour heads per shift", "Count positions requiring constant operator intervention; automated winders and cutters eliminate idle hands."],
] as const;

export const VISIT = [
  ["Where", "Pithampur, Madhya Pradesh", "35 minutes from Indore Airport. Bring a stopwatch, vernier caliper, and a weighing scale."],
  ["What you see", "Four hours of continuous production", "Commercial running diameters on our CT6 line, live power meter readouts, and finished coils."],
] as const;

export const CT_CONTACT = [
  ["India · GFRP India", "+91 95300 13034"],
  ["India · email", "partner@gfrpindia.com"],
  ["Moldova · Composite-Tech", "+373 60 400 669"],
  ["Moldova · WhatsApp", "+373 61 010 889"],
  ["Moldova · email", "info@composite-tech.com"],
  ["Moldova · address", "Chișinău, str. Eugen Coca 41g"],
] as const;

export const OUR_ADDRESS = [
  "GFRP India — Credific Ventures Private Limited",
  "Plot 8B & 8C, Sector 3, Pithampur",
  "Dhar district, Madhya Pradesh 454775",
  "partner@gfrpindia.com · +91 95300 13034",
];

export const OUR_COORDS = { lat: 22.620868440974593, lng: 75.60417733762182 };

export const DISCLOSURE =
  "GFRP India is operated by Credific Ventures Private Limited (Pithampur, MP). We manufacture RebarX GFRP rebar and represent Composite Tech production lines in India. Credific Ventures is the machinery and bar manufacturer, not the project Engineer of Record (EOR). Independent structural design review applies for project use.";

export const BIAS =
  "We have a plain commercial bias: we want Indian manufacturers producing genuine structural GFRP rebar that passes IS 18256, not lookalike rod that discredits composite reinforcement across civil engineering sites. Setting up reliable multi-strand production lines grows the entire category for everyone.";
