// ============================================================
//  EcoMetrics PRO — Full Application Logic
//  Light Professional Theme version
// ============================================================

// ── i18n Translations ────────────────────────────────────────
const LANG = {
    en: {
        'app.badge': 'INDIA STD', 'app.subtitle': 'Real-Time Enterprise Carbon Footprint Tracker',
        'btn.download': 'Download Report', 'btn.pdf': 'PDF Report', 'btn.excel': 'Excel / CSV Data',
        'panel.input.title': 'Enterprise Inputs', 'panel.input.desc': 'Set your monthly consumption to see live analytics.',
        'input.industry': 'Industry Sector', 'input.region': 'Indian Zone', 'input.power': 'Power Source',
        'input.electricity': 'Monthly Electricity', 'input.gas': 'Natural Gas', 'input.petrol': 'Industrial Petrol',
        'input.diesel': 'Diesel Fuel', 'input.coal': 'Solid Coal', 'input.fleet': 'Fleet Mileage', 'input.waste': 'Solid Waste',
        'wallet.title': 'Eco-Credits Earned', 'wallet.btn': 'Redeem Rewards',
        'wallet.hint': 'Stay under 8,000 tCO₂e to earn credits.',
        'kpi.carbon': 'Gross Carbon Output', 'kpi.liability': 'Est. Carbon Liability', 'kpi.liability.sub': 'Annualized market avg',
        'kpi.trees': 'Trees to Neutralize', 'kpi.trees.sub': 'Annual ecological offset',
        'chart.breakdown': 'Emission Source Breakdown', 'chart.scope': 'Scope 1, 2 & 3 Analysis',
        'chart.benchmark': 'vs. Industry Benchmark', 'chart.projection': '5-Year Pathway Tracker',
        'explain.breakdown.title': 'What does this show?', 'explain.scope.title': 'What are Scopes?',
        'explain.benchmark.title': 'How to read this?', 'explain.projection.title': 'What is this projecting?',
        'explain.breakdown': 'Each slice shows what % of your total carbon comes from that source. The biggest slice = your biggest opportunity to cut costs.',
        'explain.scope': '<b>Scope 1</b> = Fuels you burn directly. <b>Scope 2</b> = Grid electricity bought. <b>Scope 3</b> = Indirect emissions (fleet, waste). Required under GHG Protocol.',
        'explain.benchmark': 'The <b style="color:#1B7F4A">green shape</b> is your mix. The <b style="color:#B45309">amber dashed</b> is industry average. Extending beyond amber = exceeding peers.',
        'explain.projection': 'The <b style="color:#C0392B">red line</b> = Business-As-Usual (+5%/yr). The <b style="color:#1B7F4A">green dashed</b> = your Net-Zero path if you act on recommendations.',
        'tips.title': 'Actionable Insights & Recommendations',
    },
    hi: {
        'app.badge': 'भारत मानक', 'app.subtitle': 'रियल-टाइम कार्बन फुटप्रिंट ट्रैकर',
        'btn.download': 'रिपोर्ट डाउनलोड', 'btn.pdf': 'PDF रिपोर्ट', 'btn.excel': 'Excel / CSV डेटा',
        'panel.input.title': 'उद्यम इनपुट', 'panel.input.desc': 'लाइव अनालिटिक्स देखने के लिए मासिक खपत दर्ज करें।',
        'input.industry': 'उद्योग क्षेत्र', 'input.region': 'भारतीय क्षेत्र', 'input.power': 'ऊर्जा स्रोत',
        'input.electricity': 'मासिक बिजली', 'input.gas': 'प्राकृतिक गैस', 'input.petrol': 'पेट्रोल',
        'input.diesel': 'डीज़ल', 'input.coal': 'कोयला', 'input.fleet': 'बेड़ा माइलेज', 'input.waste': 'ठोस अपशिष्ट',
        'wallet.title': 'अर्जित इको-क्रेडिट', 'wallet.btn': 'पुरस्कार भुनाएं',
        'wallet.hint': '8,000 tCO₂e से कम रहें और क्रेडिट अर्जित करें। असली हरित पुरस्कार पाएं!',
        'kpi.carbon': 'कुल कार्बन उत्सर्जन', 'kpi.liability': 'अनुमानित देनदारी', 'kpi.liability.sub': 'वार्षिक बाज़ार औसत',
        'kpi.trees': 'पेड़ों की ज़रूरत', 'kpi.trees.sub': 'वार्षिक पारिस्थितिक ऑफसेट',
        'chart.breakdown': 'उत्सर्जन स्रोत विश्लेषण', 'chart.scope': 'स्कोप 1, 2 और 3',
        'chart.benchmark': 'उद्योग बेंचमार्क से तुलना', 'chart.projection': '5-वर्षीय पथ ट्रैकर',
        'explain.breakdown.title': 'यह चार्ट क्या दिखाता है?', 'explain.scope.title': 'स्कोप क्या हैं?',
        'explain.benchmark.title': 'इस रडार को कैसे पढ़ें?', 'explain.projection.title': 'यह क्या प्रोजेक्ट कर रहा है?',
        'explain.breakdown': 'प्रत्येक स्लाइस दिखाता है कि उस स्रोत से कितना % कार्बन आता है। सबसे बड़ा स्लाइस आपकी सबसे बड़ी लागत-बचत की संभावना है।',
        'explain.scope': '<b>स्कोप 1</b> = सीधे जलाए जाने वाले ईंधन। <b>स्कोप 2</b> = ग्रिड से ली गई बिजली। <b>स्कोप 3</b> = अप्रत्यक्ष उत्सर्जन।',
        'explain.benchmark': 'हरी आकृति आपका प्रोफाइल है। अंबर धराशायी आकृति उद्योग औसत है।',
        'explain.projection': 'लाल रेखा = कोई बदलाव नहीं (+5%/वर्ष)। हरी रेखा = नेट-जीरो पथ।',
        'tips.title': 'कार्रवाई योग्य अंतर्दृष्टि और सुझाव',
    },
    ta: {
        'app.badge': 'இந்திய தரம்', 'app.subtitle': 'நிகழ்நேர கார்பன் கண்காணிப்பு',
        'btn.download': 'அறிக்கை பதிவிறக்கம்', 'btn.pdf': 'PDF அறிக்கை', 'btn.excel': 'Excel / CSV தரவு',
        'panel.input.title': 'உள்ளீடுகள்', 'panel.input.desc': 'நேரடி பகுப்பாய்வைப் பார்க்க மாதாந்திர நுகர்வை உள்ளிடவும்।',
        'input.industry': 'தொழில் துறை', 'input.region': 'இந்திய மண்டலம்', 'input.power': 'ஆற்றல் மூலம்',
        'input.electricity': 'மாதாந்திர மின்சாரம்', 'input.gas': 'இயற்கை வாயு', 'input.petrol': 'பெட்ரோல்',
        'input.diesel': 'டீசல்', 'input.coal': 'நிலக்கரி', 'input.fleet': 'வாகன தூரம்', 'input.waste': 'திட கழிவு',
        'wallet.title': 'Eco கிரெடிட்கள்', 'wallet.btn': 'வெகுமதிகளை மீட்டெடு',
        'wallet.hint': '8,000 tCO₂e-க்கு கீழ் இருங்கள், கிரெடிட்கள் சம்பாதிக்கவும்!',
        'kpi.carbon': 'மொத்த கார்பன்', 'kpi.liability': 'மதிப்பிடப்பட்ட பொறுப்பு', 'kpi.liability.sub': 'வருடாந்திர சராசரி',
        'kpi.trees': 'தேவையான மரங்கள்', 'kpi.trees.sub': 'சூழலியல் ஈடு',
        'chart.breakdown': 'உமிழ்வு மூல பகுப்பாய்வு', 'chart.scope': 'Scope 1, 2 & 3',
        'chart.benchmark': 'தொழில் அளவுகோலுடன் ஒப்பீடு', 'chart.projection': '5 ஆண்டு பாதை',
        'explain.breakdown.title': 'இந்த வரைபடம் என்ன காட்டுகிறது?', 'explain.scope.title': 'Scope என்றால் என்ன?',
        'explain.benchmark.title': 'இதை எப்படி படிப்பது?', 'explain.projection.title': 'இது எதை முன்கணிக்கிறது?',
        'explain.breakdown': 'ஒவ்வொரு பகுதியும் அந்த மூலத்திலிருந்து எத்தனை % கார்பன் வருகிறது என்பதைக் காட்டுகிறது.',
        'explain.scope': '<b>Scope 1</b> = நேரடியாக எரிக்கும் எரிபொருள். <b>Scope 2</b> = வாங்கிய மின்சாரம். <b>Scope 3</b> = மறைமுக உமிழ்வுகள்.',
        'explain.benchmark': 'பச்சை வடிவம் உங்கள் சுயவிவரம். ஆம்பர் வடிவம் தொழில் சராசரி.',
        'explain.projection': 'சிவப்பு = மாற்றமில்லை. பச்சை = நெட்-ஜீரோ பாதை.',
        'tips.title': 'செயல் யோசனைகள் மற்றும் பரிந்துரைகள்',
    },
    bn: {
        'app.badge': 'ভারত মান', 'app.subtitle': 'রিয়েল-টাইম কার্বন ফুটপ্রিন্ট ট্র্যাকার',
        'btn.download': 'রিপোর্ট ডাউনলোড', 'btn.pdf': 'PDF রিপোর্ট', 'btn.excel': 'Excel / CSV ডেটা',
        'panel.input.title': 'এন্টারপ্রাইজ ইনপুট', 'panel.input.desc': 'লাইভ বিশ্লেষণ দেখতে মাসিক খরচ লিখুন।',
        'input.industry': 'শিল্প খাত', 'input.region': 'ভারতীয় অঞ্চল', 'input.power': 'শক্তি উৎস',
        'input.electricity': 'মাসিক বিদ্যুৎ', 'input.gas': 'প্রাকৃতিক গ্যাস', 'input.petrol': 'পেট্রোল',
        'input.diesel': 'ডিজেল', 'input.coal': 'কয়লা', 'input.fleet': 'যানবাহন মাইলেজ', 'input.waste': 'কঠিন বর্জ্য',
        'wallet.title': 'অর্জিত Eco-ক্রেডিট', 'wallet.btn': 'পুরস্কার রিডিম করুন',
        'wallet.hint': '8,000 tCO₂e-র নিচে থাকুন এবং ক্রেডিট অর্জন করুন!',
        'kpi.carbon': 'মোট কার্বন নির্গমন', 'kpi.liability': 'আনুমানিক দায়', 'kpi.liability.sub': 'বার্ষিক বাজার গড়',
        'kpi.trees': 'প্রয়োজনীয় গাছ', 'kpi.trees.sub': 'বার্ষিক পরিবেশগত অফসেট',
        'chart.breakdown': 'নির্গমন উৎস বিশ্লেষণ', 'chart.scope': 'Scope 1, 2 ও 3',
        'chart.benchmark': 'শিল্প মানদণ্ডের সাথে তুলনা', 'chart.projection': '৫ বছরের পথ ট্র্যাকার',
        'explain.breakdown.title': 'এই চার্ট কী দেখায়?', 'explain.scope.title': 'Scope কী?',
        'explain.benchmark.title': 'এটি কীভাবে পড়বেন?', 'explain.projection.title': 'এটি কী প্রজেক্ট করছে?',
        'explain.breakdown': 'প্রতিটি স্লাইস দেখায় সেই উৎস থেকে কতটুকু কার্বন আসছে।',
        'explain.scope': '<b>Scope 1</b> = সরাসরি জ্বালানো। <b>Scope 2</b> = কেনা বিদ্যুৎ। <b>Scope 3</b> = পরোক্ষ নির্গমন।',
        'explain.benchmark': 'সবুজ আকৃতি আপনার প্রোফাইল। অ্যাম্বার আকৃতি শিল্পের গড়।',
        'explain.projection': 'লাল = কোনো পরিবর্তন নেই। সবুজ = নেট-জিরো পথ।',
        'tips.title': 'কার্যকর পরামর্শ ও সুপারিশ',
    }
};

