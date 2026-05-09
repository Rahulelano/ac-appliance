import acImg from "@/assets/service-ac.jpg";
import chimneyImg from "@/assets/service-chimney.jpg";
import fridgeImg from "@/assets/service-fridge.jpg";
import washingImg from "@/assets/service-washing.jpg";
import roImg from "@/assets/service-ro.jpg";
import tvImg from "@/assets/service-tv.jpg";

export type Service = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  image: string;
  brands: string[];
  benefits: string[];
  process: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  intro: string;
  details: string[];
};

const commonProcess = [
  { title: "Book Service", desc: "Call +91 7418897158 or fill the booking form to schedule a visit at your preferred time." },
  { title: "Technician Visit", desc: "Our certified, background-verified technician arrives at your doorstep, fully equipped." },
  { title: "Diagnosis & Quote", desc: "Free inspection followed by an upfront, transparent estimate with zero hidden charges." },
  { title: "Repair & Service", desc: "On-the-spot repair using genuine spare parts and industry-standard tools." },
  { title: "Quality Check", desc: "Thorough testing, cleaning and a 30 to 90 day service warranty for total peace of mind." },
];

export const services: Service[] = [
  {
    slug: "ac-service",
    name: "AC Service & Repair",
    short: "AC Service & Repair",
    tagline: "Same-day AC service, gas refill & installation by certified technicians.",
    image: acImg,
    brands: ["LG", "Samsung", "Daikin", "Voltas", "Blue Star", "Hitachi", "Carrier", "O General", "Lloyd", "Panasonic", "Mitsubishi", "Whirlpool"],
    benefits: [
      "Cooling restored on the same day in most cases",
      "Genuine spare parts with manufacturer warranty",
      "Free diagnosis with no visit charge on repair",
      "Eco-friendly R32 / R410A gas refilling",
      "Deep jet pump cleaning for healthier air",
      "Trained for window, split, cassette and tower ACs",
    ],
    intro:
      "Looking for fast, affordable AC service near you? Our Tamil Nadu-wide air conditioner repair team handles split AC, window AC, cassette AC and tower AC servicing for every major brand. From annual maintenance and gas top-up to compressor replacement, PCB repair and full installation, we deliver factory-grade workmanship at honest local rates.",
    details: [
      "Air conditioners work hard through Tamil Nadu's long summers, and even premium units lose 20-30% of their cooling power without yearly servicing. Dust-clogged filters, choked drain lines and leaking coils silently increase your power bill while quietly damaging the compressor — the most expensive part of any AC. A timely service every 6-9 months keeps cooling sharp, lowers electricity consumption and extends the life of your AC by 5-7 years.",
      "Our AC service includes deep cleaning of the indoor and outdoor units, jet-spray fin wash, anti-bacterial coil treatment, drain line flushing, fan and blower cleaning, gas pressure check, and full electrical inspection. If we find a fault, we explain the issue in plain language, share the exact spare-part cost upfront, and only proceed once you approve. No nasty surprises on the bill.",
      "We repair every common AC complaint: AC not cooling, water leakage from indoor unit, ice formation on coil, AC tripping the MCB, remote not working, foul smell from AC, loud noise from compressor, swing motor failure, sensor faults, PCB burnouts and gas leakage. For older units we also offer compressor replacement, copper pipe re-laying, capacitor replacement and complete reinstallation when you shift homes.",
      "We are also the trusted choice for new AC installation in Tamil Nadu — split, window, multi-split and cassette systems — with proper levelling, vacuumising, gas charging and stabilizer wiring. Every installation is done as per manufacturer specs, so your warranty stays fully intact.",
      "All work is backed by a written service warranty of 30 to 90 days depending on the job, and our technicians are uniformed, ID-card verified and trained to follow strict safety and hygiene protocols inside your home.",
    ],
    faqs: [
      { q: "How much does AC service cost in Tamil Nadu?", a: "Standard AC servicing starts at ₹449 for a single split AC. Gas refill, deep chemical wash and repairs are quoted only after free diagnosis." },
      { q: "Do you provide same-day AC repair?", a: "Yes. For service requests booked before 2 PM, we attempt same-day visits across all major Tamil Nadu cities." },
      { q: "Which AC brands do you repair?", a: "We service all major brands including LG, Samsung, Daikin, Voltas, Blue Star, Hitachi, Carrier, Lloyd, O General, Panasonic and more." },
      { q: "Is the AC service warranty included?", a: "Yes, every repair carries a 30 to 90 day service warranty. Spare parts also carry the manufacturer warranty." },
      { q: "Do you charge a visit fee?", a: "There is a small visit charge for diagnosis only. It is fully waived if you go ahead with the repair through us." },
    ],
    process: commonProcess,
  },
  {
    slug: "refrigerator-repair",
    name: "Refrigerator Repair",
    short: "Refrigerator Repair",
    tagline: "Single door, double door, side-by-side fridge repair at your doorstep.",
    image: fridgeImg,
    brands: ["LG", "Samsung", "Whirlpool", "Godrej", "Haier", "Bosch", "Panasonic", "Videocon", "Hitachi", "IFB"],
    benefits: [
      "Same-day cooling restoration",
      "Compressor, thermostat & PCB experts",
      "Genuine OEM spares with bill",
      "Repair for inverter & smart fridges",
      "No-frost, frost-free & convertible models",
      "Free pickup & drop for major repairs",
    ],
    intro:
      "A refrigerator that stops cooling can spoil thousands of rupees worth of food in a few hours. Our Tamil Nadu refrigerator repair service responds the same day for all major brands and model types — single door, double door, side-by-side, French door, mini bar fridges and commercial deep freezers.",
    details: [
      "Most fridge problems trace back to a handful of components: the compressor, thermostat, defrost timer, evaporator coil, condenser fan, door gasket or main control board. Our technicians carry a full diagnostic kit and the most-needed spares in their service van, which means a large share of complaints get fixed in a single visit.",
      "Common refrigerator issues we handle: fridge not cooling but freezer working, ice build-up at the back wall, water leakage at the bottom, fridge running continuously, loud humming or clicking sounds, door not sealing properly, lights not turning on, strange burning smell, control board errors, and the dreaded 'completely dead fridge' situation.",
      "For inverter and smart refrigerators (LG ThinQ, Samsung SmartThings, Whirlpool 6th sense and similar) we use brand-recommended diagnostic procedures and only fit certified spares so your warranty and smart features stay intact. For older 1-door models we also handle gas charging, capillary cleaning, and full cooling cycle restoration.",
      "Big jobs like compressor replacement or sealed-system repairs are usually completed in our workshop. For these we offer free pickup and drop within city limits, plus a written warranty of up to 6 months on the compressor and 30 days on labour. Smaller repairs are done on the spot at your home, with full clean-up after.",
      "We also offer annual maintenance contracts for households and small businesses that depend on constant cooling — restaurants, medical clinics, dairies, small retailers — with priority response and fixed-cost service plans.",
    ],
    faqs: [
      { q: "Why is my fridge not cooling but the light is on?", a: "Usually a faulty thermostat, defrost sensor, fan motor or low gas. Our technician will diagnose the exact cause for free before any repair." },
      { q: "Do you repair inverter and smart fridges?", a: "Yes, we handle LG inverter, Samsung Digital Inverter, Whirlpool intelliSense and other smart models with OEM-recommended procedures." },
      { q: "How long does compressor replacement take?", a: "Typically 24 to 48 hours including gas charging and leak testing. Free pickup and drop available within city limits." },
      { q: "Do you give warranty on fridge repair?", a: "Yes — 30 days on labour and up to 6 months on replaced compressor with proper bill." },
    ],
    process: commonProcess,
  },
  {
    slug: "washing-machine-repair",
    name: "Washing Machine Repair",
    short: "Washing Machine Repair",
    tagline: "Front load, top load & semi-automatic washing machine experts.",
    image: washingImg,
    brands: ["LG", "Samsung", "IFB", "Bosch", "Whirlpool", "Godrej", "Panasonic", "Haier", "Onida", "Videocon"],
    benefits: [
      "Front load & top load specialists",
      "Drum, motor & PCB repair experts",
      "Genuine spares with manufacturer warranty",
      "Fix for all error codes (E1-E9, OE, UE, LE)",
      "Drain pump & water inlet valve replacement",
      "On-site service for most repairs",
    ],
    intro:
      "Whether it is a fully-automatic front load, top load or semi-automatic washing machine, our Tamil Nadu repair team fixes vibration issues, drainage problems, error codes, motor failures and door lock faults the same day. We service every leading brand including LG, Samsung, IFB, Bosch, Whirlpool and Godrej.",
    details: [
      "A washing machine is one of the hardest-working appliances in any home. Hard water in many parts of Tamil Nadu accelerates scale build-up on the drum and heater, while voltage fluctuations slowly damage the PCB. Routine servicing every 8-12 months extends the life of the machine and prevents 80% of expensive breakdowns.",
      "We handle every common washing machine complaint: machine not starting, water not filling, water not draining, drum not spinning, excessive vibration, loud grinding noise, door not opening, error codes on the display, soap not dispensing, water leaking from the bottom, burning smell from the motor, and software / PCB issues on smart-connected models.",
      "Front load washers — especially LG, IFB and Bosch units — often need bearing replacement, drum spider replacement, pressure switch service and door interlock fixes. Our technicians are factory-trained on these specific procedures and carry the right tools to open, repair and reseal the drum without damaging the cabinet.",
      "Top load and semi-automatic models commonly need timer replacement, gear box service, agitator alignment, pump motor repair and capacitor replacement. We carry the most-needed spare parts in our van so most repairs are finished in a single visit.",
      "Every washing machine repair is followed by a full test wash, water inlet pressure check and balance test before we hand the machine back to you. Service warranty of 30 days on labour, plus the manufacturer warranty on any replaced part.",
    ],
    faqs: [
      { q: "Why is my front load washing machine vibrating excessively?", a: "Worn shock absorbers, bearing failure or a loose counterweight. Our technician will inspect and quote on the spot." },
      { q: "What does error code OE / UE / LE mean?", a: "OE = drainage problem, UE = unbalanced load, LE = motor lock. These are all repairable — usually within one visit." },
      { q: "Can you repair my washing machine at home?", a: "Yes, 90% of repairs are completed at your home. Major drum or chassis work may require pickup." },
      { q: "Is your repair warranty in writing?", a: "Yes — every repair comes with a written service receipt and 30-day labour warranty." },
    ],
    process: commonProcess,
  },
  {
    slug: "led-tv-repair",
    name: "LED TV Repair",
    short: "LED TV Repair",
    tagline: "LED, Smart TV & Android TV repair with screen, panel & motherboard experts.",
    image: tvImg,
    brands: ["Samsung", "LG", "Sony", "Mi", "Xiaomi", "TCL", "OnePlus", "Vu", "Panasonic", "Toshiba", "Realme", "Haier"],
    benefits: [
      "Display panel, backlight & T-Con board experts",
      "Smart TV, Android TV & WebOS repair",
      "HDMI, USB and power port replacement",
      "Original-grade spare parts",
      "On-site repair for most issues",
      "Free pickup & drop for panel work",
    ],
    intro:
      "Our specialist LED TV repair team in Tamil Nadu handles every fault — no display, half screen, vertical lines, no sound, HDMI issues, smart features not working, software updates and full motherboard / SMPS replacement — for all leading brands including Samsung, LG, Sony, Mi, TCL and OnePlus.",
    details: [
      "Modern LED and Smart TVs use sensitive electronics that are easily damaged by voltage spikes, lightning surges and humidity. The most common faults we see are SMPS power board failure (TV not turning on, just a clicking sound), backlight LED strip failure (sound but no picture), T-Con board failure (vertical / horizontal lines on screen) and motherboard failure (no boot, stuck on logo, software crashing).",
      "We carry SMPS boards, backlight strips, T-Con boards and remote controls for the most popular models, so a large share of repairs finish on the same visit. For panel-level work we offer free pickup and drop, and we always show the old defective part before fitting the new one — full transparency.",
      "Smart TV software issues — apps crashing, slow performance, Wi-Fi not connecting, Bluetooth pairing failures, Google Cast not working, YouTube / Netflix login problems — are usually fixed remotely or in a single visit through firmware update, factory reset and account reconfiguration. We never recommend a costly hardware repair when a software fix will solve the problem.",
      "Older LCD and CRT-replacement LED TVs are also serviced, including HDMI port replacement, USB port repair, audio amplifier IC replacement and IR sensor repair. We can usually keep a 5-8 year old TV running for years more at a fraction of the cost of replacement.",
      "All TV repairs come with a 30 to 90 day warranty. We use anti-static workmats and proper ESD-safe tools to ensure no further damage to delicate components.",
    ],
    faqs: [
      { q: "My TV has sound but no picture — is it repairable?", a: "Yes, this is almost always a backlight or T-Con board issue. Easily fixable in most models." },
      { q: "Do you repair Mi, OnePlus and TCL Smart TVs?", a: "Yes, we are experienced with every popular Android TV and Google TV brand." },
      { q: "Can a cracked LED panel be repaired?", a: "Cracked panels need full panel replacement. We will give you an honest quote vs the cost of a new TV so you can decide." },
      { q: "Do you offer warranty on TV repair?", a: "Yes, 30 to 90 day warranty depending on the part replaced." },
    ],
    process: commonProcess,
  },
  {
    slug: "water-purifier-service",
    name: "Water Purifier Service",
    short: "Water Purifier Service (RO/UV/UF)",
    tagline: "RO, UV & UF water purifier service, filter change & installation.",
    image: roImg,
    brands: ["Kent", "Aquaguard", "Pureit", "Livpure", "Blue Star", "AO Smith", "Havells", "LG", "Whirlpool", "Eureka Forbes"],
    benefits: [
      "Genuine RO membrane & filter replacement",
      "Service for all RO + UV + UF + TDS models",
      "Tank cleaning & sanitisation included",
      "TDS check & water quality report",
      "Wall-mount & under-sink installation",
      "AMC plans for households & offices",
    ],
    intro:
      "Our Tamil Nadu water purifier service team handles RO, UV, UF and Mineral RO purifiers from every brand — Kent, Aquaguard, Pureit, Livpure, Blue Star, AO Smith, Havells and more. From routine filter replacement to membrane change, motor repair, tank cleaning and full installation, we keep your drinking water 100% safe.",
    details: [
      "Tamil Nadu groundwater varies dramatically by district — coastal areas like Chennai, Cuddalore and Thoothukudi face high TDS and salinity, while regions like Coimbatore and Salem deal with hardness and iron. A purifier that is not serviced on time silently allows contaminants back into your drinking water, even though the indicator may still glow green.",
      "Our standard purifier service includes: pre-filter (sediment) replacement, carbon block change, RO membrane inspection, UV lamp check, post-carbon polish, storage tank cleaning and sanitisation, TDS measurement before and after, leak check and full system flush. You get a written water quality report at the end of every service.",
      "Common problems we fix: water not flowing, slow flow rate, TDS too high, water tasting bad or salty, water leakage from purifier, motor making noise, auto-flush not working, low pressure alarm, error codes on smart purifiers, and complete dead unit. For older units we also handle SMPS replacement, solenoid valve repair and float switch replacement.",
      "We supply only genuine, brand-original filters and membranes — never copy parts. For Kent, Aquaguard, Pureit and Livpure customers, we can also continue your AMC if your existing one has lapsed, often at a lower yearly cost than the manufacturer plan.",
      "New installation of wall-mount, under-the-counter and commercial RO systems is available with proper plumbing, drain line routing and electrical wiring — every installation as per manufacturer specs so your warranty stays intact.",
    ],
    faqs: [
      { q: "How often should I service my RO water purifier?", a: "Every 4 to 6 months for filter change, and every 12 months for the RO membrane in normal TDS areas." },
      { q: "Do you use genuine Kent / Aquaguard filters?", a: "Yes — only brand-original filters and membranes with bills, never duplicate parts." },
      { q: "What is the cost of an RO membrane?", a: "Depending on the model, between ₹1,200 and ₹2,500 for genuine 75-100 GPD membranes, with installation included." },
      { q: "Do you offer AMC plans?", a: "Yes — annual and 6-monthly plans are available for households, offices, schools and hospitals." },
    ],
    process: commonProcess,
  },
  {
    slug: "chimney-service",
    name: "Kitchen Chimney Service",
    short: "Kitchen Chimney Service",
    tagline: "Deep cleaning, motor service & installation for every chimney brand.",
    image: chimneyImg,
    brands: ["Faber", "Elica", "Hindware", "Kaff", "Glen", "Bosch", "Sunflame", "Prestige", "Pigeon", "Kutchina"],
    benefits: [
      "Deep degreasing of filter, motor & duct",
      "Auto-clean & filterless chimney experts",
      "Motor / blower replacement",
      "Suction power restored to factory level",
      "Fire-safe pipe routing & installation",
      "Full warranty on all spares fitted",
    ],
    intro:
      "Tamil Nadu kitchens cook with heavy oil and turmeric daily, which means kitchen chimneys clog faster here than almost anywhere else in India. Our chimney service team performs full degreasing, motor cleaning, baffle filter wash and auto-clean reset for every leading brand — Faber, Elica, Hindware, Kaff, Glen, Bosch and more.",
    details: [
      "A neglected chimney is more than just a noisy nuisance — heavy oil deposits inside the duct become a serious fire hazard, and a clogged motor draws far more electricity while sucking far less smoke. Most manufacturers recommend a deep service every 3-4 months in Indian cooking conditions, and our annual maintenance customers report dramatic improvements in suction power after the first deep clean.",
      "Our chimney deep service includes: removal and full degreasing of baffle / mesh / cassette filters, dismantling and degreasing of the impeller / blower wheel, motor cleaning and lubrication, oil collector tray cleaning, duct pipe inspection, auto-clean cycle reset, control panel test, gasket and seal check, and complete external polishing.",
      "Common issues we resolve: chimney suction power weak, oil dripping from chimney, chimney making loud noise, auto-clean not working, lights not turning on, chimney completely dead, control panel buttons unresponsive, foul smell from chimney and motor humming but not spinning. We carry replacement motors, capacitors and PCB control panels for most popular models.",
      "We also handle new chimney installation — wall-mount, island, built-in and downdraft — with proper duct routing, exhaust pipe sizing and electrical wiring. Filterless and auto-clean models need precise levelling for the auto-clean function to work correctly, and our installers are factory-trained on this exact procedure.",
      "Every service comes with a written 'before and after' suction reading where applicable, plus a 30-day service warranty. Spare parts carry the manufacturer warranty.",
    ],
    faqs: [
      { q: "How often should I service my kitchen chimney?", a: "Every 3 to 4 months for filter cleaning, and a deep motor service every 12 months." },
      { q: "Do you service auto-clean and filterless chimneys?", a: "Yes — we are experienced with every Faber, Elica, Hindware, Kaff and Glen auto-clean model." },
      { q: "How long does chimney deep service take?", a: "Approximately 60 to 90 minutes per chimney including motor degreasing." },
      { q: "Do you provide chimney installation?", a: "Yes — wall-mount, island and built-in chimneys with proper duct routing and electrical wiring." },
    ],
    process: commonProcess,
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
