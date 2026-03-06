import './Concerns.css'

const CONCERN_ROWS = [
  {
    label: 'Physical Health',
    items: [
      { icon: 'fa-hand-holding-medical', name: 'Pain Relief',           subs: ['Back & Neck Pain','Headache & Migraine','Arthritis Pain','Nerve Pain','Menstrual Cramps'] },
      { icon: 'fa-moon',                 name: 'Sleep Support',          subs: ['Insomnia','Anxiety Sleep','Deep Sleep','Jet Lag','Sleep Apnea'] },
      { icon: 'fa-seedling',             name: 'Detox & Gut Health',     subs: ['Liver Detox','Colon Cleanse','Kidney Flush','Blood Purification','Parasite Cleanse'] },
      { icon: 'fa-shield-heart',         name: 'Immunity & Wellness',    subs: ['General Immunity','Cold & Flu','Post-Covid Recovery','Seasonal Immunity','Auto-Immune Support'] },
      { icon: 'fa-lungs',                name: 'Respiratory Health',     subs: ['Asthma Support','Cough & Cold','Bronchitis','Allergic Rhinitis','Tonsil Health'] },
      { icon: 'fa-spa',                  name: 'Stress Management',      subs: ['Anxiety Relief','Depression Support','Mental Fatigue','Burnout Recovery','Mood Balance'] },
      { icon: 'fa-droplet',              name: 'Diabetes Care',          subs: ['Type 2 Support','Pre-Diabetes','Blood Sugar Balance','Insulin Sensitivity','Pancreatic Health'] },
      { icon: 'fa-circle-nodes',         name: 'Liver Health',           subs: ['Fatty Liver','Hepatitis Support','Liver Detox','Jaundice Care','Liver Enzymes'] },
      { icon: 'fa-person-running',       name: 'Joint & Muscle Care',    subs: ['Arthritis','Gout','Muscle Cramps','Osteoporosis','Sports Recovery'] },
      { icon: 'fa-child-reaching',       name: 'Child & Teen Health',    subs: ['Immunity Boost','Brain Development','Digestion','Growth Support','Calcium & Vitamins'] },
    ]
  },
  {
    label: 'Personal Care & Speciality',
    items: [
      { icon: 'fa-face-smile-beam',  name: 'Skin Care',           subs: ['Acne & Pimples','Eczema & Psoriasis','Anti-Aging','Pigmentation','Dry & Oily Skin'] },
      { icon: 'fa-scissors',         name: 'Hair Care',            subs: ['Hair Fall Control','Dandruff','Premature Greying','Hair Growth','Scalp Health'] },
      { icon: 'fa-venus',            name: "Women's Health",       subs: ['PCOS / PCOD','Menopause','Fertility Support','Menstrual Health','Pregnancy Care'] },
      { icon: 'fa-mars',             name: "Men's Health",         subs: ['Testosterone Balance','Prostate Health','Fertility Support','Energy & Stamina','Bodybuilding'] },
      { icon: 'fa-eye',              name: 'Eye Care',             subs: ['Dry Eyes','Cataract Support','Vision Strength','Eye Strain','Diabetic Eye Health'] },
      { icon: 'fa-brain',            name: 'Brain Health',         subs: ['Memory & Focus','Dementia Support','Brain Fog','ADHD Support','Cognitive Boost'] },
      { icon: 'fa-heart-pulse',      name: 'Heart Health',         subs: ['Cholesterol','Blood Pressure','Circulation','Cardiac Support','Vein Health'] },
      { icon: 'fa-weight-scale',     name: 'Weight Management',    subs: ['Weight Loss','Metabolism Boost','Thyroid Weight','Fat Burning','Appetite Control'] },
      { icon: 'fa-tooth',            name: 'Oral Care',            subs: ['Gum Health','Teeth Whitening','Bad Breath','Cavity Prevention','Sensitivity Care'] },
      { icon: 'fa-person-cane',      name: 'Geriatric Care',       subs: ['Bone Density','Memory Support','Mobility','Joint Flexibility','General Vitality'] },
    ]
  },
  {
    label: 'Ayurvedic Speciality Concerns',
    items: [
      { icon: 'fa-circle-dot',          name: 'Thyroid Care',          subs: ['Hypothyroidism','Hyperthyroidism','Thyroid Nodules','Goitre Support','Hormone Balance'] },
      { icon: 'fa-droplets',            name: 'Kidney Health',         subs: ['Kidney Stones','UTI Relief','Kidney Detox','Creatinine Support','Renal Failure Support'] },
      { icon: 'fa-heart',               name: 'Sexual Wellness',       subs: ['Low Libido','Erectile Health','Female Fertility','Male Fertility','Hormone Rebalance'] },
      { icon: 'fa-bone',                name: 'Bone & Joint Health',   subs: ['Calcium Support','Vitamin D','Cartilage Repair','Fracture Recovery','Osteoarthritis'] },
      { icon: 'fa-tint',                name: 'Blood Purification',    subs: ['Skin Detox','Toxin Removal','Anaemia Support','Blood Circulation','Platelet Health'] },
      { icon: 'fa-clock-rotate-left',   name: 'Anti-Aging Care',       subs: ['Collagen Support','Cell Regeneration','Longevity Herbs','Skin Rejuvenation','Anti-Oxidants'] },
      { icon: 'fa-leaf',                name: 'Digestive Health',      subs: ['IBS & Colitis','Constipation','Bloating & Gas','Acidity & GERD','Gut Microbiome'] },
      { icon: 'fa-wind',                name: 'Allergy & Sinusitis',   subs: ['Food Allergy','Seasonal Allergy','Skin Allergy','Dust Allergy','Sinus Relief'] },
      { icon: 'fa-thermometer-half',    name: 'Fever & Infection',     subs: ['Viral Fever','Bacterial Infection','Dengue Support','Typhoid Recovery','Immunity Boost'] },
      { icon: 'fa-bolt',                name: 'Nervous System',        subs: ['Neuropathy','Parkinson\'s Support','Nerve Strength','Sciatica','MS Support'] },
    ]
  }
]

function ConcernCard({ icon, name, subs }) {
  return (
    <div className="concern-card">
      <div className="concern-icon">
        <i className={`fa-solid ${icon}`} />
      </div>
      <span className="concern-name">{name}</span>
      <div className="concern-tooltip">
        <h5>{name}</h5>
        <ul>
          {subs.map(s => <li key={s}>{s}</li>)}
        </ul>
      </div>
    </div>
  )
}

export default function Concerns() {
  return (
    <section className="concerns-section" id="concerns">
      <div className="container">
        <div className="concerns-header reveal">
          <span className="section-label">Targeted Solutions</span>
          <h2 className="section-title">Shop by Concern</h2>
          <p className="section-subtitle">
            Find the right Ayurvedic remedy for your specific health need.
            Hover over any category to see specialised products.
          </p>
        </div>

        <div className="concerns-grid reveal">
          {CONCERN_ROWS.map(row => (
            <>
              <div className="concerns-row-label" key={`label-${row.label}`}>
                <span>{row.label}</span>
              </div>
              {row.items.map(c => (
                <ConcernCard key={c.name} icon={c.icon} name={c.name} subs={c.subs} />
              ))}
            </>
          ))}
        </div>
      </div>
    </section>
  )
}