let currentLang = 'en';

function applyLang(lang) {
    currentLang = lang;
    const t = LANG[lang] || LANG.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) el.innerHTML = t[key];
    });
    document.documentElement.lang = lang;
}

// ── Rewards Catalogue ────────────────────────────────────────
const REWARDS = [
    { id: 'tata_ev', eco: 500,  icon: '🚗', title: 'Tata EV Test Drive Voucher',       desc: 'Book a complimentary test drive of Tata Nexon EV / Punch EV at your nearest dealer.',    partner: 'Tata Motors (FAME II)' },
    { id: 'ola_ev',  eco: 1000, icon: '🛵', title: '₹2,000 off Ola Electric Scooter',  desc: 'Flat ₹2,000 discount on new Ola S1 Air / S1 Pro booking. Valid 30 days.',               partner: 'Ola Electric' },
    { id: 'solar',   eco: 1500, icon: '☀️', title: 'PM Kusum Solar Scheme Kit',        desc: 'Free application kit + guidance for PM-KUSUM solar pumping subsidy (up to 90% subsidy).', partner: 'MNRE India' },
    { id: 'tree',    eco: 300,  icon: '🌳', title: 'Plant 10 Trees Certificate',        desc: 'Sponsor planting of 10 certified indigenous trees. Receive a digital certificate.',       partner: 'Grow-Trees.com' },
    { id: 'ev_charge',eco:2000, icon: '⚡', title: '1 Year Free EV Charging',          desc: 'Redeem for 1-year unlimited charging access at Tata Power EZ Charge stations.',           partner: 'Tata Power EZ' },
    { id: 'carbon',  eco: 2500, icon: '📜', title: 'Verified Carbon Offset Certificate',desc: '1 tonne CO₂ offset certified by Gold Standard. Counts toward your regulatory reporting.',partner: 'Carbon-India' },
];

// ── DOM Setup ────────────────────────────────────────────────
const sliders = {
    energy: document.getElementById('energySlider'), gas: document.getElementById('gasSlider'),
    petrol: document.getElementById('petrolSlider'), diesel: document.getElementById('dieselSlider'),
    coal: document.getElementById('coalSlider'), fleet: document.getElementById('fleetSlider'),
    waste: document.getElementById('wasteSlider')
};
const nums = {
    energy: document.getElementById('energyNum'), gas: document.getElementById('gasNum'),
    petrol: document.getElementById('petrolNum'), diesel: document.getElementById('dieselNum'),
    coal: document.getElementById('coalNum'), fleet: document.getElementById('fleetNum'),
    waste: document.getElementById('wasteNum')
};
const dropdowns = {
    industry: document.getElementById('industryType'),
    region: document.getElementById('region'),
    energyGrid: document.getElementById('energyGrid')
};
const kpi = {
    total: document.getElementById('totalCarbon'), status: document.getElementById('statusBadge'),
    tax: document.getElementById('taxLiability'), trees: document.getElementById('treesNeeded'),
    tips: document.getElementById('recommendationsList')
};
const wallet = { balance: document.getElementById('ecoCreditsVal'), btn: document.getElementById('redeemBtn') };

let totalRedeemedCredits = 0, currentAvailableCredits = 0;
let lastVals = {}, lastEm = {};

// ── Gauge Cluster Class (Ignition Sweep) ─────────────────────
class Gauge {
    constructor(id, labelId, opts) {
        this.canvas = document.getElementById(id);
        this.labelEl = document.getElementById(labelId);
        if(!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.opts = opts;
        this.val = 0;
        this.targetBase = 0;
        this.target = 0;
        this.phase = 0; 
        this.animReq = null;
        
        this.resize();
        window.addEventListener('resize', () => { this.resize(); this.draw(); });
    }

    resize() {
        if(!this.canvas) return;
        const rect = this.canvas.getBoundingClientRect();
        // Guard: don't resize before element is laid out
        if (!rect.width || !rect.height) return;
        this.dpr = window.devicePixelRatio || 1;
        this.canvas.width  = Math.floor(rect.width  * this.dpr);
        this.canvas.height = Math.floor(rect.height * this.dpr);
        // canvas.width assignment resets the transform, so scale fresh
        this.ctx.resetTransform();
        this.ctx.scale(this.dpr, this.dpr);
        this.w = rect.width;
        this.h = rect.height;
    }

    ignitionTo(val, labelText) {
        this.targetBase = Math.min(Math.max(val, this.opts.min), this.opts.max);
        if(this.labelEl) this.labelEl.innerText = labelText;
        
        // Ignition sweep
        this.phase = 0;
        this.target = this.opts.max;
        this.val = this.opts.min;
        this.startAnim();
    }

    updateTo(val, labelText) {
        this.targetBase = Math.min(Math.max(val, this.opts.min), this.opts.max);
        if(this.labelEl) this.labelEl.innerText = labelText;
        if(this.phase > 1 || !this.animReq) {
            this.target = this.targetBase;
            this.startAnim();
        }
    }

    startAnim() {
        if (this.animReq) cancelAnimationFrame(this.animReq);
        const loop = () => {
            let diff = this.target - this.val;
            let step = diff * 0.12; 
            
            // Speed limit
            let maxSpeed = (this.opts.max - this.opts.min) * 0.08;
            if(Math.abs(step) > maxSpeed) step = Math.sign(step) * maxSpeed;

            this.val += step;
            if (Math.abs(this.target - this.val) < (this.opts.max - this.opts.min)*0.002) {
                this.val = this.target;
                if (this.phase === 0) {
                    this.phase = 1;
                    this.target = Math.max(this.opts.min, this.targetBase * 0.7); // bounce down
                } else if (this.phase === 1) {
                    this.phase = 2;
                    this.target = this.targetBase; // bounce back to normal
                } else {
                    this.draw();
                    return; // Done
                }
            }
            this.draw();
            this.animReq = requestAnimationFrame(loop);
        };
        loop();
    }

    draw() {
        if(!this.ctx || !this.w || !this.h) return;
        this.ctx.clearRect(0, 0, this.w, this.h);

        // ── Geometry ────────────────────────────────────────────────
        // The arc is a perfect 180° half-circle:
        //   START = π (pointing LEFT  = 9 o'clock = zero of dial)
        //   END   = 2π (pointing RIGHT = 3 o'clock = max of dial)
        //   Top   = 3π/2  (12 o'clock) — the highest point of the arc
        // Hub is anchored near the bottom-center of the canvas.
        const START = Math.PI;      // 9 o'clock
        const END   = 2 * Math.PI; // 3 o'clock

        const botPad = 34;  // room below hub for value text
        const topPad = 12;  // clearance above the arc
        const sidePad = 8;  // clearance left/right of arc outer edge

        const cx = this.w / 2;
        const cy = this.h - botPad;  // hub sits near the bottom

        // Max R from height: arc OUTER EDGE (R + TW/2) must clear topPad.
        // TW = R * 0.22 (approx), so outer = R * 1.11. Solving: R * 1.11 + topPad <= cy
        const maxRh = (cy - topPad) / 1.11;
        // Max R from width: outer arc edge (R + TW/2) must clear sidePad from canvas edge.
        // Solving: R * 1.11 + sidePad <= cx
        const maxRw = (cx - sidePad) / 1.12;
        const R  = Math.max(20, Math.min(maxRh, maxRw));
        const TW = Math.min(R * 0.22, 20);

        // ── Track background ─────────────────────────────────────────
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, R, START, END);
        this.ctx.strokeStyle = '#E9EEE9';
        this.ctx.lineWidth = TW;
        this.ctx.lineCap = 'butt';
        this.ctx.stroke();

        // ── Colour zones ─────────────────────────────────────────────
        this.opts.zones.forEach(z => {
            this.ctx.beginPath();
            this.ctx.arc(cx, cy, R, START + z.f * Math.PI, START + z.t * Math.PI);
            this.ctx.strokeStyle = z.c;
            this.ctx.lineWidth = TW;
            this.ctx.lineCap = 'butt';
            this.ctx.stroke();
        });

        // ── Tick marks ───────────────────────────────────────────────
        const tickCount = this.opts.main ? 10 : 8;
        for (let i = 0; i <= tickCount; i++) {
            const a  = START + (i / tickCount) * Math.PI;
            const r1 = R - TW / 2 - 1;
            const r2 = R + TW / 2 + 1;
            this.ctx.beginPath();
            this.ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            this.ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
            this.ctx.strokeStyle = 'rgba(255,255,255,0.85)';
            this.ctx.lineWidth = 1.5;
            this.ctx.stroke();
        }

        // ── Needle ───────────────────────────────────────────────────
        // IMPORTANT: norm=0 → angle=π (left), norm=0.5 → angle=3π/2 (UP=12 o'clock), norm=1 → angle=2π (right)
        // We draw the needle POINTING RIGHT in local space (tip at +X).
        // After ctx.rotate(angle), the +X direction becomes the angle direction on screen.
        const norm  = (this.val - this.opts.min) / (this.opts.max - this.opts.min);
        const angle = START + norm * Math.PI;
        const tipLen  = R - TW / 2 - 2;
        const baseHalf = Math.max(R * 0.06, 3);

        this.ctx.save();
        this.ctx.translate(cx, cy);
        this.ctx.rotate(angle);
        this.ctx.shadowColor = 'rgba(0,0,0,0.18)';
        this.ctx.shadowBlur  = 5;
        this.ctx.shadowOffsetX = 1;
        this.ctx.shadowOffsetY = 1;
        this.ctx.beginPath();
        this.ctx.moveTo(0,  -baseHalf);   // base top
        this.ctx.lineTo(tipLen, 0);        // TIP pointing right → correct direction after rotation
        this.ctx.lineTo(0,   baseHalf);   // base bottom
        this.ctx.closePath();
        this.ctx.fillStyle = '#1A2B1E';
        this.ctx.fill();
        this.ctx.restore();

        // ── Hub circle ───────────────────────────────────────────────
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, Math.max(7, R * 0.12), 0, Math.PI * 2);
        this.ctx.fillStyle = '#1A2B1E';
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, Math.max(3, R * 0.045), 0, Math.PI * 2);
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.fill();

        // ── Value text ───────────────────────────────────────────────
        // Placed just below the hub (inside the flat bottom of the semicircle)
        this.ctx.textAlign     = 'center';
        this.ctx.textBaseline  = 'top';
        this.ctx.shadowBlur    = 0;
        const fSize = this.opts.main ? Math.max(Math.round(R * 0.26), 15) : Math.max(Math.round(R * 0.22), 13);
        this.ctx.font      = `700 ${fSize}px Outfit, Inter, sans-serif`;
        this.ctx.fillStyle = '#1A2B1E';
        const displayVal = this.opts.format ? this.opts.format(this.val) : Math.round(this.val);
        this.ctx.fillText(displayVal, cx, cy + 6);
    }
}

let gauges = {};

// ── Chart.js Defaults (Light Theme) ──────────────────────────
let doughnutChart, barChart, radarChart, lineChart;
Chart.defaults.color = '#5A7360';
Chart.defaults.font.family = "'Outfit', 'Inter', system-ui, sans-serif";
Chart.defaults.font.size = 13;
Chart.defaults.borderColor = 'rgba(90, 115, 96, 0.1)';

// ── Constants ────────────────────────────────────────────────
const BASE_EMISSIONS = { energy: 0.82, gas: 5.3, petrol: 2.31, diesel: 2.68, coal: 2420, fleet: 0.25, waste: 250 };
const GRID_MODIFIERS  = { mixed: 1.0, coal: 1.4, solar: 0.05, hydro: 0.1 };
const REGION_OFFSET_INR = { metro: 2500, north: 1800, south: 2000, west: 2200, east: 1500 };
const INDUSTRY_BENCHMARKS = {
    manufacturing: [20, 30, 10, 30, 5, 5, 5], tech: [80, 5, 1, 4, 0, 5, 5],
    logistics: [5, 2, 10, 40, 0, 40, 3],      healthcare: [40, 10, 5, 10, 0, 15, 20],
    agriculture: [10, 5, 20, 25, 5, 15, 20]
};

// ── Init ─────────────────────────────────────────────────────
function initApp() {
    setupGauges();
    setupListeners();   // handles download dropdown + redeem btn
    initCharts();
    Object.values(sliders).forEach(updateSliderColor);
    calculateAndRender(true);
    setupModal();       // wires up the close button for the rewards modal
    applyLang('en');
}

function setupGauges() {
    gauges.eco = new Gauge('ecoGauge', 'ecoGaugeLabel', {
        main: false, min: 0, max: 100,
        zones: [ {f:0, t:0.3, c:'#C0392B'}, {f:0.3, t:0.7, c:'#B45309'}, {f:0.7, t:1.0, c:'#1B7F4A'} ],
        format: v => Math.round(v) + ' / 100'
    });
    gauges.carbon = new Gauge('carbonGauge', 'carbonGaugeLabel', {
        main: true, min: 0, max: 15000,
        zones: [ {f:0, t:0.4, c:'#1B7F4A'}, {f:0.4, t:0.75, c:'#B45309'}, {f:0.75, t:1.0, c:'#C0392B'} ],
        format: v => (v >= 1000 ? (v/1000).toFixed(1) + 'k' : Math.round(v))
    });
    gauges.intensity = new Gauge('intensityGauge', 'intensityGaugeLabel', {
        main: false, min: 0, max: 200,
        zones: [ {f:0, t:0.4, c:'#1B7F4A'}, {f:0.4, t:0.8, c:'#B45309'}, {f:0.8, t:1.0, c:'#C0392B'} ],
        format: v => Math.round(v) + '%'
    });
}

function updateSliderColor(el) {
    const min = parseFloat(el.min) || 0, max = parseFloat(el.max) || 100, val = parseFloat(el.value) || 0;
    const MathMap = Math.min(((val - min) / (max - min)) * 100, 100);
    
    let color;
    if(MathMap < 30) color = '#1B7F4A';      // Deep green
    else if(MathMap < 55) color = '#5E9C76'; // Mid green
    else if(MathMap < 75) color = '#B45309'; // Amber
    else color = '#C0392B';                  // Red
    
    el.style.background = `linear-gradient(to right, ${color} ${MathMap}%, #DDE8DF ${MathMap}%)`;
}

function setupListeners() {
    Object.keys(sliders).forEach(key => {
        sliders[key].addEventListener('input', e => { 
            nums[key].value = e.target.value; 
            updateSliderColor(e.target); 
            calculateAndRender(false); 
        });
        nums[key].addEventListener('input', e => { 
            sliders[key].value = e.target.value; 
            updateSliderColor(sliders[key]); 
            calculateAndRender(false); 
        });
    });
    Object.values(dropdowns).forEach(s => s.addEventListener('change', () => calculateAndRender(false)));
    document.getElementById('langSelect').addEventListener('change', e => applyLang(e.target.value));
    
    // Dropdown toggle logic
    document.getElementById('downloadBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('downloadMenu').classList.toggle('open');
    });
    document.addEventListener('click', () => document.getElementById('downloadMenu').classList.remove('open'));

    // Downloads
    document.getElementById('downloadPdfBtn').addEventListener('click', generatePDF);
    document.getElementById('downloadExcelBtn').addEventListener('click', downloadCSV);
    wallet.btn.addEventListener('click', openRewardsModal);
}

// ── Charts ───────────────────────────────────────────────────
function initCharts() {
    const TOOLTIP = { backgroundColor: '#FFFFFF', titleColor: '#1A2B1E', bodyColor: '#5A7360', borderColor: '#DDE8DF', borderWidth: 1, padding: 12 };

    doughnutChart = new Chart(document.getElementById('emissionsChart').getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: ['Electricity', 'Natural Gas', 'Petrol', 'Diesel', 'Coal', 'Logistics', 'Waste'],
            // Calm, neutral, distinct palette — works on white background
            datasets: [{ data: [1], backgroundColor: ['#3B82F6','#10B981','#F59E0B','#F87171','#9CA3AF','#8B5CF6','#EC4899'], borderWidth: 3, borderColor: '#FFFFFF' }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { position: 'right', labels: { usePointStyle: true, padding: 14, font: { size: 12 } } }, tooltip: TOOLTIP }, animation: { duration: 500 } }
    });

    barChart = new Chart(document.getElementById('scopeBarChart').getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['Scope 1 (Direct)', 'Scope 2 (Power)', 'Scope 3 (Indirect)'],
            datasets: [{ label: 'tCO₂e/mo', data: [0,0,0], backgroundColor: ['#FCA5A5','#86EFAC','#93C5FD'], borderRadius: 7, borderSkipped: false }]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } }, plugins: { legend: { display: false }, tooltip: TOOLTIP }, animation: { duration: 500 } }
    });

    radarChart = new Chart(document.getElementById('benchmarkChart').getContext('2d'), {
        type: 'radar',
        data: {
            labels: ['Power', 'Gas/Heat', 'Petrol', 'Diesel', 'Coal', 'Transport', 'Waste'],
            datasets: [
                { label: 'Your Plant',   data: [0], backgroundColor: 'rgba(59,130,246,0.15)', borderColor: '#3B82F6', pointBackgroundColor: '#3B82F6', borderWidth: 2, pointRadius: 4 },
                { label: 'Industry Avg', data: [0], backgroundColor: 'rgba(245,158,11,0.08)', borderColor: '#F59E0B', borderDash: [5,5], borderWidth: 1.5, pointRadius: 3 }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { r: { ticks: { display: false, backdropColor: 'transparent' }, grid: { color: 'rgba(0,0,0,0.06)' }, pointLabels: { font: { size: 11 } } } }, plugins: { legend: { labels: { padding: 14 } }, tooltip: TOOLTIP }, animation: { duration: 500 } }
    });

    lineChart = new Chart(document.getElementById('projectionChart').getContext('2d'), {
        type: 'line',
        data: {
            labels: ['2026', '2027', '2028', '2029', '2030'],
            datasets: [
                { label: 'BAU (No Action)', data: [], borderColor: '#EF4444', backgroundColor: 'rgba(239,68,68,0.06)', fill: true, tension: 0.4, pointBackgroundColor: '#EF4444', pointRadius: 4, borderWidth: 2 },
                { label: 'Net-Zero Path',   data: [], borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,0.06)',  fill: true, tension: 0.4, borderDash: [6,4], pointBackgroundColor: '#10B981', pointRadius: 4, borderWidth: 2 }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } }, plugins: { tooltip: TOOLTIP }, animation: { duration: 500 } }
    });
}

// ── Core Calculation ─────────────────────────────────────────
function calculateAndRender(doIgnition = false) {
    const vals = {};
    Object.keys(nums).forEach(k => { vals[k] = parseFloat(nums[k].value) || 0; });
    lastVals = { ...vals };

    const gridFactor = GRID_MODIFIERS[dropdowns.energyGrid.value] || 1.0;
    const em = {
        energy: (vals.energy * BASE_EMISSIONS.energy * gridFactor) / 1000,
        gas:    (vals.gas    * BASE_EMISSIONS.gas)    / 1000,
        petrol: (vals.petrol * BASE_EMISSIONS.petrol) / 1000,
        diesel: (vals.diesel * BASE_EMISSIONS.diesel) / 1000,
        coal:   (vals.coal   * BASE_EMISSIONS.coal)   / 1000,
        fleet:  (vals.fleet  * BASE_EMISSIONS.fleet)  / 1000,
        waste:  (vals.waste  * BASE_EMISSIONS.waste)  / 1000
    };
    lastEm = { ...em };

    let total = Object.values(em).reduce((a, b) => a + b, 0);
    const rate         = REGION_OFFSET_INR[dropdowns.region.value];
    const annualTotal  = total * 12;
    const estTax       = annualTotal * rate;
    const treesNeeded  = Math.round(annualTotal * 45);

    // Gamification & Scoring
    const healthyLimit = 8000;
    let tonnesSaved    = healthyLimit - total;
    let pointsEarned   = tonnesSaved > 0 ? Math.floor(tonnesSaved * 10) : 0;
    currentAvailableCredits = Math.max(0, pointsEarned - totalRedeemedCredits);

    const ecoScore = Math.max(0, Math.min(100, 100 - (total / healthyLimit * 50)));
    const intensity = (total / healthyLimit) * 100;

    // Update DOM — KPI numbers
    // totalCarbon h1 gets the animated number directly
    animateValue(kpi.total, parseFloat((kpi.total.textContent || '0').replace(/[^0-9.]/g, '')) || 0, total, 400);
    kpi.tax.textContent   = fmtINR(estTax);
    kpi.trees.textContent = fmtCompact(treesNeeded) + ' trees';

    // ECO Credits wallet — wallet.balance is already the <span>, not a parent
    const prevCredits = parseInt(wallet.balance.textContent.replace(/[^0-9]/g, '')) || 0;
    animateValue(wallet.balance, prevCredits, currentAvailableCredits, 400);

    // Update Gauges
    const updateFn = doIgnition ? 'ignitionTo' : 'updateTo';
    gauges.eco[updateFn](ecoScore, getStatusText(ecoScore, 'eco'));
    gauges.carbon[updateFn](total, `${(total/1000).toFixed(1)}k tCO₂e`);
    gauges.intensity[updateFn](intensity, getStatusText(intensity, 'int'));

    updateStatus(total);
    updateCharts(em, total);
    generateInsights(em, total, estTax, vals, annualTotal);
}

function getStatusText(val, type) {
    if(type === 'eco') {
        if(val >= 80) return 'EXCELLENT';
        if(val >= 50) return 'GOOD';
        return 'POOR';
    } else {
        if(val <= 50) return 'SAFE';
        if(val <= 100) return 'NEAR LIMIT';
        return 'EXCEEDED';
    }
}

function updateStatus(total) {
    const s = kpi.status;
    if (total < 3000) {
        s.textContent = '✓ Optimal Efficiency'; s.style.cssText = 'background:var(--green-pale);color:var(--green);border:1px solid #B0D9BE;';
    } else if (total < 8000) {
        s.textContent = '⚠ Industry Average';  s.style.cssText = 'background:#FFFBEB;color:#B45309;border:1px solid #FDE68A;';
    } else {
        s.textContent = '✗ High Carbon Risk';  s.style.cssText = 'background:#FEF2F2;color:#C0392B;border:1px solid #FECACA;';
    }
}

function updateCharts(em, total) {
    const dataArr = [em.energy, em.gas, em.petrol, em.diesel, em.coal, em.fleet, em.waste];
    doughnutChart.data.datasets[0].data = dataArr;
    doughnutChart.update();

    const scope1 = em.gas + em.petrol + em.diesel + em.coal;
    const scope2 = em.energy;
    const scope3 = em.fleet + em.waste;
    barChart.data.datasets[0].data = [scope1, scope2, scope3];
    barChart.update();

    radarChart.data.datasets[0].data = dataArr.map(v => (v / (total || 1)) * 100);
    let ibase = INDUSTRY_BENCHMARKS[dropdowns.industry.value] || [20,10,10,20,10,10,10];
    radarChart.data.datasets[1].data = ibase;
    radarChart.update();

    let bau = [], strat = [], b = total * 12, s = total * 12;
    for (let i = 1; i <= 5; i++) { bau.push(+b.toFixed(1)); strat.push(+s.toFixed(1)); b *= 1.05; s *= (i === 1 ? 0.72 : 0.93); }
    lineChart.data.datasets[0].data = bau;
    lineChart.data.datasets[1].data = strat;
    lineChart.update();
}

// ── Smart Insights ────────────────────────────────────────────
function generateInsights(em, total, estTax, vals, annualTotal) {
    kpi.tips.innerHTML = '';
    const tips = [];
    const fmt  = v => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumSignificantDigits: 3 }).format(v);
    const pct  = v => ((v / (total || 1)) * 100).toFixed(1);

    if (em.coal > total * 0.2) tips.push({ icon: 'ph-flame', title: 'Switch from Coal — Saving: ' + fmt(em.coal * 12 * 0.6 * REGION_OFFSET_INR[dropdowns.region.value]) + '/yr', desc: `Coal is ${pct(em.coal)}% of your footprint. Transition to biomass briquettes to reduce Scope 1 by up to 60%.` });
    if (dropdowns.energyGrid.value === 'coal' || dropdowns.energyGrid.value === 'mixed') tips.push({ icon: 'ph-sun-horizon', title: 'Open-Access Solar PPA', desc: `Grid energy is ${pct(em.energy)}% of your carbon. A Solar PPA cuts Scope 2 by ~90%. Subsidies applicable under PM-KUSUM.` });
    if (em.diesel > total * 0.12 || em.petrol > total * 0.12) tips.push({ icon: 'ph-truck', title: 'Fleet Electrification', desc: `Fuel is ${pct(em.diesel + em.petrol)}% of emissions. Switch 30% of fleet to EV under FAME II subsidy.` });
    if (vals.fleet > 20000) tips.push({ icon: 'ph-map-trifold', title: 'Logistics Optimisation AI', desc: `At ${vals.fleet.toLocaleString('en-IN')} km/month, AI route planning (e.g. FarEye) reduces fleet distance by ~20%.` });
    if (em.waste > total * 0.08) tips.push({ icon: 'ph-recycle', title: 'EPR Compliance & Co-Processing', desc: `Waste is ${pct(em.waste)}%. Send it for cement kiln co-processing to generate tradeable EPR credits.` });
    if (total < 3000) tips.push({ icon: 'ph-seal-check', title: 'Industry Leader Performance', desc: `Excellent! You're earning Eco-Credits. Consider applying for GreenCo Platinum certification.` });
    if (total > 8000) tips.push({ icon: 'ph-warning', title: 'High Carbon Tax Liability', desc: `Your annual liability is ~${fmt(estTax)}. Prioritise reducing your top emission source urgently.` });

    tips.slice(0, 4).forEach(t => {
        kpi.tips.innerHTML += `<li><i class="ph ${t.icon}"></i><div class="tip-content"><strong>${t.title}</strong><p>${t.desc}</p></div></li>`;
    });
}

// ── Rewards Modal ─────────────────────────────────────────────
function setupModal() {
    document.getElementById('closeModal').addEventListener('click', closeRewardsModal);
    document.getElementById('rewardsModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeRewardsModal(); });
}

function openRewardsModal() {
    document.getElementById('modalBalance').textContent = currentAvailableCredits.toLocaleString('en-IN');
    const grid = document.getElementById('rewardsGrid');
    grid.innerHTML = REWARDS.map(r => `
        <div class="reward-card ${currentAvailableCredits < r.eco ? 'locked' : ''}">
            <div class="reward-icon">${r.icon}</div>
            <div class="reward-info">
                <div class="reward-title">${r.title}</div>
                <div class="reward-desc">${r.desc}</div>
                <div class="reward-partner">Partner: ${r.partner}</div>
            </div>
            <button class="reward-btn" onclick="redeemReward('${r.id}', ${r.eco})" ${currentAvailableCredits < r.eco ? 'disabled' : ''}>
                ${r.eco.toLocaleString()} ECO
            </button>
        </div>`).join('');
    document.getElementById('rewardsModal').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeRewardsModal() {
    document.getElementById('rewardsModal').classList.remove('open');
    document.body.style.overflow = '';
}

function redeemReward(id, cost) {
    if (currentAvailableCredits < cost) return;
    const r = REWARDS.find(x => x.id === id);
    if (confirm(`Redeem ${cost.toLocaleString()} ECO for:\n"${r.title}"?`)) {
        totalRedeemedCredits += cost;
        calculateAndRender();
        closeRewardsModal();
        setTimeout(() => alert(`✅ Reward Redeemed!\n\n${r.title}\n\nThe partner (${r.partner}) will contact you shortly.`), 300);
    }
}

// ── PDF Generation (Raw Screenshot to PDF) ──────────────────────
function generatePDF() {
    const btn  = document.getElementById('downloadBtn');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="ph ph-spinner"></i> Generating...';
    btn.disabled  = true;

    window.scrollTo(0, 0);

    // Hide interactive/UI-chrome elements in the PDF target
    const hideEls = document.querySelectorAll('.lang-selector, .download-wrapper, .header-actions');
    hideEls.forEach(el => { el.dataset.pdfDisplay = el.style.display; el.style.display = 'none'; });
    document.querySelectorAll('input[type=range]').forEach(el => el.style.visibility = 'hidden');
    
    // Expand details
    document.querySelectorAll('details').forEach(d => d.setAttribute('open', ''));
    
    // FORCE visibility on animated tips (fixes the "suggested text missing" bug)
    const tips = document.querySelectorAll('.tips-list li');
    tips.forEach(t => { 
        t.style.opacity = '1'; 
        t.style.animation = 'none'; 
        t.style.transform = 'translateY(0)';
    });

    const restore = () => {
        hideEls.forEach(el => { el.style.display = el.dataset.pdfDisplay || ''; });
        document.querySelectorAll('input[type=range]').forEach(el => el.style.visibility = '');
        document.querySelectorAll('details').forEach(d => d.removeAttribute('open'));
        tips.forEach(t => { t.style.opacity = ''; t.style.animation = ''; t.style.transform = ''; });
        btn.innerHTML = orig;
        btn.disabled  = false;
        applyLang(currentLang);
    };

    setTimeout(() => {
        const target = document.getElementById('report-content');
        
        // Take a raw, unaltered screenshot of the entire target structure cleanly
        html2canvas(target, {
            scale: 2, // High resolution
            useCORS: true,
            backgroundColor: '#F6F8F5',
            logging: false
        }).then(canvas => {
            const imgData = canvas.toDataURL('image/jpeg', 0.98);
            const { jsPDF } = window.jspdf;
            
            // Generate a 1-page PDF perfectly matched to the screenshot dimension.
            const pdf = new jsPDF({
                orientation: canvas.width > canvas.height ? 'l' : 'p',
                unit: 'px',
                format: [canvas.width, canvas.height] 
            });

            pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);
            pdf.save(`EcoMetrics_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
            
            restore();
        }).catch(err => {
            console.error(err);
            restore();
            window.print();
        });

    }, 1000); // 1000ms ensures all high-res canvas elements and reflows are 100% settled/visible
}


// ── CSV / Excel Export ────────────────────────────────────────
function downloadCSV() {
    const vals   = lastVals, em = lastEm;
    const total  = Object.values(em).reduce((a,b)=>a+b,0);
    const region = dropdowns.region.value;
    const rate   = REGION_OFFSET_INR[region];
    const annualTotal = total * 12;

    const rows = [
        ['EcoMetrics PRO — Carbon Footprint Report', '', ''],
        ['Generated', new Date().toLocaleString('en-IN'), ''],
        ['Industry', dropdowns.industry.options[dropdowns.industry.selectedIndex].text, ''],
        ['', '', ''],
        ['Input', 'Monthly Value', 'Unit', 'Monthly CO2 (tCO2e)'],
        ['Electricity',  vals.energy, 'kWh',    em.energy.toFixed(3)],
        ['Natural Gas',  vals.gas,    'MMBtu', em.gas.toFixed(3)],
        ['Petrol',       vals.petrol, 'Litres', em.petrol.toFixed(3)],
        ['Diesel',       vals.diesel, 'Litres', em.diesel.toFixed(3)],
        ['Coal',         vals.coal,   'Tonnes', em.coal.toFixed(3)],
        ['Fleet',        vals.fleet,  'km',     em.fleet.toFixed(3)],
        ['Solid Waste',  vals.waste,  'Tonnes', em.waste.toFixed(3)],
        ['', '', ''],
        ['SUMMARY', '', ''],
        ['Total Monthly CO2 (tCO2e)', '', total.toFixed(2)],
        ['Total Annual CO2 (tCO2e)',  '', annualTotal.toFixed(2)],
        ['Estimated Annual Liability (INR)', '', (annualTotal * rate).toFixed(0)],
        ['Eco-Credits Balance', '', currentAvailableCredits]
    ];

    const csv  = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url;
    a.download = `EcoMetrics_Data_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

// ── Compact number formatters (prevent layout-busting huge strings) ──────
// Indian compact: 1.2 Cr, 45.3 L, 12.5k, 956
function fmtCompact(n) {
    if (n >= 1e7)  return (n / 1e7).toFixed(2)  + ' Cr';
    if (n >= 1e5)  return (n / 1e5).toFixed(2)  + ' L';
    if (n >= 1e3)  return (n / 1e3).toFixed(1)  + 'k';
    return Math.round(n).toLocaleString('en-IN');
}
// Indian currency compact: ₹12.5 Cr, ₹34.2 L, ₹8,400
function fmtINR(n) {
    if (n >= 1e7)  return '₹' + (n / 1e7).toFixed(2) + ' Cr';
    if (n >= 1e5)  return '₹' + (n / 1e5).toFixed(1) + ' L';
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}

function animateValue(obj, start, end, duration) {
    if(!obj) return;
    let t0 = null;
    const step = ts => {
        if (!t0) t0 = ts;
        const prog = Math.min((ts - t0) / duration, 1);
        const val  = start + prog * (end - start);
        // For kpi.total (the tCO₂e h1): show 2 decimals up to 9999, then compact
        if (obj === kpi.total) {
            obj.innerHTML = val >= 10000 ? fmtCompact(val) :
                            new Intl.NumberFormat('en-IN').format(val.toFixed(2));
        } else {
            // Use standard locale formatting for all other counters (restores pristine wallet balance logic)
            obj.innerHTML = new Intl.NumberFormat('en-IN').format(Math.round(val));
        }
        if (prog < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

document.addEventListener('DOMContentLoaded', initApp);
