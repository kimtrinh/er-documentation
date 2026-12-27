// ╔══════════════════════════════════════════════════════════════════╗
// ║  KP/ER Search Index — search-index.js                           ║
// ║  Auto-generated — 443 entries                                ║
// ║                                                                  ║
// ║  ENTRY FORMAT:                                                   ║
// ║    type = type (phrase|calc|algo|neuro|drug|phone|imaging|staff) ║
// ║    i  = emoji icon                                               ║
// ║    t  = title / name  (searched + displayed)                     ║
// ║    s  = subtitle keywords  (searched, shown under title)         ║
// ║    g  = group label  (displayed in results)                      ║
// ║    u  = URL / href                                               ║
// ║                                                                  ║
// ║  TO ADD A NEW ENTRY:                                             ║
// ║    1. Find the right section below                               ║
// ║    2. Copy an existing entry and update n/s/g/u                  ║
// ║    3. Save — changes are live immediately                        ║
// ║                                                                  ║
// ║  SECTIONS IN THIS FILE:                                          ║
// ║    - CORE PAGES  (1 entry)                                 ║
// ║    - DOTPHRASES  (127 entries)                             ║
// ║    - CALCULATORS (13 entries)                              ║
// ║    - SERVICE AGREEMENTS (17 entries)                       ║
// ║    - ALGORITHMS  (29 entries)                              ║
// ║    - NEURO HUB   (10 entries)                              ║
// ║    - VASOPRESSORS (8 entries)                           ║
// ║    - RSI MEDS    (9 entries)                               ║
// ║    - PHONE DIR   (92 entries)                             ║
// ║    - IMAGING     (24 entries)                              ║
// ║    - KEY STAFF   (16 entries)                              ║
// ║    - KAISER DOCS (11 entries)                              ║
// ╚══════════════════════════════════════════════════════════════════╝

const SEARCH_INDEX = [


  // ── CORE PAGES ──────────────────────────────────────────────────────────
  {type:'page',i:'📋',t:'Service Request Board',s:'service request facility maintenance equipment housekeeping IT supply broken missing upvote',g:'Tools',gc:'t-algo',u:'service-requests.html'},

  // ── DOTPHRASES ─────────────────────────────────────────────────────────
  {type:'phrase',i:'📋',t:'PE Rule-Out',s:'.nope  ·  Chest Pain  ·  chest pain dyspnea SOB shortness of breath',g:'Chest Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Aortic Dissection Rule-Out',s:'.nodissection  ·  Chest Pain  ·  chest pain dyspnea SOB shortness of breath',g:'Chest Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'ACS Rule-Out',s:'.noacs  ·  Chest Pain  ·  chest pain dyspnea SOB shortness of breath',g:'Chest Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Pneumothorax Rule-Out',s:'.nopneumo  ·  Chest Pain  ·  chest pain dyspnea SOB shortness of breath',g:'Chest Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Cardiac Tamponade Rule-Out',s:'.notamponade  ·  Chest Pain  ·  chest pain dyspnea SOB shortness of breath',g:'Chest Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'SAH Rule-Out',s:'.nosah  ·  Headache  ·  headache head pain thunderclap migraine',g:'Headache',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Meningitis/Encephalitis Rule-Out',s:'.nomeningitis  ·  Headache  ·  headache head pain thunderclap migraine',g:'Headache',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Stroke Rule-Out',s:'.nostroke  ·  Headache  ·  headache head pain thunderclap migraine',g:'Headache',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Hypertensive Emergency Rule-Out',s:'.nohypertensiveemergency  ·  Headache  ·  headache head pain thunderclap migraine',g:'Headache',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Cerebral Venous Thrombosis Rule-Out',s:'.nocvt  ·  Headache  ·  headache head pain thunderclap migraine',g:'Headache',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'AAA / Aortic Emergency Rule-Out',s:'.noaaa  ·  Abdominal Pain  ·  abdominal pain belly stomach nausea vomiting',g:'Abdominal Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Ectopic Pregnancy Rule-Out',s:'.noectopic  ·  Abdominal Pain  ·  abdominal pain belly stomach nausea vomiting',g:'Abdominal Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Appendicitis Rule-Out',s:'.noappendix  ·  Abdominal Pain  ·  abdominal pain belly stomach nausea vomiting',g:'Abdominal Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Mesenteric Ischemia Rule-Out',s:'.nomesischemia  ·  Abdominal Pain  ·  abdominal pain belly stomach nausea vomiting',g:'Abdominal Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Small Bowel Obstruction Rule-Out',s:'.nosbo  ·  Abdominal Pain  ·  abdominal pain belly stomach nausea vomiting',g:'Abdominal Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Ovarian Torsion Rule-Out',s:'.noovariantorsion  ·  Abdominal Pain  ·  abdominal pain belly stomach nausea vomiting',g:'Abdominal Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Epigastric Pain Rule-Out (Pancreatitis / Hepatitis / Biliary)',s:'.noepigastric  ·  Abdominal Pain  ·  abdominal pain belly stomach nausea vomiting',g:'Abdominal Pain',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Upper GI Bleed Documentation',s:'.nougibleed  ·  GI  ·  GI gastrointestinal bleeding GIB UGIB LGIB',g:'GI',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Lower GI Bleed Documentation',s:'.nolgibleed  ·  GI  ·  GI gastrointestinal bleeding GIB UGIB LGIB',g:'GI',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Liver Failure / Hepatic Encephalopathy',s:'.nohepfailure  ·  GI  ·  GI gastrointestinal bleeding GIB UGIB LGIB',g:'GI',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Bowel Perforation Rule-Out',s:'.nobowelperf  ·  GI  ·  GI gastrointestinal bleeding GIB UGIB LGIB',g:'GI',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Intracranial Injury Rule-Out (Head Trauma)',s:'.nonci  ·  Neuro  ·  neuro neurological weakness numbness paralysis',g:'Neuro',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Seizure Work-Up Documented',s:'.noseizure  ·  Neuro  ·  neuro neurological weakness numbness paralysis',g:'Neuro',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Guillain-Barré Rule-Out',s:'.nogbs  ·  Neuro  ·  neuro neurological weakness numbness paralysis',g:'Neuro',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Cauda Equina Syndrome Rule-Out',s:'.nocaudaequina  ·  Neuro  ·  neuro neurological weakness numbness paralysis',g:'Neuro',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Preeclampsia/Eclampsia Rule-Out',s:'.noeclampsia  ·  OB  ·  OB obstetrics pregnancy gravid prenatal',g:'OB',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'HELLP Syndrome Rule-Out',s:'.nohellp  ·  OB  ·  OB obstetrics pregnancy gravid prenatal',g:'OB',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Placental Abruption Rule-Out',s:'.noabruption  ·  OB  ·  OB obstetrics pregnancy gravid prenatal',g:'OB',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Intussusception Rule-Out',s:'.nointussusception  ·  Peds  ·  pediatric peds child infant',g:'Peds',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Malrotation/Volvulus Rule-Out',s:'.novolvulus  ·  Peds  ·  pediatric peds child infant',g:'Peds',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Epiglottitis Rule-Out',s:'.noepiglottitis  ·  Peds  ·  pediatric peds child infant',g:'Peds',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Non-Accidental Trauma Screen',s:'.nonat  ·  Peds  ·  pediatric peds child infant',g:'Peds',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Mastoiditis Rule-Out',s:'.nomastoiditis  ·  Head & Neck  ·  head neck ENT ear nose throat abscess',g:'Head & Neck',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Peritonsillar Abscess Rule-Out',s:'.nopta  ·  Head & Neck  ·  head neck ENT ear nose throat abscess',g:'Head & Neck',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Retropharyngeal Abscess Rule-Out',s:'.norpha  ·  Head & Neck  ·  head neck ENT ear nose throat abscess',g:'Head & Neck',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Malignant Otitis Externa Rule-Out',s:'.nomalignantotitis  ·  Head & Neck  ·  head neck ENT ear nose throat abscess',g:'Head & Neck',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Temporal Arteritis (GCA) Rule-Out',s:'.nogca  ·  Head & Neck  ·  head neck ENT ear nose throat abscess',g:'Head & Neck',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Lemierre\'s Syndrome Rule-Out',s:'.nolemierres  ·  Head & Neck  ·  head neck ENT ear nose throat abscess',g:'Head & Neck',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Thyroid Storm Rule-Out',s:'.nothyroidstorm  ·  High-Risk Dx  ·  high risk life threatening emergent critical',g:'High-Risk Dx',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Myxedema Coma Rule-Out',s:'.nomyxedema  ·  High-Risk Dx  ·  high risk life threatening emergent critical',g:'High-Risk Dx',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Adrenal Crisis Rule-Out',s:'.noadrenalcrisis  ·  High-Risk Dx  ·  high risk life threatening emergent critical',g:'High-Risk Dx',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Acute Angle-Closure Glaucoma Rule-Out',s:'.noglaucoma  ·  High-Risk Dx  ·  high risk life threatening emergent critical',g:'High-Risk Dx',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Ludwig\'s Angina / Deep Space Neck Infection Rule-Out',s:'.noludsangina  ·  High-Risk Dx  ·  high risk life threatening emergent critical',g:'High-Risk Dx',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Fournier\'s Gangrene Rule-Out',s:'.nofourgangr  ·  High-Risk Dx  ·  high risk life threatening emergent critical',g:'High-Risk Dx',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Central Retinal Artery Occlusion',s:'.nocrao  ·  High-Risk Dx  ·  high risk life threatening emergent critical',g:'High-Risk Dx',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Wernicke\'s Encephalopathy Rule-Out',s:'.noWernicke  ·  High-Risk Dx  ·  high risk life threatening emergent critical',g:'High-Risk Dx',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Against Medical Advice (AMA)',s:'.ama  ·  Disposition  ·  disposition discharge AMA refusal capacity',g:'Disposition',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Shared Decision-Making: Low-Risk Chest Pain Discharge',s:'.sdmlowriskcp  ·  Disposition  ·  disposition discharge AMA refusal capacity',g:'Disposition',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Shared Decision-Making: LP for SAH Rule-Out',s:'.sdmlpsdm  ·  Disposition  ·  disposition discharge AMA refusal capacity',g:'Disposition',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Decision-Making Capacity Confirmed',s:'.capacityok  ·  Disposition  ·  disposition discharge AMA refusal capacity',g:'Disposition',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Return Precautions Documented',s:'.noreturn  ·  Disposition  ·  disposition discharge AMA refusal capacity',g:'Disposition',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Syncope — Low Risk, Discharge',s:'.nosyncope  ·  High-Volume  ·  high volume syncope etoh alcohol altered AMS',g:'High-Volume',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Alcohol Intoxication / Medical Clearance',s:'.etohclearance  ·  High-Volume  ·  high volume syncope etoh alcohol altered AMS',g:'High-Volume',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Altered Mental Status Work-Up',s:'.alteredms  ·  High-Volume  ·  high volume syncope etoh alcohol altered AMS',g:'High-Volume',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Renal Colic / Nephrolithiasis',s:'.flankpain  ·  High-Volume  ·  high volume syncope etoh alcohol altered AMS',g:'High-Volume',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Anaphylaxis Documentation',s:'.noanaphylaxis  ·  Airway / Respiratory  ·  airway respiratory breathing wheezing COPD asthma',g:'Airway / Respiratory',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Angioedema / Airway Threat Assessment',s:'.noangioedema  ·  Airway / Respiratory  ·  airway respiratory breathing wheezing COPD asthma',g:'Airway / Respiratory',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Asthma Exacerbation Severity',s:'.noasthma  ·  Airway / Respiratory  ·  airway respiratory breathing wheezing COPD asthma',g:'Airway / Respiratory',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Acute Pulmonary Edema / CHF Exacerbation',s:'.nochf  ·  Airway / Respiratory  ·  airway respiratory breathing wheezing COPD asthma',g:'Airway / Respiratory',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Aspiration Pneumonia Risk Documentation',s:'.noaspiration  ·  Airway / Respiratory  ·  airway respiratory breathing wheezing COPD asthma',g:'Airway / Respiratory',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Atrial Fibrillation with RVR — Rate Control',s:'.noafib  ·  Cardiology  ·  cardiology cardiac heart arrhythmia rhythm',g:'Cardiology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Bradycardia / Heart Block Documentation',s:'.nobradycardia  ·  Cardiology  ·  cardiology cardiac heart arrhythmia rhythm',g:'Cardiology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Hypertensive Urgency Discharge',s:'.nohypertensiveurgency  ·  Cardiology  ·  cardiology cardiac heart arrhythmia rhythm',g:'Cardiology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'AKI Workup',s:'.noaki  ·  Renal / Metabolic  ·  renal metabolic kidney electrolyte AKI CKD',g:'Renal / Metabolic',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Hyperkalemia Management',s:'.nohyperkalemia  ·  Renal / Metabolic  ·  renal metabolic kidney electrolyte AKI CKD',g:'Renal / Metabolic',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'DKA / HHS Documentation',s:'.nodka  ·  Renal / Metabolic  ·  renal metabolic kidney electrolyte AKI CKD',g:'Renal / Metabolic',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Hyponatremia Workup',s:'.nohyponatremia  ·  Renal / Metabolic  ·  renal metabolic kidney electrolyte AKI CKD',g:'Renal / Metabolic',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Hypoglycemia Workup',s:'.nohypoglycemia  ·  Renal / Metabolic  ·  renal metabolic kidney electrolyte AKI CKD',g:'Renal / Metabolic',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Hypercalcemia Workup',s:'.nohypercalcemia  ·  Renal / Metabolic  ·  renal metabolic kidney electrolyte AKI CKD',g:'Renal / Metabolic',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Epididymo-Orchitis Rule-Out',s:'.noepididymitis  ·  GU / GYN  ·  GU GYN urologic gynecologic',g:'GU / GYN',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Pelvic Inflammatory Disease Documentation',s:'.nopid  ·  GU / GYN  ·  GU GYN urologic gynecologic',g:'GU / GYN',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Urinary Retention Documentation',s:'.nourinaryretention  ·  GU / GYN  ·  GU GYN urologic gynecologic',g:'GU / GYN',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Suicidal Ideation Risk Stratification',s:'.siscreen  ·  Psychiatric  ·  psych psychiatric mental health SI HI suicide',g:'Psychiatric',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Homicidal Ideation Screening',s:'.hiscreen  ·  Psychiatric  ·  psych psychiatric mental health SI HI suicide',g:'Psychiatric',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Agitation / Excited Delirium Documentation',s:'.agitation  ·  Psychiatric  ·  psych psychiatric mental health SI HI suicide',g:'Psychiatric',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Psychiatric Medical Clearance',s:'.psychmedclear  ·  Psychiatric  ·  psych psychiatric mental health SI HI suicide',g:'Psychiatric',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Acetaminophen Overdose Risk Stratification',s:'.noacetaminophen  ·  Toxicology  ·  tox toxicology overdose poisoning OD',g:'Toxicology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Salicylate Toxicity Rule-Out',s:'.nosalicylate  ·  Toxicology  ·  tox toxicology overdose poisoning OD',g:'Toxicology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'TCA Overdose Rule-Out',s:'.notca  ·  Toxicology  ·  tox toxicology overdose poisoning OD',g:'Toxicology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Serotonin Syndrome Rule-Out',s:'.noserotonin  ·  Toxicology  ·  tox toxicology overdose poisoning OD',g:'Toxicology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Anticholinergic Toxidrome Rule-Out',s:'.noanticholinergic  ·  Toxicology  ·  tox toxicology overdose poisoning OD',g:'Toxicology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Opioid Toxicity / Overdose',s:'.noopioidtox  ·  Toxicology  ·  tox toxicology overdose poisoning OD',g:'Toxicology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Heat Stroke Rule-Out',s:'.noheatstroke  ·  Toxicology  ·  tox toxicology overdose poisoning OD',g:'Toxicology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Hypothermia Management',s:'.nohypothermia  ·  Toxicology  ·  tox toxicology overdose poisoning OD',g:'Toxicology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Neutropenic Fever',s:'.noneutropenic  ·  Hematology / Oncology  ·  heme hematology oncology cancer blood',g:'Hematology / Oncology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Sickle Cell Crisis Documentation',s:'.nosicklecell  ·  Hematology / Oncology  ·  heme hematology oncology cancer blood',g:'Hematology / Oncology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Hyperviscosity Syndrome Rule-Out',s:'.nohyperviscosity  ·  Hematology / Oncology  ·  heme hematology oncology cancer blood',g:'Hematology / Oncology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Tumor Lysis Syndrome Rule-Out',s:'.notumourlysis  ·  Hematology / Oncology  ·  heme hematology oncology cancer blood',g:'Hematology / Oncology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Septic Arthritis Rule-Out',s:'.nosepticjoint  ·  Infectious Disease  ·  infectious disease infection fever sepsis',g:'Infectious Disease',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Osteomyelitis Rule-Out',s:'.noosteo  ·  Infectious Disease  ·  infectious disease infection fever sepsis',g:'Infectious Disease',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Endocarditis Risk Documentation',s:'.noendocarditis  ·  Infectious Disease  ·  infectious disease infection fever sepsis',g:'Infectious Disease',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Acute Limb Ischemia Rule-Out',s:'.nolimbischemia  ·  Vascular  ·  vascular ischemia blood vessel clot DVT PE',g:'Vascular',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'DVT Rule-Out',s:'.nodvt  ·  Vascular  ·  vascular ischemia blood vessel clot DVT PE',g:'Vascular',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Compartment Syndrome Rule-Out',s:'.nocompartment  ·  Vascular  ·  vascular ischemia blood vessel clot DVT PE',g:'Vascular',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Retinal Detachment Rule-Out',s:'.noretinaldetach  ·  Ophthalmology  ·  ophthalmology eye vision ocular',g:'Ophthalmology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Orbital vs Preseptal Cellulitis',s:'.noorbitalcellulitis  ·  Ophthalmology  ·  ophthalmology eye vision ocular',g:'Ophthalmology',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Scaphoid Fracture Rule-Out',s:'.noscaphoid  ·  MSK / Trauma  ·  MSK musculoskeletal trauma fracture dislocation',g:'MSK / Trauma',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Spinal Cord Injury / SCIWORA Rule-Out',s:'.nospinalcord  ·  MSK / Trauma  ·  MSK musculoskeletal trauma fracture dislocation',g:'MSK / Trauma',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Lisfranc Injury Rule-Out',s:'.nolisfranc  ·  MSK / Trauma  ·  MSK musculoskeletal trauma fracture dislocation',g:'MSK / Trauma',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Domestic Violence Screening',s:'.dvscreen  ·  Social / Legal  ·  social legal capacity EMTALA domestic violence DV',g:'Social / Legal',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Animal / Dog Bite — Rabies Risk & Mandated Report',s:'.animalbite  ·  Social / Legal  ·  dog bite  ·  dogbite  ·  animal bite  ·  cat bite  ·  rabies  ·  PEP  ·  quarantine  ·  17 CCR 2606  ·  bite report form  ·  animal control  ·  mandated reporting  ·  social legal',g:'Social / Legal',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'CMR / DMV Report — Lapses of Consciousness',s:'.cmrdmv  ·  Social / Legal  ·  DMV  ·  DMV reporting form  ·  CMR  ·  confidential morbidity report  ·  CDPH 110c  ·  lapses of consciousness  ·  seizure driving  ·  syncope driving  ·  do not drive  ·  mandated reporting  ·  social legal',g:'Social / Legal',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Elder / Dependent Adult Abuse Report (APS)',s:'.apsreport  ·  Social / Legal  ·  APS  ·  adult protective services  ·  elder abuse  ·  dependent adult  ·  SOC 341  ·  neglect  ·  financial exploitation  ·  mandated reporting  ·  social legal',g:'Social / Legal',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Capacity to Refuse Imaging / Procedure',s:'.refusalimaging  ·  Social / Legal  ·  social legal capacity EMTALA domestic violence DV',g:'Social / Legal',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'EMTALA Medical Screening Exam',s:'.emtala  ·  Social / Legal  ·  social legal capacity EMTALA domestic violence DV',g:'Social / Legal',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'High-Risk Wound Exploration',s:'.woundexplore  ·  Wound / Derm  ·  wound derm skin abscess laceration cellulitis',g:'Wound / Derm',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Abscess I&D Documentation',s:'.abscessid  ·  Wound / Derm  ·  wound derm skin abscess laceration cellulitis',g:'Wound / Derm',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Soft Tissue Infection — Severity Assessment',s:'.nonecksofttissue  ·  Wound / Derm  ·  wound derm skin abscess laceration cellulitis',g:'Wound / Derm',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Thoracentesis Documentation',s:'.procthoracentesis  ·  Procedures  ·  procedure thoracentesis paracentesis pericardiocentesis',g:'Procedures',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Paracentesis Documentation',s:'.procparacentesis  ·  Procedures  ·  procedure thoracentesis paracentesis pericardiocentesis',g:'Procedures',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Cardioversion Documentation',s:'.proccardioversion  ·  Procedures  ·  procedure thoracentesis paracentesis pericardiocentesis',g:'Procedures',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Pericardiocentesis Documentation',s:'.procpericardiocentesis  ·  Procedures  ·  procedure thoracentesis paracentesis pericardiocentesis',g:'Procedures',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Sepsis Screening',s:'.nosepsis  ·  Other',g:'Other',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Testicular Torsion Rule-Out',s:'.notorsion  ·  Other',g:'Other',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Spinal Epidural Abscess Rule-Out',s:'.nosea  ·  Other',g:'Other',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Necrotizing Fasciitis Rule-Out',s:'.nonecfasc  ·  Other',g:'Other',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Carbon Monoxide Poisoning Rule-Out',s:'.noco  ·  Other',g:'Other',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Lumbar Puncture',s:'.consentlp  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Central Line (CVC)',s:'.consentcl  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Endotracheal Intubation / RSI',s:'.consentintubation  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Procedural Sedation',s:'.consentprocsedation  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Chest Tube / Tube Thoracostomy',s:'.consentchesttube  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Thoracentesis',s:'.consentthoracentesis  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Paracentesis',s:'.consentparacentesis  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Cardioversion (Elective)',s:'.consentcard  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Transcutaneous Pacing',s:'.consentpacing  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Pericardiocentesis',s:'.consentpericardio  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Laceration Repair',s:'.consentlaceration  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Incision & Drainage (I&D)',s:'.consentidabscess  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},
  {type:'phrase',i:'📋',t:'Consent — Fracture / Dislocation Reduction',s:'.consentfracturereduction  ·  Consent  ·  consent informed procedure',g:'Consent',gc:'t-phrase',u:'dotphrase.html'},

  // ── CALCULATORS ────────────────────────────────────────────────────────
  {type:'calc',i:'🧮',t:'PERC Rule',s:'PE rule-out  ·  8 low-risk criteria  ·  pulmonary embolism',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-wellspe'},
  {type:'calc',i:'🧮',t:'Wells PE Score',s:'PE pre-test probability  ·  clinical decision rule',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-wellspe'},
  {type:'calc',i:'🧮',t:'HEART Score',s:'ACS risk  ·  MACE 6-week risk  ·  troponin  ·  chest pain',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-heart'},
  {type:'calc',i:'🧮',t:'YEARS Algorithm',s:'PE  ·  d-dimer threshold  ·  CT reduction strategy  ·  hemoptysis  ·  DVT signs',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-years'},
  {type:'calc',i:'🧮',t:'Wells DVT Score',s:'DVT probability  ·  D-dimer threshold  ·  deep vein thrombosis',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-wellsdvt'},
  {type:'calc',i:'🧮',t:'ABCD2 Score',s:'TIA  ·  early stroke risk  ·  admission vs follow-up  ·  neurology',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-abcd2'},
  {type:'calc',i:'🧮',t:'NIHSS',s:'NIH Stroke Scale  ·  acute stroke severity  ·  thrombolysis  ·  thrombectomy  ·  neurology',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-nihss'},
  {type:'calc',i:'🧮',t:'CHA2DS2-VASc Score',s:'atrial fibrillation  ·  stroke risk  ·  anticoagulation discussion',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-cha2ds2vasc'},
  {type:'calc',i:'🧮',t:'Canadian CT Head Rule',s:'Head trauma  ·  CT indication  ·  minor head injury  ·  GCS',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-cthead'},
  {type:'calc',i:'🧮',t:'LRINEC Score',s:'Necrotizing fasciitis  ·  soft tissue infection  ·  necrotizing',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-softtissue'},
  {type:'calc',i:'🧮',t:'Fournier Gangrene Score (FGSI)',s:'Fournier\'s gangrene  ·  mortality risk  ·  prognostic severity index',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-softtissue'},
  {type:'calc',i:'🧮',t:'SIRS Criteria',s:'Sepsis  ·  systemic inflammatory response  ·  fever tachycardia',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-softtissue'},
  {type:'calc',i:'🧮',t:'qSOFA',s:'Sepsis  ·  quick SOFA  ·  organ dysfunction  ·  ICU',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-softtissue'},
  {type:'calc',i:'🧮',t:'Shock Index',s:'Hemodynamic instability  ·  HR/SBP ratio  ·  hemorrhage',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-softtissue'},
  {type:'calc',i:'🧮',t:'Centor / McIsaac Score',s:'Strep pharyngitis  ·  throat culture  ·  antibiotics',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-centor'},
  {type:'calc',i:'🧮',t:'PECARN Pediatric Head Injury',s:'Peds head trauma  ·  CT indication  ·  children',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-pecarn'},
  {type:'calc',i:'🧮',t:'Peds Fever Risk Stratification',s:'Febrile infant  ·  0-60 days  ·  sepsis workup  ·  LP',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-pedsfever'},
  {type:'calc',i:'🧮',t:'Canadian Syncope Risk Score (CSRS)',s:'syncope  ·  CSRS  ·  30-day serious adverse event  ·  troponin  ·  QTc  ·  disposition  ·  cardiac monitoring',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-syncope'},
  {type:'calc',i:'🧮',t:'Canadian C-Spine Rule',s:'cervical spine  ·  neck trauma  ·  C-spine imaging  ·  rotation 45 degrees  ·  CCR  ·  dangerous mechanism  ·  clearance',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-cspine'},
  {type:'calc',i:'🧮',t:'NEXUS C-Spine Criteria',s:'cervical spine  ·  neck trauma  ·  low-risk criteria  ·  midline tenderness  ·  distracting injury  ·  intoxication',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-cspine'},
  {type:'calc',i:'🧮',t:'Glasgow-Blatchford Score (GBS)',s:'upper GI bleed  ·  UGIB  ·  hematemesis  ·  melena  ·  BUN  ·  endoscopy  ·  outpatient management',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-gibleed'},
  {type:'calc',i:'🧮',t:'COWS — Clinical Opiate Withdrawal Scale',s:'opioid withdrawal  ·  COWS 8  ·  buprenorphine induction  ·  MAT  ·  precipitated withdrawal  ·  bupe',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-withdrawal'},
  {type:'calc',i:'🧮',t:'CIWA-Ar — Alcohol Withdrawal',s:'alcohol withdrawal  ·  CIWA  ·  benzodiazepine  ·  phenobarbital  ·  symptom-triggered  ·  delirium tremens  ·  seizure',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-withdrawal'},
  {type:'calc',i:'🧮',t:'sPESI — Simplified PE Severity Index',s:'pulmonary embolism  ·  outpatient PE  ·  30-day mortality  ·  disposition  ·  PESI  ·  confirmed PE',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-wellspe'},
  {type:'calc',i:'🧮',t:'Creatinine Clearance (Cockcroft-Gault)',s:'CrCl  ·  creatinine clearance  ·  Cockcroft-Gault  ·  renal dosing  ·  DOAC dose  ·  apixaban  ·  rivaroxaban  ·  dabigatran  ·  enoxaparin  ·  eGFR  ·  ideal body weight  ·  adjusted body weight',g:'Calculator',gc:'t-calc',u:'calculators.html#calc-crcl'},

  // ── SERVICE AGREEMENTS ─────────────────────────────────────────────────
  {type:'sa',i:'👂',t:'EM & Head and Neck Surgery — Practice Guidelines',s:'head and neck surgery  ·  HNS  ·  ENT  ·  otolaryngology  ·  practice guidelines  ·  urgent referral  ·  secure chat  ·  do not call at night  ·  on-call',g:'Service Agreement',gc:'t-algo',u:'head-neck-surgery.html#referrals'},
  {type:'algo',i:'👂',t:'Head & Neck Surgery (Algorithms)',s:'head and neck  ·  HNS  ·  ENT  ·  otolaryngology  ·  algorithms page  ·  HEENT',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-head-neck'},
  {type:'sa',i:'👂',t:'Epistaxis (Nosebleed) — HNS Guideline',s:'epistaxis  ·  nosebleed  ·  nasal packing  ·  TXA  ·  tranexamic acid  ·  nebulized TXA  ·  anticoagulation  ·  head and neck  ·  HNS',g:'Service Agreement',gc:'t-algo',u:'head-neck-surgery.html#epistaxis'},
  {type:'sa',i:'👂',t:'Tonsil Bleed — Pediatric & Adult',s:'tonsil bleed  ·  post-tonsillectomy hemorrhage  ·  tonsillectomy  ·  clot  ·  TXA  ·  observation  ·  pediatric  ·  adult  ·  head and neck  ·  HNS',g:'Service Agreement',gc:'t-algo',u:'head-neck-surgery.html#tonsil-bleed'},
  {type:'sa',i:'👂',t:'Facial Fractures — Referral Routing',s:'facial fracture  ·  nasal fracture  ·  mandible fracture  ·  orbital fracture  ·  entrapment  ·  oculoplastics  ·  zygomatic  ·  maxillary  ·  facial laceration  ·  plastic surgery  ·  ophthalmology  ·  HNS',g:'Service Agreement',gc:'t-algo',u:'head-neck-surgery.html#facial-fractures'},
  {type:'sa',i:'👂',t:'Peritonsillar Abscess (PTA) — HNS Guideline',s:'peritonsillar abscess  ·  PTA  ·  quinsy  ·  Unasyn  ·  clindamycin  ·  ceftriaxone  ·  dexamethasone  ·  Augmentin  ·  tonsillectomy  ·  head and neck  ·  HNS',g:'Service Agreement',gc:'t-algo',u:'head-neck-surgery.html#pta'},
  {type:'sa',i:'👂',t:'Ear Pain & Mastoiditis — HNS Guideline',s:'ear pain  ·  otitis  ·  mastoiditis  ·  facial nerve  ·  facial palsy  ·  postauricular  ·  head and neck  ·  HNS',g:'Service Agreement',gc:'t-algo',u:'head-neck-surgery.html#ear-pain'},
  {type:'sa',i:'👂',t:'Sudden Hearing Loss — HNS Guideline',s:'sudden hearing loss  ·  sudden sensorineural hearing loss  ·  SSNHL  ·  prednisone  ·  audiology  ·  cerumen  ·  head and neck  ·  HNS',g:'Service Agreement',gc:'t-algo',u:'head-neck-surgery.html#hearing-loss'},
  {type:'sa',i:'📄',t:'Head & Neck Surgery Guideline — Official PDF',s:'head and neck surgery PDF  ·  official guideline  ·  HNS practice guidelines  ·  SharePoint  ·  download',g:'Service Agreement',gc:'t-algo',u:'head-neck-surgery.html#pdf'},
  {type:'sa',i:'📑',t:'Necrotizing Fasciitis',s:'necrotizing fasciitis  ·  soft tissue infection  ·  LRINEC  ·  gas gangrene  ·  surgical emergency  ·  transfer',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#necfasc'},
  {type:'sa',i:'📑',t:'Pediatric Appendicitis',s:'peds appendicitis  ·  PAS score  ·  pediatric surgery  ·  children  ·  transfer  ·  GMC STMC',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#pedsappendix'},
  {type:'sa',i:'📑',t:'Urology Service Agreement',s:'urology  ·  renal colic  ·  urolithiasis  ·  stone  ·  torsion  ·  urinary retention  ·  hematuria  ·  Fournier  ·  four-tier',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#urology'},
  {type:'sa',i:'📑',t:'Hip Fracture — Ortho/Medicine',s:'hip fracture  ·  orthopedics  ·  internal medicine  ·  dual consult  ·  surgical planning  ·  admit',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#hipfracture'},
  {type:'sa',i:'📑',t:'IM & General Surgery Admissions',s:'internal medicine  ·  general surgery  ·  biliary  ·  cholecystitis  ·  bowel obstruction  ·  diverticulitis  ·  routing  ·  admission',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#imgsurg'},
  {type:'algo',i:'💗',t:'Atrial Fibrillation / Flutter',s:'afib  ·  atrial fibrillation  ·  flutter  ·  rate control  ·  cardioversion  ·  diltiazem  ·  metoprolol  ·  CHA2DS2-VASc  ·  anticoagulation  ·  echocardiography  ·  cardiology',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-afib'},
  {type:'sa',i:'📑',t:'Prolonged ED LOS (PLOS)',s:'PLOS  ·  prolonged LOS  ·  length of stay  ·  hospital medicine  ·  CWD  ·  observation  ·  disposition barrier',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#plos'},
  {type:'sa',i:'🛏️',t:'Prolonged ED LOS (PLOS) — Admission for Continued Placement',s:'prolonged length of stay  ·  PLOS  ·  LOS  ·  boarding  ·  boarder  ·  24 hours  ·  no disposition  ·  care without delay  ·  CWD  ·  admission for continued placement  ·  internal medicine  ·  hospital medicine  ·  observation  ·  consult  ·  member  ·  non-member  ·  daytime  ·  social admit  ·  holding  ·  service line agreement',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#plos'},
  {type:'sa',i:'📑',t:'Non-member Transfer Process',s:'non-member  ·  transfer  ·  authorization  ·  managed care  ·  commercial  ·  medicare  ·  medi-cal  ·  secure chat  ·  one hour rule  ·  PLOS pilot',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#nonmember-transfer'},
  {type:'sa',i:'📑',t:'Adult Primary Care & EM',s:'adult primary care  ·  family medicine  ·  chronic disease  ·  outpatient  ·  referral  ·  consult agreement',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#adultprimarycare'},
  {type:'sa',i:'📑',t:'OB-GYN, Urgent Care & EM',s:'obstetrics  ·  gynecology  ·  OB GYN  ·  pregnancy  ·  pelvic pain  ·  bleeding  ·  urgent care  ·  consult',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#obgyn-uc-em'},
  {type:'sa',i:'🤰',t:'OB/L&D — Viable Pregnancy Transfer from ED',s:'labor and delivery  ·  L&D  ·  viable pregnancy  ·  transfer  ·  FMC  ·  OMC  ·  monitoring  ·  do not discharge  ·  trackboard  ·  encounter  ·  OB  ·  obstetrics  ·  ED clerk  ·  Schwartzwald  ·  Kim',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#ld-viable-pregnancy-transfer'},
  {type:'sa',i:'📑',t:'Psychiatry & ED Service Agreement',s:'psychiatry  ·  psych  ·  behavioral health  ·  mental health  ·  5150  ·  hold  ·  agitation  ·  involuntary  ·  IM hospitalists',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#psych-ed'},
  {type:'sa',i:'📑',t:'Neurosurgery ED Transfer Agreement',s:'neurosurgery  ·  neuro  ·  brain bleed  ·  ICH  ·  SDH  ·  EDH  ·  intracranial hemorrhage  ·  spinal cord  ·  spine  ·  transfer',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#neurosurg-transfer'},
  {type:'sa',i:'📑',t:'SNF to Emergency Medicine',s:'SNF  ·  skilled nursing facility  ·  transfer  ·  return to SNF  ·  disposition  ·  ED bounce-back  ·  rehab',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#snf-em'},
  {type:'sa',i:'📑',t:'Ophthalmology & EM',s:'ophthalmology  ·  eye  ·  vision  ·  ocular emergency  ·  retinal detachment  ·  globe rupture  ·  acute angle closure glaucoma  ·  consult',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#ophtho-em'},
  {type:'sa',i:'📑',t:'Hospitalist / Intensivist / Cardiologist & EM',s:'hospitalist  ·  intensivist  ·  cardiologist  ·  ICU  ·  critical care  ·  STEMI  ·  cardiac arrest  ·  multi-service  ·  admit',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#hosp-intensivist-cards'},
  {type:'sa',i:'📑',t:'Pediatrics & EM Transfer (OMC → FMC)',s:'pediatrics  ·  peds  ·  children  ·  transfer  ·  OMC  ·  FMC  ·  Fontana  ·  Ontario  ·  inter-facility',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#peds-em-transfer'},
  {type:'sa',i:'📑',t:'IM & Code Sepsis Agreement',s:'sepsis  ·  code sepsis  ·  SIRS  ·  qSOFA  ·  lactate  ·  blood cultures  ·  antibiotics  ·  septic shock  ·  vasopressors  ·  bundle',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#im-codesepsis'},
  {type:'sa',i:'📑',t:'SBCSD & Kaiser — Shared Patient Care',s:'SBCSD  ·  sheriff  ·  San Bernardino  ·  Kaiser  ·  detained  ·  inmate  ·  law enforcement  ·  shared care  ·  inter-agency  ·  custody',g:'Service Agreement',gc:'t-algo',u:'service-agreements.html#sbcsd-kaiser'},

  // ── HOSPITAL PROTOCOLS ─────────────────────────────────────────────────
  {type:'sa',i:'🏥',t:'Code Blue — Cardiac/Respiratory',s:'code blue  ·  cardiac arrest  ·  respiratory arrest  ·  CPR  ·  resuscitation  ·  fontana  ·  ontario  ·  FMC  ·  OMC',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#code-blue'},
  {type:'sa',i:'🏥',t:'Code Sepsis Protocol',s:'code sepsis  ·  sepsis  ·  SIRS  ·  qSOFA  ·  lactate  ·  antibiotics  ·  septic shock  ·  bundle  ·  protocol',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#code-sepsis'},
  {type:'sa',i:'❤️‍🔥',t:'STEMI Patients — Receiving Centers & Protocol',s:'STEMI  ·  ST elevation  ·  acute MI  ·  myocardial infarction  ·  cath lab  ·  PCI  ·  receiving center  ·  St Bernadine  ·  Loma Linda  ·  San Antonio Community  ·  AMR transport  ·  EKG fax  ·  ICEMA  ·  Kaiser Fontana  ·  Ontario  ·  clerk activation  ·  911  ·  SRF  ·  heparin  ·  nitropaste  ·  ASA  ·  dopamine  ·  lidocaine  ·  procainamide  ·  door-in door-out',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#stemi-protocol'},
  {type:'sa',i:'🧠',t:'Code 24 / Code Stroke — BEFAST',s:'code 24  ·  code stroke  ·  tenecteplase  ·  TNK  ·  extended window  ·  4.5 to 24 hours  ·  thrombectomy  ·  LVO  ·  CT perfusion  ·  telestroke  ·  BEFAST  ·  balance eyes face arms speech time  ·  NIHSS  ·  teleneurologist  ·  323-699-4444  ·  last seen normal  ·  LSN  ·  wake up stroke  ·  CODE24 CTH  ·  CODE24 CTA  ·  intracranial occlusion  ·  ETAP  ·  CSC transfer  ·  thrombectomy  ·  LVO  ·  EDHelp smartphrase  ·  6-24 hours',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#code-24-stroke'},
  {type:'sa',i:'🏥',t:'Trauma Guidelines',s:'trauma  ·  trauma activation  ·  trauma guidelines  ·  injury  ·  mechanism  ·  level 1  ·  level 2  ·  criteria',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#trauma-guidelines'},
  {type:'sa',i:'🏥',t:'Trauma Triage',s:'trauma triage  ·  trauma criteria  ·  activation  ·  injury  ·  mechanism  ·  level  ·  protocol',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#trauma-triage'},
  {type:'sa',i:'🏥',t:'MD Restraint Cheat Sheet',s:'restraint  ·  chemical restraint  ·  physical restraint  ·  behavioral  ·  violent  ·  clinical  ·  non-violent  ·  four point  ·  4-point  ·  hard restraints  ·  hard wrist bilateral  ·  hard ankle bilateral  ·  soft wrists  ·  least restrictive  ·  renewal order  ·  CMS audit  ·  agitation  ·  violent patient  ·  documentation  ·  quick reference',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#md-restraint'},
  {type:'sa',i:'🩻',t:'Imaging Utilization — Avoiding Fallouts',s:'imaging utilization  ·  iMagic  ·  fallout  ·  outlier  ·  radiology stewardship  ·  head CT syncope  ·  echo dyspnea BNP  ·  D-dimer  ·  DVT ultrasound  ·  Wells score  ·  bilateral DVT  ·  CT head  ·  MRI brain  ·  CT abdomen pelvis  ·  CT angio chest  ·  standard deviation  ·  ordering guide',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#imaging-utilization'},
  {type:'sa',i:'📋',t:'Restraint Orders — Behavioral vs Clinical',s:'restraint orders  ·  behavioral restraint  ·  clinical restraint  ·  violent  ·  non-violent  ·  soft restraints  ·  hard restraints  ·  2 point  ·  4 point  ·  poseys  ·  vests  ·  face-to-face  ·  order expiration  ·  renewal  ·  RN  ·  MD  ·  self-destructive  ·  pulling at tubes  ·  pulling at lines  ·  fall precaution  ·  calendar day  ·  quick reference',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#restraint-orders'},
  {type:'sa',i:'🏥',t:'Urine GC/Chlamydia Order Guide (<12 yrs)',s:'urine GC  ·  chlamydia  ·  gonorrhea  ·  STI  ·  pediatric  ·  abuse  ·  sexual assault  ·  labs  ·  order  ·  12 years',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#urine-gc-chlamydia'},
  {type:'sa',i:'🕊️',t:'Medical Wean / End of Life Management',s:'medical wean  ·  end of life  ·  EOL  ·  palliative  ·  comfort care  ·  terminal extubation  ·  withdrawal of care  ·  ventilator wean  ·  pressors  ·  ICU  ·  hospice  ·  goals of care  ·  DNR  ·  DNI  ·  dying  ·  morphine drip',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#medical-wean-eol'},
  {type:'sa',i:'🧠',t:'Dementia w/ Behavioral Disturbance — ED Workflow',s:'geriatric delirium  ·  agitated elderly  ·  consult internal medicine  ·  1:1 sitter  ·  IM medications  ·  geriatrics on call  ·  placement  ·  Seroquel  ·  trazodone  ·  dementia  ·  behavioral disturbance  ·  BPSD  ·  agitation  ·  elderly  ·  geriatric  ·  delirium  ·  confusion  ·  sundowning  ·  psychiatric  ·  behavioral management  ·  ED workflow',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#dementia-behavioral-ed'},
  {type:'sa',i:'💉',t:'IV Versed — ED RN Scope Clarification',s:'IV versed  ·  midazolam  ·  RN scope  ·  nurse scope  ·  procedural sedation  ·  contingent workers  ·  travelers  ·  registry  ·  anxiolysis  ·  conscious sedation  ·  benzodiazepine  ·  clarification  ·  FAQ',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#iv-versed-rn-scope'},
  {type:'sa',i:'🆘',t:'Emergency Release & Hemorrhage Protocol — Blood Products',s:'emergency release  ·  hemorrhage protocol  ·  massive transfusion  ·  MTP  ·  uncrossmatched  ·  blood bank  ·  RBC  ·  packed red blood cells  ·  fresh frozen plasma  ·  FFP  ·  platelets pheresis  ·  waiver form  ·  fontana  ·  ontario  ·  FMC  ·  OMC  ·  transfusion committee  ·  NS.GNS.IVT.016  ·  ext 42984  ·  ext 28080  ·  group O negative  ·  ABO compatible  ·  KPPI  ·  type and screen  ·  crossmatch  ·  labor and delivery  ·  emergency department  ·  OR',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#emergency-hemorrhage-protocol'},
  {type:'sa',i:'🩸',t:'PNL Adult Acute Transfusion Reaction — Order Set',s:'PNL adult acute transfusion reaction  ·  order set  ·  KPHC  ·  Epic  ·  minor transfusion reaction  ·  major transfusion reaction  ·  febrile  ·  allergic  ·  hemolytic  ·  anaphylactic  ·  anaphylaxis  ·  TRALI  ·  TACO  ·  chills  ·  pruritus  ·  urticaria  ·  hives  ·  respiratory distress  ·  hemoglobinuria  ·  hypotension  ·  hypertension  ·  angioedema  ·  chest pain  ·  flank pain  ·  back pain  ·  jaundice  ·  oliguria  ·  anuria  ·  disseminated bleeding  ·  anesthetized patient  ·  clerical check  ·  ISTR  ·  investigation suspected transfusion reaction  ·  STAT EDTA sample  ·  pathologist  ·  initial workup  ·  acetaminophen  ·  Tylenol 650  ·  Ofirmev  ·  antipyretic  ·  diphenhydramine  ·  Benadryl  ·  antihistamine  ·  epinephrine 0.3 mg IM  ·  anterolateral thigh  ·  every 10 minutes  ·  methylprednisolone  ·  Solu-Medrol 125 mg IV  ·  severe transfusion reaction  ·  stop transfusion  ·  normal saline  ·  donor unit  ·  wristband  ·  blood product reaction  ·  Kaiser  ·  FMC  ·  OMC',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#pnl-acute-transfusion-reaction'},
  {type:'sa',i:'🩸',t:'Bloodborne Pathogen Post-Exposure Protocol',s:'bloodborne pathogen  ·  BBP  ·  post-exposure  ·  needle stick  ·  sharps injury  ·  HIV  ·  HepC  ·  HepB  ·  HBsAG  ·  HBsAb  ·  rapid HIV  ·  PEP  ·  prophylaxis  ·  occupational exposure  ·  mucous membrane  ·  percutaneous  ·  KOJ  ·  Kaiser on the Job  ·  employee health  ·  DWC-1  ·  SRI  ·  supervisor report of injury  ·  Sedgwick  ·  Teresa Gwinn  ·  Sherri Fuchs  ·  Christine Petrovick  ·  Dr Perez  ·  source patient labs  ·  Fontana  ·  Ontario  ·  FMC  ·  OMC',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#bbp-exposure-protocol'},
  {type:'sa',i:'🏥',t:'Last Hour Assignment Protocol',s:'last hour  ·  assignment  ·  end of shift  ·  late arrivals  ·  coverage  ·  staffing  ·  protocol',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#last-hour-assignment'},
  {type:'sa',i:'📊',t:'FMC Shift PSG Assignments',s:'FMC  ·  shift  ·  PSG  ·  point scoring guide  ·  patient assignments  ·  triage  ·  ESI  ·  hourly points  ·  mod pod  ·  longest waiting  ·  staffing  ·  workload distribution',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#fmc-psg-assignments'},
  {type:'sa',i:'🔁',t:'FMC Signout Assignments',s:'signout  ·  sign-out  ·  shift handoff  ·  who do I sign out to  ·  receiving provider  ·  oncoming  ·  off-going  ·  regular schedule  ·  holiday schedule  ·  5a-3p  ·  6a-4p  ·  8a-8p  ·  12p-10p  ·  1p-11p  ·  2p-12a  ·  3p-1a  ·  6p-4a  ·  8p-8a  ·  9p-7a  ·  10p-8a  ·  FLEX 6p-6a  ·  SPLIT  ·  mod pod  ·  FMC  ·  fontana',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#fmc-signout-assignments'},
  {type:'sa',i:'🏥',t:'Rx Sign-Out Workflow',s:'rx  ·  prescription  ·  sign-out  ·  handoff  ·  controlled substance  ·  narcotics  ·  workflow  ·  pharmacy',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#rx-signout'},
  {type:'sa',i:'🏥',t:'Inbasket Abnormal Results Workflow',s:'inbasket  ·  abnormal results  ·  pending labs  ·  follow-up  ·  critical value  ·  notification  ·  workflow',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#inbasket-results'},
  {type:'sa',i:'🧪',t:'C. diff Two-Step Testing (PCR → Toxin EIA)',s:'c diff  ·  cdiff  ·  c difficile  ·  clostridioides  ·  two-step testing  ·  PCR  ·  toxin EIA  ·  antigen  ·  reflex  ·  colonization  ·  contact plus precautions  ·  soap and water  ·  no repeat testing 7 days  ·  infection prevention',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#cdiff-two-step'},
  {type:'sa',i:'😷',t:'TB Rule-Out — AIIR, MTB PCR & AFB',s:'TB  ·  tuberculosis  ·  rule out  ·  MTB PCR  ·  AFB sputum  ·  acid fast bacilli  ·  AIIR  ·  negative pressure room  ·  rooms 10 33  ·  airborne precautions  ·  N95  ·  pulmonology  ·  infectious disease  ·  public health discharge approval  ·  San Bernardino',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#tb-rule-out-ed'},
  {type:'sa',i:'🦠',t:'Emerging Infectious Disease — ED Ebola Screening',s:'EID  ·  emerging infectious disease  ·  ebola  ·  screening tool  ·  viral hemorrhagic fever  ·  VHF special precautions  ·  PAPR  ·  N95  ·  PPE  ·  outbreak geography  ·  triage navigator  ·  isolate  ·  infection prevention',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#eid-ebola-screening'},
  {type:'sa',i:'📝',t:'Procedural Sedation — Document Before You Sedate',s:'procedural sedation  ·  conscious sedation  ·  documentation  ·  consent  ·  sedation note  ·  smart tab  ·  note writer procedures  ·  CMS audit  ·  pre-procedure risk assessment  ·  PICC consent  ·  ortho reduction consent  ·  addendum before disposition',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#sedation-documentation'},
  {type:'sa',i:'🏠',t:'AMCA — Advanced Medical Care at Home (ED Enrollment)',s:'AMCA  ·  advanced medical care at home  ·  hospital at home  ·  enrollment  ·  CHF  ·  pneumonia  ·  COPD  ·  IV antibiotics  ·  IV diuretics  ·  IV steroids  ·  home kit  ·  readmission  ·  boarding  ·  after hours  ·  nocturnist  ·  no admit order  ·  B1604  ·  care without delay',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#amca-ed-enrollment'},
  {type:'sa',i:'💊',t:'Antibiotics with a Viral Dx — HEDIS Coding',s:'antibiotic stewardship  ·  HEDIS  ·  acute bronchitis  ·  bronchiolitis  ·  URI  ·  upper respiratory infection  ·  viral diagnosis  ·  coding  ·  review email  ·  sinusitis  ·  pneumonia  ·  cough  ·  fever  ·  diagnosis selection',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#abx-viral-dx-coding'},
  {type:'sa',i:'🚑',t:'Discharge Disposition — SNF Returns vs Transfers',s:'SNF  ·  skilled nursing facility  ·  DC to SNF  ·  discharge disposition  ·  interfacility transfer form  ·  IFT  ·  board and care  ·  discharge home  ·  non-Kaiser  ·  non-KFH  ·  nursing home return',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#snf-discharge-disposition'},
  {type:'sa',i:'⚙️',t:'Abnormal Result Routing — CC Results → Named RN',s:'abnormal result routing  ·  CC results  ·  referral dr advice  ·  result note  ·  accept close  ·  Janna Bonjoc  ·  Susan Marie Carlin  ·  Mercedes Gonzales de la Torre  ·  Samantha Jones  ·  abnormal nurses  ·  CODE 24  ·  stroke  ·  CTA brain neck  ·  follow-up  ·  inbasket  ·  2026 meeting  ·  workflow',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#abnl-result-routing'},
  {type:'sa',i:'🩺',t:'Swallow Screen — All Dizzy / Stroke-Workup Pts',s:'swallow screen  ·  RN nursing swallow eval  ·  dizzy  ·  dizziness  ·  vertigo  ·  stroke workup  ·  code 24  ·  CTA  ·  oral meds  ·  dysphagia  ·  failed screen  ·  inpatient formal swallow eval  ·  posterior circulation  ·  stroke fallout  ·  2026 meeting',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#swallow-screen-dizzy'},
  {type:'sa',i:'🩻',t:'Radiology Turnaround & Preliminary Reads',s:'radiology turnaround  ·  TAT  ·  preliminary read  ·  prelim  ·  Sectra  ·  SECTRA  ·  Onrad  ·  OnRad  ·  teleradiology  ·  telerad  ·  3 hours  ·  delayed read  ·  stat read  ·  expedite  ·  evening supervisor  ·  file room  ·  graveyard system administrator  ·  radiology escalation  ·  who to call',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#radiology-tat'},
  {type:'sa',i:'🏥',t:'Radiology Safety Net Process',s:'radiology  ·  safety net  ·  follow-up  ·  abnormal imaging  ·  critical finding  ·  notification  ·  workflow  ·  radiology report',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#radiology-safety-net'},
  {type:'sa',i:'🏥',t:'ED Radiology — Epic Downtime',s:'ED radiology  ·  epic downtime  ·  imaging  ·  CT  ·  XR  ·  ultrasound  ·  MRI  ·  emergency department  ·  backup procedure  ·  paper requisition  ·  unscheduled  ·  scheduled  ·  outage  ·  workflow  ·  PACS  ·  contingency',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#ed-radiology-epic-downtime'},
  {type:'sa',i:'🌙',t:'Overnight IR Procedures',s:'overnight  ·  IR  ·  interventional radiology  ·  charge RN  ·  non-emergent  ·  night  ·  scheduling  ·  fontana  ·  ontario  ·  FMC  ·  OMC  ·  ED physician  ·  order  ·  voicemail  ·  extension  ·  24044  ·  45210  ·  MR#',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#overnight-ir-procedures'},
  {type:'sa',i:'🏥',t:'MD-RN Communication Strategy (FMC)',s:'MD RN  ·  physician nurse  ·  communication  ·  FMC  ·  fontana  ·  handoff  ·  teamwork  ·  strategy',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#md-rn-communication'},
  {type:'sa',i:'🏥',t:'FMC/OMC ED Operations',s:'fontana  ·  ontario  ·  ED operations  ·  operational  ·  procedures  ·  FMC  ·  OMC  ·  emergency department',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#fmc-ed-operations'},
  {type:'sa',i:'🏥',t:'FMC Throughput Changes — Phase 1',s:'FMC  ·  throughput  ·  patient flow  ·  door-to-doctor  ·  efficiency  ·  phase 1  ·  fontana',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#fmc-throughput-1'},
  {type:'sa',i:'🏥',t:'FMC Throughput Changes — Phase 2',s:'FMC  ·  throughput  ·  patient flow  ·  door-to-doctor  ·  efficiency  ·  phase 2  ·  fontana',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#fmc-throughput-2'},
  {type:'sa',i:'💧',t:'Fluorescein Strip Replacement — OMC Drops',s:'fluorescein  ·  strips  ·  drops  ·  Altafluor  ·  Benox  ·  OMC  ·  ophthalmic  ·  eye exam  ·  corneal abrasion  ·  order  ·  pyxis  ·  refrigerator  ·  single-use  ·  replacement  ·  benoxinate',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#fluorescein-drops-omc'},
  {type:'sa',i:'📷',t:'Funduscopic Images — Viewing Workflow',s:'fundus camera  ·  funduscopic  ·  images  ·  viewing  ·  workflow  ·  PACS  ·  chart review  ·  eye tab  ·  fundus photography  ·  both eyes  ·  View images and PDF report  ·  ophthalmology  ·  papilledema',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#fundus-camera-viewing'},
  {type:'sa',i:'🏥',t:'Kaiser → Loma Linda Neuro Radiology Process',s:'Kaiser  ·  Loma Linda  ·  LLU  ·  neuro radiology  ·  transfer  ·  neurology  ·  neurosurgery  ·  imaging  ·  process',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#kaiser-llu-neuro'},
  {type:'sa',i:'🏥',t:'Fontana Regional Neonatal Transport Service',s:'neonatal  ·  transport  ·  fontana  ·  NICU  ·  newborn  ·  infant  ·  transfer  ·  regional  ·  transport service',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#neonatal-transport'},
  {type:'sa',i:'🏥',t:'CA Minor Consent & Confidentiality Laws',s:'California  ·  minor  ·  consent  ·  confidentiality  ·  adolescent  ·  teens  ·  HIPAA  ·  privacy  ·  STI  ·  mental health  ·  legal',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#ca-minor-consent'},
  {type:'sa',i:'🏥',t:'Chaperone Guidelines for Physicians',s:'chaperone  ·  physician  ·  exam  ·  sensitive examination  ·  policy  ·  guidelines  ·  requirements',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#chaperone-guidelines'},
  {type:'sa',i:'🏥',t:'Documenting Acute Kidney Injury',s:'AKI  ·  acute kidney injury  ·  documentation  ·  coding  ·  billing  ·  creatinine  ·  renal failure  ·  summary',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#aki-documentation'},
  {type:'sa',i:'🏥',t:'Safe Prescribing Guidelines',s:'safe prescribing  ·  opioid  ·  controlled substance  ·  scripting  ·  DEA  ·  CURES  ·  prescription  ·  guidelines',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#safe-prescribing'},
  {type:'sa',i:'🏥',t:'NEDOCS 2.0',s:'NEDOCS  ·  ED crowding  ·  crowding score  ·  assessment  ·  version 2  ·  emergency department  ·  occupancy',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#nedocs-2'},
  {type:'sa',i:'🏥',t:'NEDOCS 3.0',s:'NEDOCS  ·  ED crowding  ·  crowding score  ·  assessment  ·  version 3  ·  emergency department  ·  occupancy',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#nedocs-3'},
  {type:'sa',i:'🏥',t:'NEDOCS — FMC',s:'NEDOCS  ·  FMC  ·  fontana  ·  ED crowding  ·  crowding score  ·  assessment  ·  protocol',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#nedocs-fmc'},
  {type:'sa',i:'🏥',t:'NEDOCS — OMC',s:'NEDOCS  ·  OMC  ·  ontario  ·  ED crowding  ·  crowding score  ·  assessment  ·  protocol',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#nedocs-omc'},
  {type:'sa',i:'💩',t:'Constipation — Brian Bomb & Pink Lady',s:'constipation  ·  brian bomb  ·  pink lady  ·  glycerin  ·  fleet enema  ·  docusate  ·  bisacodyl  ·  mineral oil  ·  magnesium citrate  ·  laxative  ·  bowel  ·  bedside mixture  ·  recipe',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#constipation-mixtures'},
  {type:'sa',i:'💉',t:'Occipital Nerve Block (3-2-1)',s:'occipital nerve block  ·  3-2-1  ·  lidocaine  ·  marcaine  ·  bupivacaine  ·  kenalog  ·  triamcinolone  ·  headache  ·  migraine  ·  cervicogenic  ·  procedure  ·  recipe',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#occipital-nerve-block'},
  {type:'sa',i:'🧒',t:'Pediatric MIS-C Talking Points',s:'MIS-C  ·  pediatric  ·  multisystem inflammatory syndrome  ·  kawasaki  ·  COVID  ·  PTAC  ·  PICU  ·  CHLA  ·  cardiogenic shock  ·  fevers  ·  conjunctivitis  ·  rash  ·  peripheral edema',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#mis-c-peds'},
  {type:'sa',i:'💊',t:'Peds Outpatient Antibiotics — Shorter Courses & SmartRxP',s:'pediatric antibiotics  ·  peds outpatient antibiotics  ·  antibiotic stewardship  ·  SmartRxP  ·  SmartRx  ·  smart rx  ·  gold card  ·  clinical library  ·  amoxicillin  ·  azithromycin  ·  pneumonia 5 days  ·  UTI 5 days  ·  short course  ·  duration  ·  conjunctivitis  ·  erythromycin  ·  otitis media  ·  ceftriaxone  ·  viral fever  ·  Fitzwater  ·  infectious disease  ·  weight-based dosing  ·  first line',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#peds-outpatient-abx'},
  {type:'sa',i:'🫁',t:'Aerogen Ultra Nebulizer (Peds ED Trial)',s:'aerogen  ·  aerogen ultra  ·  nebulizer  ·  neb  ·  vibrating mesh  ·  jet nebulizer  ·  albuterol  ·  duoneb  ·  asthma  ·  bronchospasm  ·  bronchodilator  ·  respiratory therapy  ·  RT  ·  pediatric  ·  peds  ·  continuous neb  ·  stacked treatments  ·  admission  ·  pod F  ·  pod A  ·  pod B  ·  controller  ·  headwall  ·  mask  ·  mouthpiece  ·  ED trial',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#aerogen-ultra-neb'},
  {type:'sa',i:'💉',t:'Priapism — Phenylephrine Prep & Supplies',s:'priapism  ·  phenylephrine  ·  lidocaine  ·  epinephrine  ·  corpus cavernosum  ·  aspiration  ·  urology  ·  insulin syringe  ·  Dr Lawrence  ·  procedure',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#priapism-protocol'},
  {type:'sa',i:'👅',t:'Peritonsillar Abscess Protocol',s:'peritonsillar abscess  ·  PTA  ·  decadron  ·  dexamethasone  ·  rocephin  ·  ceftriaxone  ·  augmentin  ·  clindamycin  ·  ENT  ·  throat  ·  tonsil  ·  drainage',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#peritonsillar-abscess'},
  {type:'sa',i:'🫀',t:'Stress Tests — PNL Quick Reference',s:'stress test  ·  PNL  ·  treadmill  ·  lexiscan  ·  dobutamine  ·  cardiology  ·  chest pain  ·  exercise  ·  pharmacologic',g:'Hospital Protocol',gc:'t-algo',u:'hospital-protocols.html#stress-tests-pnl'},

  // ═══ Urgent Care — GPC Clinical Corner (60 topics) ═══
  {type:'sa', i:'🩹', t:'Dermatologic Rash Algorithm (BRS)', s:'rash · dermatology · BRS · blister · red scale · algorithm · skin lesion · eruption · decision tree', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-derm-rash-brs-algorithm'},
  {type:'sa', i:'👶', t:'Diaper Rash / Diaper Dermatitis', s:'diaper rash · diaper dermatitis · candida · irritant · pediatric · clotrimazole · hydrocortisone · barrier cream · perianal strep · impetigo', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-diaper-dermatitis'},
  {type:'sa', i:'🩹', t:'Tender Leg Mass — Case Quiz', s:'leg mass · tender bump · lipoma · cyst · sebaceous · epidermoid · cellulitis · abscess · soft tissue · case quiz', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-leg-mass-case'},
  {type:'sa', i:'☀️', t:'Sunburn — Case Quiz', s:'sunburn · beach · UV burn · solar radiation · aloe · NSAIDs · sunscreen · photodermatitis', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-sunburn'},
  {type:'sa', i:'🦟', t:'Insect Bites & Arthropod Stings', s:'insect bite · arthropod sting · mosquito · flea · bedbug · spider · tick · anaphylaxis · antihistamine · corticosteroid', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-insect-bites'},
  {type:'sa', i:'💧', t:'Recurrent UTI in Women — AUA Algorithm', s:'recurrent UTI · women · AUA · urinary tract infection · nitrofurantoin · TMP-SMX · fosfomycin · prophylaxis · methenamine · vaginal estrogen', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-uti-recurrent-women-aua-algo'},
  {type:'sa', i:'💧', t:'UTI Management Update (Cefadroxil First-Line)', s:'UTI management · cystitis · cefadroxil · nitrofurantoin · TMP-SMX · bactrim · antibiotic · gold card · pyelonephritis · pregnancy', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-uti-management'},
  {type:'sa', i:'📋', t:'UTI Patient Handout (Home Care + SNAP)', s:'UTI patient handout · home care · SNAP · safety net antibiotic · phenazopyridine · pyridium · AZO · hydration', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-uti-patient-handout'},
  {type:'sa', i:'💧', t:'Candida Vulvovaginitis', s:'candida vulvovaginitis · yeast infection · fluconazole · miconazole · clotrimazole · topical antifungal · vaginitis', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-candida-vulvovaginitis'},
  {type:'sa', i:'💧', t:'Kidney Health — CKD vs AKI Monitoring', s:'CKD · AKI · chronic kidney disease · acute kidney injury · creatinine · eGFR · ACEi · ARB · diuretic · spironolactone · hyperkalemia · creatine supplement · nephrology', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-kidney-health-ckd-aki'},
  {type:'sa', i:'🤰', t:'OB Triage — Vaginal Bleeding 1st Trimester', s:'OB triage · vaginal bleeding · first trimester · pregnancy · ectopic · threatened abortion · early pregnancy loss · SCAL on call', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-ob-triage-vaginal-bleeding-1t'},
  {type:'sa', i:'🤢', t:'C. difficile Infection (Non-Severe)', s:'C. difficile · CDI · clostridioides · watery diarrhea · vancomycin · metronidazole · antibiotic-associated diarrhea · recurrence', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-c-diff-non-severe'},
  {type:'algo', i:'🧫', t:'C. diff — 2-Step Testing (NAAT → Toxin)', s:'C. difficile · c diff · NAAT · PCR · toxin antigen · two step testing · lab workflow · stool · diarrhea · TAT turnaround · 70 min · 15-20 min · laboratory care delivery system · positive negative · 2026 meeting', g:'Algorithm', gc:'t-algo', u:'algorithms.html#card-cdiff-2step-testing'},
  {type:'algo', i:'🦠', t:'MRSA Screening Before Empiric Vanc (PNA)', s:'MRSA · vancomycin · pneumonia · CAP · HAP · VAP · nasal surveillance culture · screening · empiric anti-MRSA · antibiotic stewardship · Sirajuddin · ATS IDSA · HCAP · NPV · PPV · sepsis bundle · 2026 meeting', g:'Algorithm', gc:'t-algo', u:'algorithms.html#card-mrsa-screen-pna'},
  {type:'sa', i:'🤢', t:'Approach to Acute Diarrhea (Adults)', s:'acute diarrhea · adult · viral gastroenteritis · traveler diarrhea · food poisoning · dehydration · loperamide · BRAT', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-acute-diarrhea-adults'},
  {type:'sa', i:'🤢', t:'Anorectal Disorders', s:'anorectal · hemorrhoid · fissure · anal pain · bleeding · sitz bath · rectal · pruritus ani · perianal', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-anorectal-disorders'},
  {type:'sa', i:'🦴', t:'Coccydynia (Tailbone Pain)', s:'coccydynia · tailbone pain · coccyx · sacrum · NSAIDs · cushion · sitting pain · postpartum · sacrococcygeal', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-coccydynia'},
  {type:'sa', i:'🦴', t:'Low Back Pain — Imaging Guidelines (Virtual Visits)', s:'low back pain · LBP · imaging · MRI · cauda equina · red flags · virtual exam · SLR · straight leg raise · dermatomes · sciatica', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-low-back-pain-imaging'},
  {type:'sa', i:'🤚', t:'Jersey Finger (FDP Rupture)', s:'jersey finger · FDP rupture · flexor digitorum profundus · DIP avulsion · tendon · hand · orthopedics · surgical repair · PPR', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-jersey-finger'},
  {type:'sa', i:'🦴', t:'Neck Pain Evaluation (Adult)', s:'neck pain · cervical · whiplash · radiculopathy · disc herniation · muscle spasm · cervicalgia', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-neck-pain'},
  {type:'sa', i:'👂', t:'Pediatric Otitis Media (Watchful Waiting)', s:'otitis media · ear pain · pediatric · AAP · watchful waiting · amoxicillin · tympanic membrane · ear infection · child', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-peds-otitis-media'},
  {type:'sa', i:'🤧', t:'Allergic Rhinitis', s:'allergic rhinitis · seasonal allergies · hay fever · intranasal corticosteroid · fluticasone · azelastine · antihistamine · cetirizine · loratadine · montelukast', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-allergic-rhinitis'},
  {type:'sa', i:'👅', t:'Pharyngitis Assessment (Adult)', s:'pharyngitis · sore throat · strep · centor score · rapid strep · penicillin · amoxicillin · GAS · group A streptococcus', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-pharyngitis-assessment'},
  {type:'sa', i:'👃', t:'Sinusitis Antibiotics', s:'sinusitis · acute bacterial rhinosinusitis · amoxicillin · clavulanate · augmentin · doxycycline · saline irrigation · viral vs bacterial', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-sinusitis-antibiotics'},
  {type:'sa', i:'💊', t:'Steroids in Upper Respiratory Infections', s:'steroids in URI · upper respiratory infection · prednisone · dexamethasone · corticosteroid · cough', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-steroids-uri'},
  {type:'sa', i:'😷', t:'Pediatric Acute Cough', s:'pediatric acute cough · child · bronchitis · URI · croup · wheezing · asthma · RSV', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-peds-acute-cough'},
  {type:'sa', i:'😷', t:'Pediatric Asthma + Cough — Case Quiz', s:'pediatric asthma · cough · wheezing · albuterol · nebulizer · prednisone · virtual care · exacerbation · case quiz', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-peds-asthma-cough-case'},
  {type:'sa', i:'🦠', t:'Pertussis (Whooping Cough)', s:'pertussis · whooping cough · bordetella · DTaP · Tdap · azithromycin · clarithromycin · macrolide · California outbreak · vaccine', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-pertussis'},
  {type:'sa', i:'🦠', t:'Measles FAQ', s:'measles · MMR · rubeola · vaccination · immunity · travel · international · serology · IgG · outbreak', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-measles-faq'},
  {type:'sa', i:'🦠', t:'Latent TB — Diagnosis & Treatment', s:'latent TB · tuberculosis · LTBI · QuantiFERON · PPD · chest x-ray · isoniazid · rifapentine · rifampin · BCG', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-latent-tb'},
  {type:'sa', i:'🚪', t:'Isolation Signs (Front & Back)', s:'isolation signs · isolation signage · door sign · precautions · airborne · droplet · contact · enteric · neutropenic · PPE · N95 · gown · gloves · mask · infection control · posting · room', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-isolation-signs'},
  {type:'sa', i:'🦠', t:'Cyclosporiasis — Regional ID FAQ', s:'cyclospora · cyclosporiasis · cayetanensis · parasite · watery diarrhea · outbreak · lettuce · Taylor Farms · TMP-SMX · bactrim · trimethoprim sulfamethoxazole · stool · O&P · cryptosporidium cystoisospora smear · KPHC 87207U · regional ID · infectious disease · travel · immunocompromised · reportable', g:'Infectious Disease', gc:'t-algo', u:'algorithms.html#card-cyclosporiasis-faq'},
  {type:'sa', i:'🦠', t:'Cyclospora — Test or Treat? (Clinical Corner)', s:'cyclospora · cyclosporiasis · test or treat · clinical corner · case quiz · acute diarrhea · virtual care · hydration · TMP-SMX · bactrim · outbreak · Dr Hoang · RVMC · GPC clinical corner · when to test · when to treat', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-cyclospora-test-treat'},
  {type:'sa', i:'🦠', t:'COVID-19 + Paxlovid (Eligibility & Procedures)', s:'COVID · Paxlovid · nirmatrelvir · ritonavir · antiviral · GFR · creatinine · CYP3A · drug interaction · consent', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-covid-paxlovid'},
  {type:'sa', i:'💉', t:'COVID-19 Vaccine 2025-26 Season', s:'COVID vaccine · 2025-26 · FDA · AAP · pediatric · high risk · infants · children · adolescents · booster · MIS-C', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-covid-vaccine-2025-26'},
  {type:'sa', i:'💊', t:'Remdesivir for COVID-19 (Outpatient)', s:'remdesivir · COVID · outpatient · antiviral · CKD · eGFR · liver disease · Paxlovid alternative · high risk', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-remdesivir-covid'},
  {type:'sa', i:'🦠', t:'Long COVID (Post-Acute Sequelae)', s:'long COVID · PASC · post-acute sequelae · chronic fatigue · dyspnea · brain fog · symptoms', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-long-covid'},
  {type:'sa', i:'🦠', t:'Outpatient Mild-Moderate COVID Treatment', s:'outpatient COVID · mild · moderate · hypoxemia · oxygen · Paxlovid · molnupiravir · antiviral · isolation', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-outpatient-covid-treatment'},
  {type:'sa', i:'🤒', t:'Flu-Like Illness — Adult Case Quiz', s:'flu · influenza · ILI · fever · body aches · chills · sore throat · cough · congestion · oseltamivir · tamiflu · antiviral', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-flu-like-illness-case'},
  {type:'sa', i:'👅', t:'Pediatric Sore Throat — Case Quiz', s:'pediatric sore throat · strep pharyngitis · fever · cough · child · centor · rapid strep test', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-peds-strep-pharyngitis-case'},
  {type:'sa', i:'💉', t:'Tripledemic Vaccines (Flu / RSV / COVID)', s:'tripledemic · influenza · flu · RSV · respiratory syncytial virus · COVID vaccine · Arexvy · Abrysvo · nirsevimab · Fluzone · Flumist', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-tripledemic-vaccines'},
  {type:'sa', i:'🦟', t:'Malaria Diagnosis & Treatment', s:'malaria · plasmodium · falciparum · vivax · ovale · travel · fever · endemic · mosquito · blood smear · rapid antigen · ID consult', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-malaria'},
  {type:'sa', i:'🦠', t:'STI Treatment Update (Chlamydia / Gonorrhea)', s:'STI · chlamydia · gonorrhea · doxycycline · ceftriaxone · cefixime · azithromycin · GC/CT · CDC · test of cure · pharyngeal · rectal', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-sti-treatment'},
  {type:'sa', i:'🦠', t:'Syphilis (Latent + Treatment)', s:'syphilis · treponema pallidum · chancre · RPR · VDRL · FTA · penicillin G benzathine · doxycycline · ceftriaxone · neurosyphilis', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-syphilis-treatment'},
  {type:'sa', i:'🦠', t:'Genital Herpes (Episodic + Suppressive)', s:'genital herpes · HSV-1 · HSV-2 · acyclovir · valacyclovir · famciclovir · suppressive · episodic · vulvar lesion · ulcer', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-genital-herpes'},
  {type:'sa', i:'💊', t:'HIV PrEP Guidelines', s:'HIV PrEP · pre-exposure prophylaxis · Truvada · tenofovir · emtricitabine · MSM · sexual risk reduction · CrCl · HepB', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-hiv-prep'},
  {type:'sa', i:'🐕', t:'Animal Bites & Rabies Reporting', s:'animal bite · dog · cat · bat · skunk · raccoon · rabies · post-exposure prophylaxis · PEP · reporting · county health · mandated reporter · clinical corner · GPC clinical corner · Apr 22 2026 · reporting guidelines · Feb 13 2024 · dogs cats and other mammals · two issues · Dr Koyle · RVMC', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-animal-bites-rabies'},
  {type:'sa', i:'🧠', t:'Cluster Headache — Case Quiz', s:'cluster headache · stabbing · unilateral · nasal congestion · eye tearing · rhinorrhea · autonomic · episodic', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-cluster-headache'},
  {type:'sa', i:'🧠', t:'Headaches & Migraines', s:'headache · migraine · tension · cluster · aura · triptans · sumatriptan · rizatriptan · abortive · prophylaxis', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-headaches-migraines'},
  {type:'sa', i:'🧠', t:'Head Trauma — Telemedicine Triage', s:'head trauma · concussion · telemedicine · virtual triage · red flags · loss of consciousness · amnesia · GCS', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-head-trauma-telemed'},
  {type:'sa', i:'🧠', t:'Depression Management (Virtual Care)', s:'depression · PHQ-9 · SSRI · SNRI · sertraline · escitalopram · fluoxetine · antidepressant · suicidal · psychotherapy · behavioral medicine', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-depression-management'},
  {type:'sa', i:'🧠', t:'Generalized Anxiety Disorder (GAD)', s:'generalized anxiety disorder · GAD · GAD-7 · SSRI · SNRI · buspirone · hydroxyzine · CBT · CALM · myStrength · behavioral medicine', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-gad'},
  {type:'sa', i:'🧠', t:'Virtual Anxiety Care — Case Quiz', s:'anxiety · panic attack · benzodiazepine · SSRI · CBT · relaxation · breathing techniques · case quiz', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-virtual-anxiety-care'},
  {type:'sa', i:'👶', t:'Pediatric Formula — Choosing the Right One', s:'pediatric formula · infant · milk · lactose intolerance · reflux · colic · switch formula · nutrition', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-pediatric-formula'},
  {type:'sa', i:'👶', t:'Pediatric Diarrhea', s:'pediatric diarrhea · infant · child · viral gastroenteritis · dehydration · pedialyte · BRAT · zinc · rotavirus', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-pediatric-diarrhea'},
  {type:'sa', i:'👶', t:'Child Abuse Awareness & Mandated Reporting', s:'child abuse · mandated reporting · suspected abuse · pediatric · social work · CPS · bruises · burns · shaken baby', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-child-abuse-awareness'},
  {type:'sa', i:'👶', t:'Infant Irritability — Case Quiz', s:'infant irritability · colic · intussusception · crying baby · pediatric · virtual · telephone · case quiz', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-infant-irritability-case'},
  {type:'sa', i:'🤰', t:'First Trimester Bleeding — Management Algorithm', s:'first trimester bleeding · pregnancy · ectopic · threatened abortion · early pregnancy loss · EPL · hCG · IUP · intrauterine pregnancy · OB triage', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-first-trimester-bleeding'},
  {type:'sa', i:'🤱', t:'Bacterial Mastitis', s:'bacterial mastitis · breast · lactational · dicloxacillin · cephalexin · clindamycin · breastfeeding · abscess · inflammatory', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-bacterial-mastitis'},
  {type:'sa', i:'👴', t:'Beers Criteria — Meds to Avoid in Older Adults', s:'Beers criteria · older adults · geriatric · diphenhydramine · benadryl · hydroxyzine · atarax · nitrofurantoin · nortriptyline · omeprazole · paroxetine · scopolamine · PIM · polypharmacy', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-beers-criteria-older-adults'},
  {type:'sa', i:'💊', t:'Weight Loss Medications (Metformin / Phentermine / Topiramate)', s:'weight loss · obesity · metformin · phentermine · topiramate · bupropion · naltrexone · Contrave · Qsymia · BMI · bariatric', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-weight-loss-medications'},
  {type:'sa', i:'💊', t:'Perioperative Anticoagulant Management', s:'perioperative · anticoagulant · warfarin · DOAC · apixaban · rivaroxaban · heparin · bridging · procedure · surgery', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-perioperative-anticoag'},
  {type:'sa', i:'👁️', t:'Red Eye — Red Flags for Virtual Care', s:'red eye · conjunctivitis · iritis · uveitis · glaucoma · keratitis · foreign body · corneal abrasion · vision loss · photophobia · red flags', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-red-eye-red-flags'},
  {type:'sa', i:'🌎', t:'Wildfire Smoke & Health', s:'wildfire smoke · air quality · N95 · MERV · HEPA · respiratory · cardiovascular · vulnerable populations · AirNow', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-wildfire-smoke'},
  {type:'sa', i:'🌎', t:'Exercise is Medicine', s:'exercise is medicine · physical activity · AHA · cardiovascular health · lifestyle counseling · moderate · vigorous · aerobic · resistance', g:'Urgent Care', gc:'t-algo', u:'algorithms.html#card-uc-exercise-is-medicine'},

  // ── ALGORITHMS ─────────────────────────────────────────────────────────
  {type:'algo',i:'🔀',t:'Orbital Fractures',s:'ophthalmology  ·  eye  ·  ocular  ·  orbital blowout  ·  trauma  ·  KP SBC ED Practice Guideline',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-orbital'},
  {type:'algo',i:'🔀',t:'Papilledema',s:'optic disc swelling  ·  elevated ICP  ·  vision  ·  neurology  ·  KP SBC ED Practice Guideline',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-papilledema'},
  {type:'algo',i:'🔀',t:'Pneumomediastinum',s:'mediastinal air  ·  esophageal rupture  ·  Boerhaave  ·  chest  ·  KP SBC ED Practice Guideline',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-pneumomediastinum'},
  {type:'algo',i:'🔀',t:'Vaginal Bleeding in Pregnancy',s:'OB bleeding  ·  first trimester  ·  anti-D immunoglobulin  ·  Rhogam  ·  progesterone  ·  pregnancy of unknown location  ·  OB trauma  ·  KP SBC GYN and ED Practice Guideline',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-pregvb'},
  {type:'algo',i:'🔀',t:'Aortic Dissection',s:'chest pain  ·  tearing  ·  CTA  ·  type A type B  ·  vascular  ·  KP SBC ED Practice Guideline',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-aortic'},
  {type:'algo',i:'🔀',t:'Visual Floaters & Flashes',s:'ophthalmology  ·  retinal detachment  ·  vitreous  ·  vision  ·  KP SBC ED Practice Guideline',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-floaters'},
  {type:'algo',i:'🔀',t:'Non-Pregnant Vaginal Bleeding',s:'GYN  ·  vaginal bleeding  ·  non-OB  ·  ectopic  ·  KP SBC ED Practice Guideline',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-nonpregvb'},
  {type:'algo',i:'🦴',t:'Vertebral Compression Fracture (VCF)',s:'spine  ·  compression fracture  ·  VCF  ·  vertebral  ·  back pain  ·  brace  ·  TLSO  ·  LSO  ·  vertebroplasty  ·  neurosurgery  ·  bone density  ·  KP SBC ED Practice Guideline  ·  redlands prosthetics  ·  orthotics  ·  DME  ·  brace does not fit  ·  minerva  ·  ortho tech',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-vcf'},
  {type:'algo',i:'🤱',t:'Postpartum Severe Hypertension',s:'postpartum  ·  HTN  ·  eclampsia  ·  nifedipine  ·  magnesium  ·  HELLP  ·  preeclampsia  ·  OB  ·  delivery  ·  severe blood pressure  ·  KP SBC OB/ED',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-pphtn'},
  {type:'algo',i:'🩸',t:'Outpatient DVT Anticoagulation',s:'DVT  ·  deep vein thrombosis  ·  anticoagulation  ·  outpatient  ·  enoxaparin  ·  Wells score  ·  hematology  ·  vascular  ·  KP SBC ED',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-dvt'},
  {type:'algo',i:'🦠',t:'Sepsis — SEP-1 Bundle',s:'sepsis  ·  SEP-1  ·  SIRS  ·  septic shock  ·  lactate  ·  bundle  ·  antibiotics  ·  fluids  ·  KP SBC 7/2020',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-sepsissep1'},
  {type:'algo',i:'🤱',t:'Pre-Eclampsia / Hypertensive Emergency',s:'preeclampsia  ·  eclampsia  ·  hypertensive emergency  ·  pregnancy  ·  magnesium  ·  labetalol  ·  hydralazine  ·  nifedipine  ·  ACOG 2020',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-preeclampsia'},
  {type:'algo',i:'🐍',t:'Pit Viper Envenomation — CroFab',s:'snake bite  ·  pit viper  ·  CroFab  ·  envenomation  ·  antivenom  ·  toxicology  ·  KP SBC 5/2017',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-pitviper'},
  {type:'algo',i:'🧩',t:'ED Psychiatry Medication Quick Ref',s:'psychiatry  ·  delirium  ·  mania  ·  psychosis  ·  catatonia  ·  dementia  ·  agitation  ·  medications  ·  KP SCAL 2016',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-psychmeds'},
  {type:'algo',i:'🦴',t:'Acute Gout',s:'gout  ·  podagra  ·  colchicine  ·  NSAID  ·  steroid  ·  arthrocentesis  ·  MSK  ·  KP SBC',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-gout'},
  {type:'algo',i:'🔬',t:'Infectious Diarrhea Workup',s:'infectious diarrhea  ·  C diff  ·  GI panel  ·  parasite  ·  ova  ·  stool testing  ·  KP SCAL',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-infectiousdiarrhea'},
  {type:'algo',i:'💉',t:'Peds DKA — 2-Bag System',s:'peds DKA  ·  diabetic ketoacidosis  ·  two bag  ·  cerebral edema  ·  insulin  ·  pediatrics  ·  KP SBC',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-pedsdka'},
  {type:'algo',i:'⭐',t:'Peds Sickle Cell Fever',s:'peds sickle cell  ·  fever  ·  ceftriaxone  ·  vaso-occlusive  ·  pediatrics  ·  KP SCAL Dr. Simon 1/2022',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-pedssickle'},
  {type:'algo',i:'🌊',t:'Peds Submersion',s:'pediatric submersion  ·  drowning  ·  near drowning  ·  aspiration  ·  hypoxia  ·  KP SBC Peds ED 6/2022',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-pedssubmersion'},
  {type:'algo',i:'🧬',t:'MIS-C Stable/Unstable',s:'MIS-C  ·  multisystem inflammatory syndrome children  ·  IVIG  ·  steroids  ·  pediatrics  ·  KP SBC 11/2021',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-misc'},
  {type:'algo',i:'🧠',t:'ED Code Stroke',s:'tenecteplase  ·  TNK  ·  extended window  ·  4.5 to 24 hours  ·  stroke  ·  code stroke  ·  tPA  ·  thrombolysis  ·  NIHSS  ·  CT head  ·  neuro  ·  CVA  ·  ischemic  ·  hemorrhagic  ·  KP SBC ED ICEMA',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-ed-stroke'},
  {type:'algo',i:'🪖',t:'CT Head for Trauma (Canadian Rule)',s:'CT head  ·  trauma  ·  Canadian rule  ·  GCS  ·  loss of consciousness  ·  LOC  ·  TBI  ·  traumatic brain injury  ·  KPSC Emergency Medicine',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-ct-head-trauma'},
  {type:'algo',i:'🫁',t:'PE Workup: D-Dimer & CT Algorithm',s:'PE  ·  pulmonary embolism  ·  D-dimer  ·  CT angiography  ·  Wells score  ·  PERC  ·  VTE  ·  clot  ·  anticoagulation  ·  KP SBC Emergency Medicine',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-pe-workup'},
  {type:'algo',i:'🍬',t:'Peds Hyperglycemia (No Insulin Drip)',s:'pediatric hyperglycemia  ·  DKA  ·  diabetic ketoacidosis  ·  glucose  ·  insulin  ·  peds endocrine  ·  KP SBC Pediatrics',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-hypergly'},
  {type:'algo',i:'👶',t:'Deliveries Prior to Arrival (DPA)',s:'DPA  ·  precipitous delivery  ·  born before arrival  ·  BBA  ·  neonate  ·  newborn resuscitation  ·  OB  ·  KP SBC Emergency Medicine',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-dpa'},
  {type:'algo',i:'💊',t:'Emergency Contraception',s:'emergency contraception  ·  Plan B  ·  ella  ·  copper IUD  ·  sexual assault  ·  pregnancy prevention  ·  KP Interregional',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-emergency-contraception'},
  {type:'algo',i:'⚖️',t:'Bariatric Surgery CT Protocols',s:'bariatric surgery  ·  gastric bypass  ·  sleeve gastrectomy  ·  CT scan protocol  ·  imaging  ·  post-op complication  ·  morbid obesity  ·  KP SBC Radiology Surgery',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-bariatric-ct'},
  {type:'algo',i:'👶',t:'Abusive Head Trauma (2022)',s:'abusive head trauma  ·  shaken baby  ·  non-accidental trauma  ·  NAT  ·  child abuse  ·  TBI  ·  subdural  ·  retinal hemorrhage  ·  KP SBC January 2022',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-abusive-head-trauma'},
  {type:'algo',i:'💉',t:'Procedural Sedation',s:'procedural sedation  ·  ketamine  ·  propofol  ·  etomidate  ·  fentanyl  ·  midazolam  ·  PSA  ·  moderate deep sedation  ·  monitoring  ·  KP SBC Hospital Protocols 2015-2016',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-procedural-sedation'},
  {type:'algo',i:'❤️‍🔥',t:'STEMI Protocol (ICEMA)',s:'STEMI  ·  ST elevation  ·  acute MI  ·  myocardial infarction  ·  cath lab  ·  PCI  ·  ICEMA',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-stemi'},
  {type:'algo',i:'🧪',t:'Troponin Testing Guide',s:'troponin  ·  high sensitivity  ·  cardiac biomarker  ·  chest pain  ·  ACS  ·  NSTEMI  ·  rule out  ·  serial',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-troponin'},
  {type:'algo',i:'🩸',t:'DOAC/TSOA Bleeding Management',s:'DOAC  ·  TSOA  ·  anticoagulant reversal  ·  bleeding  ·  apixaban  ·  rivaroxaban  ·  dabigatran  ·  andexanet  ·  idarucizumab',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-doac-bleeding'},
  {type:'algo',i:'💉',t:'Contrast Allergy Premedication',s:'contrast allergy  ·  premedication  ·  prophylaxis  ·  allergic reaction  ·  IV contrast  ·  CT scan  ·  prednisone  ·  diphenhydramine',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-contrast-allergy'},
  {type:'algo',i:'🏃',t:'Non-Invasive Stress Testing',s:'non-invasive stress test  ·  cardiac stress  ·  exercise  ·  nuclear  ·  echo  ·  treadmill  ·  risk stratification  ·  chest pain',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-stress-testing'},
  {type:'algo',i:'🆘',t:'Emergency Hemorrhage Protocol',s:'massive transfusion  ·  MTP  ·  emergency release  ·  hemorrhage  ·  blood products  ·  FFP  ·  platelets  ·  trauma',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-hemorrhage-protocol'},
  {type:'algo',i:'🩸',t:'Transfusion Protocol',s:'transfusion  ·  blood products  ·  PRBC  ·  FFP  ·  platelets  ·  crossmatch  ·  type screen  ·  indications  ·  thresholds',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-transfusion'},
  {type:'algo',i:'🛡️',t:'Post-Exposure Prophylaxis (PEP)',s:'PEP  ·  post-exposure  ·  needlestick  ·  bloodborne  ·  HIV  ·  hepatitis  ·  occupational  ·  exposure  ·  prophylaxis',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-pep'},
  {type:'algo',i:'💊',t:'Medical Abortion — Mifepristone',s:'mifepristone  ·  misoprostol  ·  medical abortion  ·  first trimester  ·  pregnancy termination  ·  OB',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-medical-abortion'},
  {type:'algo',i:'💊',t:'Paxlovid Prescribing Guide',s:'paxlovid  ·  nirmatrelvir  ·  ritonavir  ·  COVID  ·  antiviral  ·  eligibility  ·  drug interactions  ·  prescribing',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-paxlovid'},
  {type:'algo',i:'🏠',t:'ED to SNF Disposition Criteria',s:'ED to SNF  ·  skilled nursing facility  ·  discharge  ·  criteria  ·  disposition  ·  clinical guidelines  ·  2014',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-ed-snf-criteria'},


  // ── KPPC PEDS PATHWAYS (added 5/2026) ──
  {type:'algo',i:'🩹',t:'Peds Appendicitis — KPPC Transfer SLA',s:'pediatric appendicitis · abdominal pain · PARC · PAS score · KPPC · GMC · SMC · TMC · PTAC · transfer · surgery',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-appendicitis-sla'},
  {type:'algo',i:'💊',t:'Peds Gold Card — Drug Dosing (2025)',s:'pediatric drug dosing · gold card · 2025 · antibiotic · medications reference · KPPC',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-gold-card-2025'},
  {type:'page',i:'🌡️',t:'Peds Febrile Infant ≤90d — CA FIRST',s:'CA FIRST · febrile infant · 90 days · neonate fever · LP · HSV · acyclovir · ceftriaxone · ampicillin · gentamicin · KP-SoCal v2.5 · 0-6 days · 7-21 days · 22-28 days · 29-60 days · 61-90 days',g:'Peds Fever',gc:'t-algo',u:'pedsfever.html'},
  {type:'algo',i:'💓',t:'Peds SVT / Tachyarrhythmia Stabilization',s:'pediatric SVT · supraventricular tachycardia · adenosine · vagal maneuvers · Valsalva · ice to face · cardiology · PTAC',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-svt-pathway'},
  {type:'algo',i:'⚡',t:'Peds Seizure & Status Epilepticus',s:'pediatric seizure · status epilepticus · midazolam · lorazepam · fosphenytoin · keppra · levetiracetam · valproate · febrile · breakthrough · Valtoco',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-seizure-guideline'},
  {type:'algo',i:'🍭',t:'Peds Hypoglycemia — Outpatient Pathway',s:'pediatric hypoglycemia · glucose · D10W · glucagon · dextrose gel · sweating · tremors · PO · juice · carbs',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-hypoglycemia'},
  {type:'algo',i:'💉',t:'Peds DKA — Outpatient Pathway',s:'pediatric DKA · diabetic ketoacidosis · outpatient · MOB clinic · POC glucose · Kussmaul · ED transfer · fluids · 10mL/kg',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-dka-outpatient'},
  {type:'algo',i:'🗣️',t:'Peds Croup — Outpatient Pathway',s:'pediatric croup · barky cough · stridor · dexamethasone · racemic epinephrine · mild · moderate · severe',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-croup-pathway'},
  {type:'algo',i:'🤢',t:'Peds Acute Gastroenteritis / Dehydration',s:'pediatric gastroenteritis · dehydration · ondansetron · zofran · ORT · oral rehydration · IV bolus · NS',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-gastro-dehydration'},
  {type:'algo',i:'🫁',t:'Peds Bronchiolitis — Outpatient Pathway',s:'pediatric bronchiolitis · RSV · wheezing · suction · oxygen saturation · albuterol trial · high flow nasal cannula',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-bronchiolitis-pathway'},
  {type:'algo',i:'😮‍💨',t:'Peds Asthma Exacerbation — Outpatient',s:'pediatric asthma · exacerbation · albuterol · ipratropium · dexamethasone · prednisolone · epinephrine · MDI · nebulizer',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-asthma-outpatient'},
  {type:'algo',i:'🫁',t:'Peds Community-Acquired Pneumonia (CAP)',s:'pediatric pneumonia · community acquired · CAP · amoxicillin · ceftriaxone · ampicillin · clindamycin · levofloxacin · azithromycin · mycoplasma · legionella · effusion',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-cap'},
  {type:'algo',i:'🧠',t:'Peds Stroke — ED Algorithm',s:'pediatric stroke · code stroke · telestroke · PedNIHSS · LKWT · focal neuro deficit · Fontana · Rady',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-stroke-flow'},
  {type:'algo',i:'📘',t:'PCWD ED Peds Pathways (Master Doc)',s:'PCWD · pediatric ED pathways · master · asthma · bronchiolitis · pneumonia · gastroenteritis · seizure · croup',g:'Algorithm',gc:'t-algo',u:'algorithms.html#card-peds-ed-pathways-master'},
  // ── NEURO HUB ───────────────────────────────────────────────────────────
  {type:'neuro',i:'🧠',t:'Neuro Hub — ICH Protocol Overview',s:'ICH  ·  intracerebral hemorrhage  ·  stroke  ·  neurology consult',g:'Neuro Hub',gc:'t-neuro',u:'neurohub.html'},
  {type:'neuro',i:'🧠',t:'Neurology First Rule',s:'ICH  ·  do not page neurosurgery  ·  call neuro first  ·  866-361-2911',g:'Neuro Hub',gc:'t-neuro',u:'neurohub.html'},
  {type:'neuro',i:'🧠',t:'Neuro Hub Access Hours',s:'7am–9pm daily  ·  one number  ·  866-361-2911  ·  expanded hours',g:'Neuro Hub',gc:'t-neuro',u:'neurohub.html'},
  {type:'neuro',i:'🧠',t:'ICH — Clinical Triggers (When to Call)',s:'mandatory call  ·  hemorrhage  ·  ICH  ·  mass effect  ·  herniation',g:'Neuro Hub',gc:'t-neuro',u:'neurohub.html'},
  {type:'neuro',i:'🧠',t:'ICH — BP Management',s:'blood pressure  ·  SBP <140  ·  nicardipine  ·  labetalol  ·  antihypertensive',g:'Neuro Hub',gc:'t-neuro',u:'neurohub.html'},
  {type:'neuro',i:'🧠',t:'ICH — Anticoagulation Reversal',s:'reversal  ·  andexanet  ·  idarucizumab  ·  4-factor PCC  ·  warfarin  ·  DOAC  ·  Xarelto  ·  Eliquis  ·  Pradaxa',g:'Neuro Hub',gc:'t-neuro',u:'neurohub.html'},
  {type:'neuro',i:'🧠',t:'tPA / Alteplase Eligibility',s:'thrombolytics  ·  stroke  ·  tPA criteria  ·  inclusion exclusion  ·  tissue plasminogen activator',g:'Neuro Hub',gc:'t-neuro',u:'neurohub.html'},
  {type:'neuro',i:'🧠',t:'Stroke Triage Flowchart',s:'stroke alert  ·  NIHSS  ·  last known well  ·  CT  ·  thrombectomy',g:'Neuro Hub',gc:'t-neuro',u:'neurohub.html'},
  {type:'neuro',i:'🧠',t:'ICH — Disposition Summary',s:'medical ICH  ·  surgical  ·  neurosurgery escalation  ·  ICU  ·  admit',g:'Neuro Hub',gc:'t-neuro',u:'neurohub.html'},
  {type:'neuro',i:'🧠',t:'One-Page ICH Rapid Reference',s:'quick reference  ·  ICH cheat sheet  ·  hemorrhage summary',g:'Neuro Hub',gc:'t-neuro',u:'neurohub.html'},
  {type:'neuro',i:'🧠',t:'ICH Protocol — Acute Intracerebral Hemorrhage (ED)',s:'ICH  ·  intracerebral hemorrhage  ·  brain bleed  ·  hemorrhagic stroke  ·  2022 AHA ASA  ·  KP SCAL 2026  ·  Sangha  ·  ED management  ·  clinical algorithm',g:'ICH Protocol',gc:'t-neuro',u:'ich-protocol.html'},
  {type:'neuro',i:'🩸',t:'ICH — Blood Pressure Targets',s:'ICH blood pressure  ·  SBP 130-150  ·  target 140  ·  nicardipine  ·  clevidipine  ·  acute lowering  ·  150-220  ·  hematoma expansion',g:'ICH Protocol',gc:'t-neuro',u:'ich-protocol.html#bp-management'},
  {type:'neuro',i:'💉',t:'ICH — Anticoagulant Reversal',s:'ICH reversal  ·  warfarin  ·  4-factor PCC  ·  vitamin K  ·  dabigatran  ·  idarucizumab  ·  praxbind  ·  factor Xa  ·  andexanet alfa  ·  apixaban  ·  rivaroxaban  ·  Eliquis  ·  Xarelto  ·  Pradaxa  ·  protamine  ·  heparin  ·  DOAC reversal  ·  activated charcoal',g:'ICH Protocol',gc:'t-neuro',u:'ich-protocol.html#anticoagulation-reversal'},
  {type:'neuro',i:'🧫',t:'ICH — Antiplatelet / Platelet Transfusion',s:'ICH aspirin  ·  clopidogrel  ·  ticagrelor  ·  P2Y12  ·  do not transfuse platelets  ·  PATCH  ·  platelet transfusion',g:'ICH Protocol',gc:'t-neuro',u:'ich-protocol.html#antiplatelet'},
  {type:'neuro',i:'⚡',t:'ICH — Seizure / AED Prophylaxis',s:'ICH seizure  ·  levetiracetam  ·  Keppra  ·  no prophylaxis  ·  cEEG  ·  antiepileptic  ·  AED',g:'ICH Protocol',gc:'t-neuro',u:'ich-protocol.html#seizure'},
  {type:'neuro',i:'🧠',t:'ICH — ICP & Cerebral Edema',s:'ICH ICP  ·  cerebral edema  ·  hypertonic saline 3%  ·  mannitol  ·  EVD  ·  ventricular drain  ·  hyperosmolar  ·  no steroids  ·  herniation',g:'ICH Protocol',gc:'t-neuro',u:'ich-protocol.html#icp-edema'},
  {type:'neuro',i:'🩻',t:'ICH — Diagnosis & Vascular Imaging',s:'ICH workup  ·  labs  ·  CTA  ·  CTV  ·  MRA  ·  cerebral angiogram  ·  macrovascular  ·  DOAC levels  ·  lobar  ·  deep  ·  posterior fossa',g:'ICH Protocol',gc:'t-neuro',u:'ich-protocol.html#diagnosis'},

  // ── DRUGS (VASOPRESSORS + RSI) ──────────────────────────────────────────
  {type:'drug',i:'💊',t:'Norepinephrine',s:'septic shock first-line  ·  0.01–3 mcg/kg/min  ·  alpha beta  ·  levophed  ·  vasopressor dosing calculator',g:'Vasopressor',gc:'t-drug',u:'vasopressors.html'},
  {type:'drug',i:'💊',t:'Epinephrine drip',s:'anaphylaxis  ·  cardiac arrest  ·  0.01–1 mcg/kg/min  ·  epi  ·  vasopressor dosing calculator',g:'Vasopressor',gc:'t-drug',u:'vasopressors.html'},
  {type:'drug',i:'💊',t:'Dopamine',s:'cardiogenic shock  ·  2–20 mcg/kg/min  ·  renal dose  ·  vasopressor dosing calculator',g:'Vasopressor',gc:'t-drug',u:'vasopressors.html'},
  {type:'drug',i:'💊',t:'Vasopressin',s:'septic shock adjunct  ·  0.03–0.04 units/min  ·  fixed dose  ·  ADH  ·  vasopressor dosing calculator',g:'Vasopressor',gc:'t-drug',u:'vasopressors.html'},
  {type:'drug',i:'💊',t:'Phenylephrine',s:'pure alpha  ·  neurogenic shock  ·  push-dose  ·  0.5–9 mcg/kg/min  ·  vasopressor dosing calculator',g:'Vasopressor',gc:'t-drug',u:'vasopressors.html'},
  {type:'drug',i:'💊',t:'Dobutamine',s:'cardiogenic shock  ·  inotrope  ·  2–20 mcg/kg/min  ·  low EF  ·  vasopressor dosing calculator',g:'Vasopressor',gc:'t-drug',u:'vasopressors.html'},
  {type:'drug',i:'💊',t:'Push-Dose Epinephrine',s:'push dose  ·  bolus  ·  10–20 mcg IV  ·  hypotension  ·  immediate  ·  vasopressor dosing calculator',g:'Vasopressor',gc:'t-drug',u:'vasopressors.html'},
  {type:'drug',i:'💊',t:'Angiotensin II',s:'giapreza  ·  refractory shock  ·  angiotensin  ·  adjunct vasopressor  ·  vasopressor dosing calculator',g:'Vasopressor',gc:'t-drug',u:'vasopressors.html'},
  {type:'drug',i:'🫁',t:'Succinylcholine',s:'RSI  ·  depolarizing paralytic  ·  1.5 mg/kg  ·  SCh  ·  contraindications hyperkalemia  ·  RSI calculator',g:'RSI',gc:'t-drug',u:'rsi.html'},
  {type:'drug',i:'🫁',t:'Rocuronium',s:'RSI  ·  non-depolarizing paralytic  ·  1.2 mg/kg  ·  can reverse with sugammadex  ·  RSI calculator',g:'RSI',gc:'t-drug',u:'rsi.html'},
  {type:'drug',i:'🫁',t:'Ketamine',s:'RSI induction  ·  1.5–2 mg/kg  ·  dissociative  ·  hemodynamically stable  ·  bronchospasm  ·  RSI calculator',g:'RSI',gc:'t-drug',u:'rsi.html'},
  {type:'drug',i:'🫁',t:'Etomidate',s:'RSI induction  ·  0.3 mg/kg  ·  hemodynamic stability  ·  adrenal suppression  ·  RSI calculator',g:'RSI',gc:'t-drug',u:'rsi.html'},
  {type:'drug',i:'🫁',t:'Propofol',s:'RSI induction  ·  sedation  ·  1.5–3 mg/kg  ·  hypotension risk  ·  RSI calculator',g:'RSI',gc:'t-drug',u:'rsi.html'},
  {type:'drug',i:'🫁',t:'Midazolam',s:'RSI premedication  ·  sedation  ·  0.1 mg/kg  ·  versed  ·  benzodiazepine  ·  RSI calculator',g:'RSI',gc:'t-drug',u:'rsi.html'},
  {type:'drug',i:'🫁',t:'Fentanyl',s:'RSI premedication  ·  blunt sympathetic response  ·  1–3 mcg/kg  ·  opioid  ·  RSI calculator',g:'RSI',gc:'t-drug',u:'rsi.html'},
  {type:'drug',i:'🫁',t:'Sugammadex',s:'rocuronium reversal  ·  16 mg/kg immediate  ·  4 mg/kg moderate  ·  bridion  ·  RSI calculator',g:'RSI',gc:'t-drug',u:'rsi.html'},
  {type:'drug',i:'🫁',t:'Vecuronium',s:'non-depolarizing paralytic  ·  maintenance paralysis  ·  0.1 mg/kg  ·  RSI calculator',g:'RSI',gc:'t-drug',u:'rsi.html'},

  // ── PHONE DIRECTORY ─────────────────────────────────────────────────────
  {type:'phone',i:'📞',t:'OMC — Triage / 30-Second Triage',s:'49808  ·  Office 45832  ·  locations  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — ED Pod A (Nurse Station)',s:'47510  ·  Fax 45811  ·  locations  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — ED Pod B (Nurse Station)',s:'47520  ·  Fax 45821  ·  locations  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — ED Pod C (Nurse Station)',s:'47530  ·  Fax 45831  ·  locations  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — MOD POD RN',s:'45886  ·  locations  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — PIT RN',s:'45882  ·  locations  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Urgent Care',s:'42544 / 42525  ·  locations  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — ED Admin Office',s:'45842  ·  locations  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — ACD Phone',s:'45884  ·  locations  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Staffing Dept – Call-offs Line',s:'45852  ·  locations  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Anesthesia',s:'47250  ·  7a–3:30p  ·  consults  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Internal Medicine',s:'47333  ·  3:30p–7a  ·  consults  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Interventional Radiology (IR)',s:'45210 / 45254  ·  OR Main 43910  ·  consults  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Orthopedics (7a–10p)',q:'Orthopedics (909) 457-2048',s:'(909) 457-2048  ·  7a–10p  ·  consults  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Orthopedics (10p–7a Attending)',q:'Orthopedics Attending',s:'Attending  ·  10p–7a  ·  consults  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Ortho Techs Pager',s:'909-209-0360  ·  Lead 47088 / Fax 45701  ·  consults  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — PICC RN',s:'47787 / 47789  ·  8a–5p  ·  consults  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Psychiatry (ED ext / Director)',s:'45855 / 427-3705  ·  8a–12a  ·  consults  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Psychiatry',s:'FMC Psychiatry  ·  12a–8a  ·  consults  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Respiratory',s:'43981  ·  consults  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — X-ray / ED',s:'45279  ·  Appt Center 888-750-0036  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — 2E – ICU',s:'225-244  ·  Charge 43636  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — 2W – Step Down',s:'201-224  ·  Charge 43640  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — 3E – Med Surg',s:'325-348  ·  Charge 43788  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — 3W – Med Surg',s:'301-324  ·  Charge 43737  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — 4E – Med Surg',s:'425-448  ·  Charge 43888  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — 4W – Med Surg',s:'401-424  ·  Charge 43838  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Labor & Delivery',s:'45555  ·  Nursery 49130 / NICU 45590  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — PACU',s:'43940  ·  43663 / 43477  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Sterile Processing',s:'43440  ·  Dept 45163  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — EVS',s:'45540  ·  8-330-1143  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — HR Service Center',s:'877-457-4772  ·  Cisco 49334  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Cashier Office',s:'45337  ·  Fax 43191  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Inpatient Financial Counselor',s:'45338  ·  Alt 45339  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — ED Copay / ED Financial Counselor',s:'43194  ·  Alt 43193  ·  internal services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — ETAP',s:'(562) 658-3998  ·  Fax 42199  ·  external services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Member Services',s:'800-464-4000  ·  8-279-3333  ·  external services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'🦴',t:'OMC — Redlands Prosthetics',s:'(909) 798-5853  ·  9097985853  ·  Pager (909) 385-1776  ·  9093851776  ·  Fax (909) 798-0602  ·  9097980602  ·  redlands  ·  prosthetics  ·  orthotics  ·  DME  ·  brace  ·  braces  ·  TLSO  ·  LSO  ·  minerva  ·  brace does not fit  ·  custom fitting  ·  external services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Ethics Consultation',s:'909-209-4688  ·  Fax 909-609-3659 / OMC Ph → 42841  ·  external services  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Case Manager / Utilization',s:'47333  ·  8:30a–10:30p  ·  physician support  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Social Work — After-Hours Line',s:'43322  ·  909-724-3322  ·  after hours  ·  M–F after 5p  ·  Sat/Sun 8:30a–11p  ·  medical social work  ·  social services  ·  social worker  ·  SW  ·  physician support  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Social Work — Dept Line',s:'43320  ·  909-724-3320  ·  medical social work  ·  social services  ·  social worker  ·  SW  ·  department line  ·  physician support  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Social Work — Daytime ED (discontinued)',s:'43335  ·  909-724-3335  ·  discontinued  ·  not answered since 7/26  ·  use after-hours 43322  ·  medical social work  ·  social services  ·  physician support  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Security',s:'45500  ·  security  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Security Specialist',s:'41555  ·  security  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Badge Office',s:'47292  ·  security  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'OMC — Vocera',s:'47690  ·  OLD: 8-250 / Palm Ct: 8-127  ·  other important numbers  ·  omc',g:'OMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Main Line',s:'(909) 427-5000  ·  Beeper 1204  ·  locations  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Pod A',s:'29112  ·  Beeper 6204  ·  locations  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — ED Housekeeping Pod C/D',s:'28540  ·  Beeper 6206  ·  locations  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Anesthesia',s:'24939  ·  Beeper 1685  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Internal Medicine (7a–7p Vocera)',q:'Internal Medicine Vocera',s:'Vocera  ·  7a–7p  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Internal Medicine (7p–7a)',q:'Internal Medicine 27028',s:'27028  ·  7p–7a  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Interventional Radiology',s:'24044 / 24045  ·  IR charge RN  ·  interventional radiology  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Neurosurgery',s:'Virtualist  ·  9p–3a  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — NICU',s:'27300  ·  Vocera "Gyn" (24190)  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Orthopedics PA',s:'p1651  ·  7a–10p  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Orthopedics',s:'Attending  ·  10p–7a  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Pain Clinic',s:'73185  ·  Beeper 7117  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Toxicology Consult (on-call)',s:'(888) 928-9995  ·  8889289995  ·  toxicology  ·  tox  ·  toxicologist  ·  poisoning  ·  overdose  ·  antidote  ·  page before placing inpatient toxicology consult order  ·  SSD 26-0780  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Peritoneal Dialysis RN',s:'p7117  ·  peritoneal dialysis  ·  PD  ·  wkdays 7a–5p  ·  after hours 5p–7a  ·  weekends  ·  28600  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Dialysis – HEMO 6th Floor',s:'28600 / 28608  ·  Ext 26511 (5 North)  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — PICC Line RN – 5 North',s:'26511 / 26512  ·  PICC  ·  PICC line  ·  5 North  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Radiology (File Room)',s:'76600  ·  (909) 427-6600  ·  9094276600  ·  7a–11:30p  ·  radiology  ·  rad  ·  film  ·  reading room  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Radiology (STAT reads)',s:'76600  ·  (909) 427-6600  ·  9094276600  ·  7a–7p  ·  stat read  ·  radiology  ·  rad  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Radiology — Evening Supervisor',s:'(909) 427-7666  ·  9094277666  ·  radiology supervisor  ·  evening supervisor  ·  lead technologist  ·  Adriana Urquidez  ·  M–F 3p–11:30p  ·  7a–11p  ·  radiology issues  ·  expedite read  ·  stat read  ·  delayed read  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Radiology — File Room (evening)',s:'(909) 427-7660  ·  9094277660  ·  file room  ·  radiology  ·  7 days 3p–11:30p  ·  Kaelyn Carmichael  ·  Abigail Aguilar  ·  Crystal Green  ·  Teams  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Radiology — Graveyard System Admin',s:'(909) 302-4112  ·  9093024112  ·  graveyard  ·  system administrator  ·  overnight radiology  ·  OnRad delays  ·  Viridiana Gonzalez  ·  Kwasi Ntim  ·  12a–8a  ·  Teams  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Substance Abuse',s:'29119  ·  7:30a–3:30p M–F  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Wound RN',s:'29652  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Wound Clinic',s:'75439  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Wound Care',s:'866-454-3485  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Wound Ostomy RN',s:'209-0456 / 370-7552  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Pacemaker',s:'7716  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Stroke Alert / Internal Overhead',s:'21006  ·  consults  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — X-ray',s:'24164  ·  Beeper 3323 PGR  ·  internal services  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Ultrasound',s:'27653  ·  ultrasound  ·  US  ·  sonography  ·  internal services  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Pharmacy – Outpatient',s:'28018  ·  Fax 5146  ·  internal services  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — ICU – 2 North (201-221)',s:'29200  ·  Beeper 1110  ·  internal services  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — ETAP / Burn Transfers (Member)',s:'(562) 658-3998  ·  8-122-4000  ·  external services  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'🦴',t:'FMC — Redlands Prosthetics',s:'(909) 798-5853  ·  9097985853  ·  Pager (909) 385-1776  ·  9093851776  ·  Fax (909) 798-0602  ·  9097980602  ·  redlands  ·  prosthetics  ·  orthotics  ·  DME  ·  brace  ·  braces  ·  TLSO  ·  LSO  ·  minerva  ·  brace does not fit  ·  custom fitting  ·  external services  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — EPRP Call Center',s:'1-800-447-3777  ·  Beeper 8-320-3000  ·  external services  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — IT National Service Desk',s:'1-888-457-4872  ·  8-279-3333  ·  external services  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Case Manager',s:'(909) 491-1014  ·  8a–5p  ·  physician support  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Social Services',s:'(909) 459-3974  ·  5p–11p  ·  physician support  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Urgent Care',s:'75750  ·  physician support  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — PT Eval',s:'35707  ·  physician support  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Security – Med Center',s:'75500  ·  security  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Badge Office',s:'74190  ·  security  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Vocera',s:'24190  ·  (909) 302-4190  ·  other important numbers  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Fax',s:'(909) 302-7001  ·  Fax 29167  ·  other important numbers  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — ED Physician Suite',s:'29000  ·  Fax 29110  ·  other important numbers  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Help Desk',s:'74357  ·  other important numbers  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — HUB',s:'1-877-227-8799  ·  other important numbers  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Paging System Access',s:'77777  ·  paging  ·  page  ·  pager  ·  how to page  ·  p prefix  ·  beeper  ·  other important numbers  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Ectopic Watch',s:'Fwd chart to Jessica Dasco  ·  workflows — fmc  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Occupational Exposure',s:'Fwd chart to Gina Cummings  ·  workflows — fmc  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Radiology Issues / OnRad Delays (>3 hrs)',s:'(909) 427-7666  ·  9094277666  ·  (909) 302-4112  ·  9093024112  ·  7a–11p supervisor  ·  12a–8a graveyard  ·  OnRad delays  ·  radiology issues  ·  delayed read  ·  late read  ·  workflows — fmc  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Radiology Schedule: KP Telerad M–Th 7p–7a',s:'OnRad F–Su 7p–7a  ·  workflows — fmc  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Ontario ER – Pod A Ambulance',s:'8-264-5810  ·  workflows — fmc  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Ontario ER – Pod B',s:'8-264-5820  ·  workflows — fmc  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Ontario ER – Pod C',s:'8-264-5830  ·  workflows — fmc  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'FMC — Ontario ER – Abnormal Results Nurse',s:'8-264-5849  ·  workflows — fmc  ·  fmc',g:'FMC',gc:'t-phone',u:'ed-phone-directory.html'},

  // ── IMAGING ORDER CODES ─────────────────────────────────────────────────
  {type:'imaging',i:'🔬',t:'OMC — 3D Post-Processing (add-on)',s:'76377H  ·  imaging orders — ct  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'OMC — Aortic Dissection',s:'228245  ·  imaging orders — ct  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'OMC — Auditory Canal',s:'70480K  ·  imaging orders — ct  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'OMC — Mesenteric Ischemia',s:'74174A  ·  imaging orders — ct  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'OMC — Pan-scan',s:'207001  ·  imaging orders — ct  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'OMC — Pulmonary Embolism',s:'71275J  ·  imaging orders — ct  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'OMC — Pylorus',s:'76705AM  ·  imaging orders — ultrasound  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'OMC — MSK / Soft Tissue Mass',s:'76881G  ·  imaging orders — ultrasound  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'OMC — Appendix (Peds)',s:'76856B  ·  imaging orders — ultrasound  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'OMC — Pelvis (Non-OB)',s:'225581  ·  imaging orders — ultrasound  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'OMC — Pelvis (OB <14wks)',s:'218633  ·  imaging orders — ultrasound  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'OMC — Gastrostomy Tube Confirmation',s:'74018A  ·  Also order Gastrograffin 20mL → 5980  ·  imaging orders — xray  ·  omc',g:'OMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — 3D Post-Processing (add-on)',s:'76377H  ·  imaging orders — ct  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — Aortic Dissection',s:'228245  ·  imaging orders — ct  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — Auditory Canal',s:'70480K  ·  imaging orders — ct  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — Mesenteric Ischemia',s:'74174A  ·  imaging orders — ct  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — Pan-scan',s:'207001  ·  imaging orders — ct  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — Pulmonary Embolism',s:'71275J  ·  imaging orders — ct  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — Pylorus',s:'76705AM  ·  imaging orders — ultrasound  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — MSK / Soft Tissue Mass',s:'76881G  ·  imaging orders — ultrasound  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — Appendix (Peds)',s:'76856B  ·  imaging orders — ultrasound  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — Pelvis (Non-OB)',s:'225581  ·  imaging orders — ultrasound  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — Pelvis (OB <14wks)',s:'218633  ·  imaging orders — ultrasound  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'imaging',i:'🔬',t:'FMC — Gastrostomy Tube Confirmation',s:'74018A  ·  Also order Gastrograffin 20mL → 5980  ·  imaging orders — xray  ·  fmc',g:'FMC Imaging Orders',gc:'t-phone',u:'ed-phone-directory.html'},

  // ── KEY STAFF ───────────────────────────────────────────────────────────
  {type:'staff',i:'👤',t:'OMC — Dr. Michael Schwartzwald, Chief of Svc.',s:'45840  ·  TL 826-45841  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'OMC — Brittany Martinez – OMC Admin Specialist',s:'45842  ·  Fax 45801  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'OMC — Dept / General Staff Fax',s:'45838  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'OMC — Claude Allaire, RN – ACD',s:'45817  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'OMC — Paxton Faskell, RN – ACD',s:'45809  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'OMC — Rosa Gonzalez, RN – ACD',s:'45828  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'OMC — Marcos Guerra, RN – ACD',s:'45851  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'OMC — Sonya Sandhu, RN – ACD/Educator',s:'45826  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'OMC — Willie Hernandez, RN – ACD/Educator',s:'45827  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'OMC — Gerry Pence – Unit Manager',s:'45848  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'OMC — Lynda Salas – Clerical Svcs Supervisor',s:'—  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'OMC — Communications / In-basket RN',s:'45849  ·  key staff — omc ed  ·  omc',g:'OMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'FMC — Dr. Michael Schwartzwald, Chief',s:'29184  ·  Fax 29196  ·  key staff — fmc ed  ·  fmc',g:'FMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'FMC — David Thiessen – Unit Manager',s:'29086  ·  Fax 29110  ·  key staff — fmc ed  ·  fmc',g:'FMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'FMC — Denise Ramos',s:'29176  ·  Fax 29196  ·  key staff — fmc ed  ·  fmc',g:'FMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'staff',i:'👤',t:'FMC — ED Security Specialist',s:'35500  ·  key staff — fmc ed  ·  fmc',g:'FMC Key Staff',gc:'t-phone',u:'ed-phone-directory.html'},

  // ── PEDS FEVER ──────────────────────────────────────────────────────────
  {type:'page',i:'🌡️',t:'Peds Fever — CA FIRST Protocol',s:'pediatric fever  ·  febrile infant  ·  age-stratified workup  ·  0-28 days  ·  1-3 months  ·  3-24 months  ·  risk stratification',g:'Peds Fever',gc:'t-algo',u:'pedsfever.html'},
  {type:'page',i:'🌡️',t:'Peds Fever — Neonates (0–28 days)',s:'febrile neonate  ·  high risk  ·  full sepsis workup  ·  LP  ·  ceftriaxone  ·  ampicillin  ·  admit  ·  CA FIRST',g:'Peds Fever',gc:'t-algo',u:'pedsfever.html'},
  {type:'page',i:'🌡️',t:'Peds Fever — Young Infants (29–60 days)',s:'1-3 months  ·  Step-by-Step criteria  ·  PECARN  ·  SBI risk  ·  febrile infant  ·  discharge vs admit',g:'Peds Fever',gc:'t-algo',u:'pedsfever.html'},
  {type:'page',i:'🌡️',t:'Peds Fever — 3–24 Months',s:'fever without source  ·  UTI  ·  bacteremia  ·  UA  ·  CBC  ·  occult bacteremia  ·  pneumococcal',g:'Peds Fever',gc:'t-algo',u:'pedsfever.html'},
  {type:'page',i:'🌡️',t:'Peds Fever — Older Children (>3 years)',s:'fever  ·  school age  ·  older child  ·  focal infection  ·  workup criteria  ·  antibiotics',g:'Peds Fever',gc:'t-algo',u:'pedsfever.html'},

  // ── QUICK LINKS (cards on links.html — deep-linked) ─────────────────────
  {type:'link',i:'💊',t:'Adult Gold Card — Empiric ID Guidelines',s:'gold card  ·  adult gold card  ·  empiric antibiotics  ·  infectious disease  ·  ID guidelines  ·  antibiotic guideline  ·  CA empiric  ·  clinical library  ·  antibiotics adults',g:'Quick Link',gc:'t-algo',u:'links.html#link-adult-gold-card'},
  {type:'link',i:'🧒',t:'Peds Gold Card — Empiric ID Guidelines',s:'gold card  ·  peds gold card  ·  pediatric gold card  ·  empiric antibiotics  ·  infectious disease  ·  ID guidelines  ·  antibiotic guideline  ·  CA empiric  ·  clinical library  ·  antibiotics pediatric',g:'Quick Link',gc:'t-algo',u:'links.html#link-peds-gold-card'},
  {type:'link',i:'💵',t:'Paycheck Calculator',s:'paycheck  ·  ePTR  ·  TRC  ·  QGenda  ·  pay period  ·  PPE  ·  timesheet  ·  ET  ·  EL  ·  IW  ·  PET  ·  DOD  ·  missing shifts  ·  salary  ·  hourly',g:'Quick Link',gc:'t-algo',u:'links.html#link-paycheck'},
  {type:'link',i:'🌀',t:'Vertigo Helper',s:'vertigo  ·  dizziness  ·  BPPV  ·  HINTS exam  ·  nystagmus  ·  central peripheral  ·  cerebellar stroke',g:'Quick Link',gc:'t-algo',u:'links.html#link-vertigo'},
  {type:'link',i:'🏡',t:'CPM — Chronic Population Management',s:'CPM  ·  chronic population management  ·  909-609-2910  ·  homebound  ·  ≥65  ·  geriatric  ·  case management  ·  primary care  ·  San Bernardino  ·  SBC  ·  CCSFOFON CHRONIC POP MGMT  ·  19352  ·  HealthConnect  ·  disposition  ·  outpatient program',g:'Quick Link',gc:'t-algo',u:'links.html#link-cpm'},
  {type:'link',i:'❤️‍🩹',t:'HF/TCP — Heart Failure Transitional Care',s:'HF TCP  ·  heart failure transitional care  ·  909-609-3932  ·  CHF  ·  congestive heart failure  ·  EF 40  ·  ejection fraction  ·  pharmacist  ·  RN care manager  ·  Ref Pop  ·  population care  ·  readmission  ·  5-7 days  ·  post-discharge  ·  disposition  ·  outpatient program',g:'Quick Link',gc:'t-algo',u:'links.html#link-tcp'},
  {type:'link',i:'🏥',t:'ECAH — Enhanced Care at Home',s:'ECAH  ·  enhanced care at home  ·  SNF appropriate  ·  home health  ·  HH  ·  high intensity nursing  ·  rehab  ·  PT  ·  OT  ·  ST  ·  KPCAH CAD  ·  community agency division  ·  KPCAHCADClinicalEscalations  ·  daily visits  ·  14 days  ·  disposition  ·  outpatient program',g:'Quick Link',gc:'t-algo',u:'links.html#link-ecah'},
  {type:'link',i:'📊',t:'FMC Main Trackboard',s:'FMC  ·  Fontana  ·  main  ·  trackboard  ·  ED tracking  ·  patient list  ·  google sheet  ·  spreadsheet  ·  whiteboard',g:'Quick Link',gc:'t-algo',u:'links.html#link-trackboard-fmc-main'},
  {type:'link',i:'📊',t:'OMC Main Trackboard',s:'OMC  ·  Ontario  ·  main  ·  trackboard  ·  ED tracking  ·  patient list  ·  google sheet  ·  spreadsheet  ·  whiteboard',g:'Quick Link',gc:'t-algo',u:'links.html#link-trackboard-omc-main'},
  {type:'link',i:'⚡',t:'FMC Flex Trackboard',s:'FMC  ·  Fontana  ·  flex  ·  mod pod  ·  surge  ·  trackboard  ·  google sheet  ·  spreadsheet  ·  ED tracking',g:'Quick Link',gc:'t-algo',u:'links.html#link-trackboard-fmc-flex'},
  {type:'link',i:'⚡',t:'OMC Flex Trackboard',s:'OMC  ·  Ontario  ·  flex  ·  mod pod  ·  surge  ·  trackboard  ·  google sheet  ·  spreadsheet  ·  ED tracking',g:'Quick Link',gc:'t-algo',u:'links.html#link-trackboard-omc-flex'},
  {type:'link',i:'📈',t:'NEDOCS — Fontana',s:'NEDOCS  ·  ED crowding  ·  Fontana  ·  FMC  ·  worksheet  ·  score  ·  excel  ·  sharepoint  ·  capacity',g:'Quick Link',gc:'t-algo',u:'links.html#link-nedocs-fontana'},
  {type:'link',i:'📈',t:'NEDOCS — Ontario',s:'NEDOCS  ·  ED crowding  ·  Ontario  ·  OMC  ·  worksheet  ·  score  ·  excel  ·  sharepoint  ·  capacity',g:'Quick Link',gc:'t-algo',u:'links.html#link-nedocs-ontario'},
  {type:'link',i:'🩻',t:'Telerad',s:'telerad  ·  teleradiology  ·  remote read  ·  MITI  ·  IMIS  ·  radiology portal  ·  imaging',g:'Quick Link',gc:'t-algo',u:'links.html#link-telerad'},
  {type:'link',i:'💓',t:'MUSE — ECG Repository',s:'MUSE  ·  ECG  ·  EKG  ·  electrocardiogram  ·  prior tracings  ·  GE  ·  cardiology  ·  12-lead',g:'Quick Link',gc:'t-algo',u:'links.html#link-muse'},
  {type:'link',i:'🖼️',t:'PACS Radiology (iSite — retired)',s:'PACS  ·  radiology  ·  iSite  ·  retired  ·  replaced by Sectra  ·  Sectra  ·  San Bernardino  ·  imaging viewer  ·  CT  ·  MRI  ·  X-ray  ·  ultrasound',g:'Quick Link',gc:'t-algo',u:'links.html#link-pacs'},
  {type:'link',i:'📞',t:'SCAL On-Call Directory',s:'SCAL  ·  on-call  ·  on call  ·  directory  ·  Southern California  ·  intelli-web  ·  consultant  ·  specialist',g:'Quick Link',gc:'t-algo',u:'links.html#link-scal-oncall'},
  {type:'link',i:'📟',t:'Vocera Web',s:'Vocera  ·  voice page  ·  web pager  ·  badge  ·  hands free  ·  call  ·  text  ·  Fontario',g:'Quick Link',gc:'t-algo',u:'links.html#link-vocera'},
  {type:'link',i:'📋',t:'IM consult board',s:'IM  ·  internal medicine  ·  consult  ·  consults  ·  logbook  ·  FileMaker  ·  WebDirect  ·  board',g:'Quick Link',gc:'t-algo',u:'links.html#link-im-consult-board'},
  {type:'link',i:'🏥',t:'Fontario SharePoint',s:'Fontario  ·  SharePoint  ·  KP Fontana Ontario  ·  intranet  ·  collaboration hub',g:'Quick Link',gc:'t-algo',u:'links.html#link-fontario'},
  {type:'link',i:'🤖',t:'UpToDate Expert AI (in KPHC)',s:'UpToDate  ·  Expert AI  ·  KPHC  ·  HealthConnect  ·  clinical decision support  ·  gen AI  ·  generative AI  ·  evidence',g:'Quick Link',gc:'t-algo',u:'links.html#link-uptodate-ai'},
  {type:'link',i:'🔐',t:'KPHC Endpoints Login',s:'KPHC  ·  HealthConnect  ·  endpoints  ·  login  ·  KP credentials  ·  Epic',g:'Quick Link',gc:'t-algo',u:'links.html#link-kphc-endpoints'},
  {type:'link',i:'🚩',t:'Issue Reporting Form',s:'report  ·  on-call delay  ·  radiology delay  ·  staff behavior  ·  complaint  ·  concern  ·  incident  ·  feedback',g:'Quick Link',gc:'t-algo',u:'links.html#link-issue-form'},

  // ── PUBLIC HEALTH REPORTING — CMR / DMV / CDPH 110c ─────────────────────
  {type:'page',i:'🦠',t:'CMR / DMV Reporting — CDPH 110c',s:'CMR  ·  confidential morbidity report  ·  DMV reporting form  ·  DMV report  ·  department of motor vehicles  ·  lapses of consciousness  ·  unsafe driver  ·  unable to drive  ·  seizure  ·  syncope  ·  dementia  ·  driving  ·  H&S 103900  ·  CDPH 110c  ·  cdph110c  ·  reportable disease  ·  communicable disease  ·  notifiable condition  ·  public health  ·  county health department  ·  Title 17  ·  fax form  ·  embedded printable form',g:'Reporting',gc:'t-algo',u:'cmr-reporting.html'},
  {type:'phone',i:'📠',t:'San Bernardino County — CMR / DMV Fax (CDPH 110c)',s:'San Bernardino  ·  SBC  ·  CMR fax  ·  DMV reporting form  ·  confidential morbidity report  ·  lapses of consciousness  ·  public health  ·  reportable disease  ·  (909) 381-8474  ·  9093818474  ·  (909) 387-6377  ·  9093876377',g:'Reporting',gc:'t-phone',u:'cmr-reporting.html#fax-sbc'},
  {type:'phone',i:'📠',t:'Los Angeles County — CMR Fax (CDPH 110c)',s:'Los Angeles  ·  LA County  ·  CMR fax  ·  confidential morbidity report  ·  communicable disease  ·  public health  ·  reportable disease  ·  1-888-397-3778  ·  18883973778  ·  (213) 482-5508  ·  2134825508',g:'Reporting',gc:'t-phone',u:'cmr-reporting.html#fax-la'},
  {type:'link',i:'🚗',t:'LA County — DMV / Lapses of Consciousness Form',s:'Los Angeles  ·  LA County  ·  DMV reporting form  ·  DMV report  ·  lapses of consciousness  ·  disorders characterized by lapses of consciousness  ·  unable to drive  ·  unsafe driver  ·  seizure  ·  syncope  ·  dementia  ·  physician report  ·  LA County uses own form not CDPH 110c  ·  public health',g:'Reporting',gc:'t-algo',u:'cmr-reporting.html#form-la'},
  {type:'phone',i:'📠',t:'Long Beach — CMR / DMV Fax (CDPH 110c)',s:'Long Beach  ·  Health and Human Services  ·  CMR fax  ·  DMV reporting form  ·  confidential morbidity report  ·  lapses of consciousness  ·  CDPH 110c  ·  separate LA jurisdiction  ·  public health  ·  fax (562) 570-4374  ·  5625704374  ·  call (562) 570-4302  ·  5625704302',g:'Reporting',gc:'t-phone',u:'cmr-reporting.html#fax-longbeach'},
  {type:'phone',i:'📠',t:'Pasadena — CMR / DMV Fax (CDPH 110c)',s:'Pasadena  ·  Public Health Department  ·  CMR fax  ·  DMV reporting form  ·  confidential morbidity report  ·  lapses of consciousness  ·  CDPH 110c  ·  separate LA jurisdiction  ·  public health  ·  fax (626) 744-6115  ·  6267446115  ·  call (626) 744-6043  ·  6267446043',g:'Reporting',gc:'t-phone',u:'cmr-reporting.html#fax-pasadena'},
  {type:'phone',i:'📠',t:'Riverside County — CMR / DMV Fax (CDPH 110c)',s:'Riverside County  ·  CMR fax  ·  DMV reporting form  ·  confidential morbidity report  ·  lapses of consciousness  ·  public health  ·  reportable disease  ·  (951) 358-5102  ·  9513585102',g:'Reporting',gc:'t-phone',u:'cmr-reporting.html#fax-riverside'},
  {type:'phone',i:'📠',t:'Orange County — CMR / DMV Fax (CDPH 110c)',s:'Orange County  ·  OC  ·  Epidemiology and Assessment Unit  ·  CMR fax  ·  DMV reporting form  ·  confidential morbidity report  ·  lapses of consciousness  ·  public health  ·  reportable disease  ·  (714) 564-4050  ·  7145644050',g:'Reporting',gc:'t-phone',u:'cmr-reporting.html#fax-orange'},
  {type:'phone',i:'📠',t:'San Diego County — CMR / DMV Fax (CDPH 110c)',s:'San Diego County  ·  CMR fax  ·  DMV reporting form  ·  confidential morbidity report  ·  lapses of consciousness  ·  public health  ·  reportable disease  ·  epidemiology  ·  (858) 715-6458  ·  8587156458',g:'Reporting',gc:'t-phone',u:'cmr-reporting.html#fax-sandiego'},
  {type:'page',i:'🐾',t:'Animal Bite / Rabies Reporting — SBC',s:'animal bite  ·  dog bite  ·  cat bite  ·  bat  ·  rabies  ·  rabies exposure  ·  PEP  ·  post-exposure prophylaxis  ·  bite report  ·  mandatory reporting  ·  17 CCR 2606  ·  Title 17  ·  local health officer  ·  quarantine  ·  San Bernardino  ·  SBC Animal Care  ·  public health  ·  reportable',g:'Reporting',gc:'t-algo',u:'animal-bite-reporting.html'},
  {type:'phone',i:'🐾',t:'SBC Animal Care — Report an Animal Bite',s:'animal bite  ·  dog bite  ·  cat bite  ·  rabies  ·  bite report form  ·  San Bernardino County Animal Care and Control  ·  report a bite  ·  quarantine  ·  17 CCR 2606  ·  call (800) 472-5609  ·  8004725609  ·  fax (909) 501-0684  ·  9095010684',g:'Reporting',gc:'t-phone',u:'animal-bite-reporting.html#report'},

  // ── SUBSTANCE USE / MAT ─────────────────────────────────────────────────
  {type:'page',i:'💊',t:'Opioid MAT — ED Buprenorphine (OUD)',s:'MAT  ·  medication assisted treatment  ·  buprenorphine  ·  bup  ·  suboxone  ·  bup/naloxone  ·  opioid use disorder  ·  OUD  ·  CA Bridge  ·  induction  ·  COWS  ·  precipitated withdrawal  ·  low-dose micro induction  ·  home induction  ·  X-waiver  ·  MAT Act  ·  naloxone  ·  narcan  ·  harm reduction  ·  fentanyl  ·  overdose  ·  substance use navigator  ·  addiction medicine',g:'Substance Use',gc:'t-algo',u:'opioid-mat.html'},
  {type:'page',i:'🍺',t:'Alcohol MAT — AUD Pharmacotherapy',s:'MAT  ·  medication assisted treatment  ·  alcohol use disorder  ·  AUD  ·  naltrexone  ·  vivitrol  ·  acamprosate  ·  campral  ·  gabapentin  ·  topiramate  ·  disulfiram  ·  antabuse  ·  SBIRT  ·  brief intervention  ·  CIWA  ·  alcohol withdrawal  ·  cravings  ·  addiction medicine',g:'Substance Use',gc:'t-algo',u:'alcohol-mat.html'},
  {type:'phone',i:'📞',t:'SBC DBH — Substance Use Access Line (SUDRS)',s:'San Bernardino  ·  SBC  ·  DBH  ·  behavioral health  ·  substance use disorder  ·  SUDRS  ·  withdrawal management  ·  detox  ·  treatment referral  ·  MAT  ·  opioid  ·  alcohol  ·  access line  ·  (800) 968-2636  ·  8009682636',g:'Substance Use',gc:'t-phone',u:'opioid-mat.html#referral'},
  {type:'phone',i:'🏥',t:'KP Fontana — Addiction Medicine / CDRP',s:'Kaiser  ·  KP Fontana  ·  CDRP  ·  chemical dependency recovery program  ·  addiction medicine  ·  MOB 5  ·  Steven Valenti  ·  behavioral health member help line  ·  MAT  ·  opioid  ·  alcohol  ·  referral  ·  main line (909) 427-5128  ·  9094275128  ·  8-127-5128  ·  nursing station (909) 427-6718  ·  9094276718  ·  1-800-900-3277  ·  18009003277  ·  866-205-3595  ·  hours',g:'Substance Use',gc:'t-phone',u:'opioid-mat.html#referral'},
  {type:'phone',i:'🚸',t:'SBC Child Abuse / CPS Hotline',s:'San Bernardino  ·  child abuse  ·  CPS  ·  child protective services  ·  mandated reporting  ·  SCAR  ·  hotline  ·  24/7  ·  1-800-827-8724  ·  18008278724',g:'Reporting',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'🧓',t:'SBC Adult Protective Services (APS)',s:'San Bernardino  ·  adult protective services  ·  APS  ·  elder abuse  ·  dependent adult abuse  ·  mandated reporting  ·  SOC 341  ·  877-565-2020  ·  8775652020',g:'Reporting',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'phone',i:'📞',t:'KP Member Appointment Line',s:'Kaiser  ·  appointment line  ·  member line  ·  833-KP4-CARE  ·  KP4CARE  ·  scheduling  ·  1-888-750-0036  ·  18887500036  ·  833-574-2273  ·  8335742273',g:'Directory',gc:'t-phone',u:'ed-phone-directory.html'},
  {type:'link',i:'🧾',t:'MDM Builder (Beta)',s:'MDM  ·  medical decision making  ·  documentation  ·  beta  ·  builder  ·  charting',g:'Quick Link',gc:'t-algo',u:'links.html#link-mdm-builder'},
  {type:'link',i:'⌨️',t:'Slash Editor (Beta)',s:'slash editor  ·  MDM  ·  inline  ·  command  ·  documentation  ·  beta',g:'Quick Link',gc:'t-algo',u:'links.html#link-mdm-slash'},

  // ── SITE PAGES ──────────────────────────────────────────────────────────
  {type:'page',i:'🤝',t:'Agreements & Protocols',s:'Kaiser  ·  SCPMG  ·  department agreements  ·  policies  ·  clinical protocols',g:'Reference',gc:'t-algo',u:'service-agreements.html'},
  {type:'page',i:'🔗',t:'External Links',s:'useful links  ·  references  ·  resources  ·  clinical tools  ·  external sites',g:'Reference',gc:'t-algo',u:'links.html'},
  {type:'page',i:'📑',t:'Site Index',s:'sitemap  ·  index  ·  table of contents  ·  TOC  ·  browse  ·  tree  ·  every page  ·  every card  ·  outline  ·  directory of contents  ·  index of everything',g:'Reference',gc:'t-algo',u:'sitemap.html'},
  {type:'page',i:'🗺️',t:'Roadmap',s:'upcoming features  ·  planned additions  ·  site roadmap',g:'Reference',gc:'t-algo',u:'roadmap.html'},
  {type:'page',i:'🆕',t:"What's New",s:'changelog  ·  site updates  ·  new features  ·  recent changes  ·  release notes',g:'Reference',gc:'t-algo',u:'changelog.html'},
  {type:'page',i:'📚',t:'Past Announcements',s:'past announcements  ·  announcement archive  ·  archived announcements  ·  previous announcements  ·  announcement history  ·  old announcements  ·  bulletin  ·  archive',g:'Reference',gc:'t-algo',u:'announcements.html'},
  {type:'page',i:'🌀',t:'Vertigo Helper',s:'vertigo  ·  dizziness  ·  BPPV  ·  central vs peripheral  ·  HINTS exam  ·  nystagmus  ·  cerebellar stroke  ·  vestibular',g:'Reference',gc:'t-algo',u:'vertigo-helper.html'},
  {type:'page',i:'🚩',t:'Issue Reporting Form',s:'report  ·  on-call consultant delay  ·  critical radiology delay  ·  staff behavior  ·  complaint  ·  concern  ·  incident  ·  feedback',g:'Reference',gc:'t-algo',u:'https://forms.cloud.microsoft/r/Fbf0L0XCBK'},

  // ── KAISER COMMUNICATIONS (local PDFs / order sets / guidelines) ────────
  {type:'link',i:'🩸',t:'Kaiser Regional TSOA Bleeding Management Guideline (DOAC reversal)',s:'TSOA  ·  DOAC  ·  reversal  ·  bleeding management  ·  apixaban  ·  rivaroxaban  ·  dabigatran  ·  andexanet  ·  idarucizumab  ·  4-factor PCC  ·  Kaiser regional  ·  2022',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/doac-bleeding-management.docx'},
  {type:'link',i:'🧠',t:'2022 ICH Guideline Update — ED Slides',s:'ICH  ·  intracerebral hemorrhage  ·  2022 guideline  ·  off-cycle changes  ·  neuro  ·  ED order set  ·  hypertonic saline  ·  blood pressure',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/2024-05-29%20-%20Re%20KP%20FontanaOnt%20ED%20Fwd%20FW%20%20NOTICE%20OF%20OFF-CYCLE%20CHANGES%20to%20ICH-related%20NEURO%20and%20ED%20Order%20Sets%20and%20HYPERTONIC%20SALINE%20NEURO%20IP%20SCAL%20Order%20Set%20Effective%20Immediately%20-%202022%20ICH%20Guideline%20Update_ED_v5%20F.pptx'},
  {type:'link',i:'🧠',t:'Intracranial Hemorrhage ED SCAL Order Set (Hypertonic Saline)',s:'intracranial hemorrhage  ·  ICH  ·  ED SCAL  ·  order set  ·  hypertonic saline  ·  3% NaCl  ·  mannitol  ·  hyperosmolar therapy  ·  neuro  ·  2023-2024',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/2024-05-29%20-%20KP%20FontanaOnt%20ED%20Fwd%20FW%20%20NOTICE%20OF%20OFF-CYCLE%20CHANGES%20to%20ICH-related%20NEURO%20and%20ED%20Order%20Sets%20and%20HYPERTONIC%20SALINE%20NEURO%20IP%20SCAL%20Order%20Set%20Effective%20Immediately%20-%202684_INTRACRANIAL_HEMORRHAGE_ED_SCAL.docx'},
  {type:'link',i:'🤰',t:'Preeclampsia/Eclampsia Diagnostic-Treatment Algorithm (CDPH-CMQCC)',s:'preeclampsia  ·  eclampsia  ·  HDP  ·  hypertension pregnancy  ·  diagnostic algorithm  ·  treatment algorithm  ·  CDPH  ·  CMQCC toolkit  ·  magnesium  ·  labetalol  ·  hydralazine  ·  2021',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/preeclampsia-algo.pdf'},
  {type:'link',i:'🤰',t:'Preeclampsia / PIH ED SCAL Order Set',s:'preeclampsia  ·  PIH  ·  pregnancy induced hypertension  ·  ED SCAL  ·  order set  ·  net new  ·  2022  ·  magnesium  ·  severe range BP',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/2022-04-05%20-%20KP%20FontanaOnt%20ED%20FW%20%20Regional%20review%20of%20Net%20New%20Order%20Set%20%20PREECLAMPSIA%20PIH%20ED%20SCAL%202%20Weeks%20Open%20Comment%20Period%20%20-%20PREECLAMPSIA_PIH_ED_SCAL_NET%20NEW%202-week%20comment%204-4-22.docx'},
  {type:'link',i:'🌡️',t:'Fever CA FIRST Protocol (Peds Fever) — 2021 Source',s:'CA FIRST  ·  pediatric fever  ·  febrile infant  ·  AAP 2021 CPG  ·  Roseville protocol  ·  Kaiser NorCal  ·  source slides  ·  see also pedsfever.html',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/2022-05-26%20-%20KP%20FontanaOnt%20ED%20Fw%20Fever%20CA%20FIRST%20protocol%202021%20003%20002pptx%20-%20Fever%20CA%20FIRST%20protocol%202021%20%28003%29%20%28002%29.pptx'},
  {type:'link',i:'💉',t:'DKA Adult ED Two-Bag System Order Set (2021)',s:'DKA  ·  diabetic ketoacidosis  ·  two-bag system  ·  2-bag  ·  adult ED  ·  order set  ·  insulin  ·  D5  ·  saline  ·  KPHC inpatient key message  ·  2021',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/2021-08-03%20-%20KP%20FontanaOnt%20ED%20Fw%20KPHC%20INPATIENT%20KEY%20MESSAGE%20EFFECTIVE%20IMMEDIATELY%20-%20Inpt-New-DKA-ADULT-TWO-BAG-SYSTEM-Order-Set-210637.pdf'},
  {type:'link',i:'🩸',t:'DVT Outpatient Anticoagulation Protocol (2019)',s:'DVT  ·  deep vein thrombosis  ·  outpatient anticoagulation  ·  protocol  ·  Kaiser  ·  2019 revision  ·  enoxaparin  ·  apixaban  ·  rivaroxaban',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/dvt-outpatient-anticoagulation.pdf'},
  {type:'link',i:'💉',t:'Procedural Sedation Policy SC.QRM.PCS.020 (2017)',s:'procedural sedation  ·  moderate deep sedation  ·  non-anesthesiology  ·  policy  ·  SC.QRM.PCS.020  ·  SCAL  ·  2017  ·  PSA  ·  ketamine  ·  propofol',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/procedural-sedation.pdf'},
  {type:'link',i:'🧠',t:'Code Stroke Order Set — Telehealth Consult Update (2020)',s:'code stroke  ·  telehealth consult  ·  order set update  ·  ED  ·  tele-stroke  ·  KPHC inpatient key message  ·  2020  ·  neurology consult',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/2020-10-15%20-%20KP%20FontanaOnt%20ED%20Fwd%20KPHC%20INPATIENT%20ANESTHESIA%20AND%20OPTIME%20KEY%20MESSAGES%20EFFECTIVE%20OCTOBER%2021%20-%20Inpt-Update-to-Code-Stroke-Order-Set-Telehealth-Consult-Orders-ED-200937.pdf'},
  {type:'link',i:'📝',t:'Choose In Patient Guideline (2024)',s:'choose in  ·  patient guideline  ·  ED policy  ·  KP Fontana Ontario  ·  Choose In  ·  guidelines  ·  2024',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/2024-11-08%20-%20KP%20FontanaOnt%20ED%20Choose%20in%20guidelines%20-%20Choose%20In%20Patient%20guideline.docx.pdf'},
  {type:'link',i:'📝',t:'Procedure Skip Policy (2025)',s:'procedure skip  ·  skip policy  ·  choose in  ·  ED full time physicians  ·  policy update  ·  2025  ·  KP Fontana Ontario',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/2025-02-26%20-%20ED%20Full%20Time%20Physicians%20Updated%20skip%20and%20choose%20in%20policies%20please%20review%20and%20provide%20feedback%20asap%20-%20Procedure%20skip%20policy.docx.pdf'},
  {type:'link',i:'📘',t:'SCPMG New Provider Guide — KP SBC ED (Fontana / Ontario)',s:'new provider guide  ·  onboarding  ·  orientation  ·  new hire  ·  SCPMG  ·  KP SBC  ·  Kaiser Fontana  ·  Kaiser Ontario  ·  FMC  ·  OMC  ·  John Collins  ·  ED leadership  ·  work schedule  ·  QGenda  ·  picking up shifts  ·  swapping shifts  ·  vacation  ·  call offs  ·  doctor of the day  ·  DOD  ·  PET  ·  patient boarding  ·  phone duties  ·  website favorites  ·  EMR favorites  ·  patient assignments  ·  signing out  ·  consults  ·  internal medicine  ·  web directory  ·  Vocera  ·  transfer out  ·  Code Airway  ·  Code C  ·  Code Sepsis  ·  Code Stroke  ·  Code 24  ·  Code Trauma  ·  Code White  ·  hospital protocols  ·  atrial fibrillation  ·  bariatric  ·  chest pain  ·  contrast allergy  ·  dementia  ·  DVT  ·  hemorrhage protocol  ·  interventional radiology  ·  occupational exposure  ·  preeclampsia  ·  restraints  ·  sedation  ·  sexual assault  ·  hemodialysis access  ·  vertebral compression fracture  ·  2023',g:'Kaiser Doc',gc:'t-algo',u:'https://sp-cloud.kp.org/sites/ERtoolkit/Shared%20Documents/assets/assets/kp-sbc-ed-new-provider-guide.pdf'},

];

const KP_PHONE_INDEX_STORAGE_KEY = 'kp_er_phone_directory_index_v1';
const KP_SERVICE_AGREEMENTS_STORAGE_KEY = 'kp_er_service_agreements_index_v1';
const KP_SERVICE_AGREEMENTS_URL = 'data/service_agreements_index.json';

function kpDefaultTagClass(type) {
  if (type === 'phrase') return 't-phrase';
  if (type === 'calc') return 't-calc';
  if (type === 'algo') return 't-algo';
  if (type === 'neuro') return 't-neuro';
  if (type === 'drug') return 't-drug';
  return 't-phone';
}

function kpDefaultIcon(type) {
  if (type === 'phrase') return '📋';
  if (type === 'calc') return '🧮';
  if (type === 'algo') return '🔀';
  if (type === 'neuro') return '🧠';
  if (type === 'drug') return '💊';
  if (type === 'imaging') return '🔬';
  if (type === 'staff') return '👤';
  if (type === 'page') return '📄';
  return '📞';
}

// ── PHONE DIRECTORY DEEP LINKS ─────────────────────────────────
// Every phone/imaging/staff row targets the directory page itself, which used
// to mean landing at the top of a 350-odd-row page and retyping the query. The
// row name now travels in ?q=, which ed-phone-directory.html feeds into its
// own filter and then scrolls to.
//
// The name is derived from the title at render time rather than stored per row
// on purpose: the `u` values in SEARCH_INDEX stay byte-identical to the ones
// the directory exports to localStorage. getSearchIndex() dedupes on
// type|t|u, and a mismatch there is what made every phone entry appear twice
// before 86e5517.
const KP_PHONE_DIRECTORY_PAGE = 'ed-phone-directory.html';

function kpPhoneQueryForTitle(title) {
  const t = String(title || '').trim();
  // Titles are "<HOSPITAL> — <row name>". Strip only a literal OMC/FMC prefix
  // and only the first separator, since names carry their own em dash
  // ("Social Work — After-Hours Line"). Rows with no prefix at all
  // ("SBC Child Abuse / CPS Hotline") are already the row name.
  const m = /^(?:OMC|FMC) — (.+)$/.exec(t);
  return (m ? m[1] : t).trim();
}

// Shared by all three search UIs (nav bar, home hero, ⌘K modal) so one query
// cannot produce three different destinations. Each caller validates the href
// with its own allowlist first and passes the result in as `base`.
function kpRewriteHref(base, item, query) {
  const href = String(base || '').trim();
  const q = String(query || '').trim();
  if (href === 'service-agreements.html' && q) {
    return `service-agreements.html?q=${encodeURIComponent(q)}`;
  }
  if (href === KP_PHONE_DIRECTORY_PAGE) {
    const name = (item && item.q) ? item.q : kpPhoneQueryForTitle(item && item.t);
    if (name) {
      // The hospital rides along so the page highlights the row in the right
      // panel: plenty of rows carry the same name under both OMC and FMC
      // (Vocera, the pacemaker vendors, the crisis lines).
      const hospital = item ? kpHospitalForItem(item) : '';
      const scope = hospital ? `&h=${hospital}` : '';
      return `${KP_PHONE_DIRECTORY_PAGE}?q=${encodeURIComponent(name)}${scope}`;
    }
  }
  return href;
}

// ── FULL DIAL NUMBERS ──────────────────────────────────────────
// The directory expands each 5-digit extension into a dialable number when it
// renders (extensionToFullNumber in ed-phone-directory.html), but the index
// only ever carried the extension: "49808" found OMC Triage and
// "(909) 724-9808" found nothing, even though that is the number on screen.
//
// Expanding in the normalizer covers the checked-in rows and the ones the
// directory exports to localStorage alike. Only `s` changes, so the type|t|u
// dedupe is untouched.
//
// Keep in sync with extensionToFullNumber() in ed-phone-directory.html —
// scripts/smoke-check.js asserts the two agree on every row.
function kpExtensionToFullNumber(ext, hospital) {
  if (!/^\d{5}$/.test(ext)) return '';
  // The 7 → 427 rule holds for both directories; see the note on the
  // directory's own copy.
  if (ext.charAt(0) === '7') return `(909) 427-${ext.slice(1)}`;
  if (hospital === 'omc') return `(909) 724-${ext.slice(1)}`;
  if (hospital === 'fmc') return `(909) 302-${ext.slice(1)}`;
  return '';
}

function kpHospitalForItem(item) {
  const m = /^(OMC|FMC) — /.exec(String(item.t || ''));
  if (m) return m[1].toLowerCase();
  const g = String(item.g || '');
  if (g.indexOf('OMC') === 0) return 'omc';
  if (g.indexOf('FMC') === 0) return 'fmc';
  return '';
}

function kpExpandExtensions(item) {
  if (String(item.u || '').split('#')[0] !== KP_PHONE_DIRECTORY_PAGE) return item.s;
  // Imaging order codes ("76377H") are not extensions; the directory excludes
  // them from the same expansion.
  if (item.type === 'imaging') return item.s;
  const exts = String(item.s || '').match(/\b\d{5}\b/g);
  if (!exts) return item.s;
  const hospital = kpHospitalForItem(item);
  const extra = [];
  const push = (value) => {
    if (value && item.s.indexOf(value) < 0 && extra.indexOf(value) < 0) extra.push(value);
  };
  exts.forEach((ext) => {
    const full = kpExtensionToFullNumber(ext, hospital);
    if (!full) return;
    // Both forms are needed: kpSearchMatch splits on punctuation, so the
    // formatted number alone can never match a typed "7249808".
    push(full);
    push(full.replace(/\D/g, ''));
  });
  if (!extra.length) return item.s;
  return `${item.s}  ·  ${extra.join('  ·  ')}`;
}

function kpNormalizeSearchItem(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const type = String(raw.type || 'phone');
  const t = String(raw.t || '').trim();
  const u = String(raw.u || '').trim();
  if (!t || !u) return null;
  const item = {
    type,
    i: String(raw.i || kpDefaultIcon(type)),
    t,
    s: String(raw.s || ''),
    g: String(raw.g || 'Reference'),
    gc: String(raw.gc || kpDefaultTagClass(type)),
    u,
  };
  // Optional explicit deep-link query, for the handful of rows a title cannot
  // identify on the target page (two directory rows can share a name and be
  // told apart only by their number).
  if (raw.q) item.q = String(raw.q).trim();
  item.s = kpExpandExtensions(item);
  return item;
}

function kpReadPhoneIndexFromStorage() {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(KP_PHONE_INDEX_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(kpNormalizeSearchItem).filter(Boolean);
  } catch (err) {
    return [];
  }
}

function kpBuildAgreementSearchSubtitle(agreement) {
  const chunks = [];
  if (Array.isArray(agreement.departments) && agreement.departments.length) {
    chunks.push(agreement.departments.join(' / '));
  }
  if (Array.isArray(agreement.tags) && agreement.tags.length) {
    chunks.push(agreement.tags.slice(0, 6).join(' '));
  }
  if (Array.isArray(agreement.summary_bullets) && agreement.summary_bullets.length) {
    chunks.push(agreement.summary_bullets.slice(0, 3).join(' '));
  }
  if (Array.isArray(agreement.ed_actions) && agreement.ed_actions.length) {
    chunks.push(agreement.ed_actions.slice(0, 2).join(' '));
  }
  if (agreement.last_updated) {
    chunks.push(`updated ${agreement.last_updated}`);
  }
  let subtitle = chunks.join(' · ').replace(/\s+/g, ' ').trim();
  if (subtitle.length > 380) subtitle = `${subtitle.slice(0, 377)}...`;
  return subtitle;
}

// ── SERVICE AGREEMENT DEEP LINKS ───────────────────────────────
// Agreement results come from two places: the hand-written type:'sa' rows in
// SEARCH_INDEX, which carry a #panel anchor and have always worked, and the 29
// records in data/service_agreements_index.json fetched below. The JSON rows
// emitted ?id=<slug>, a parameter service-agreements.html never read, so every
// one of them landed at the top of the page with nothing selected -- searching
// "Urology Service Agreement" worked while "Urology and Emergency Medicine
// Service Agreement 2019" did not, which is the same page either way.
//
// Ten JSON records are the same document as a hand-written panel under a
// different name and point straight at that panel. The rest are rendered as
// cards by the page from their own JSON fields and are reached with ?id=.
//
// This map is hand-checked on purpose rather than inferred from title
// similarity. A token-overlap pass sends "IM and EM Non-member Management" to
// the PLOS panel and "Psychiatry, IM Hospitalists, and Emergency Medicine" to
// the two-party psych panel; sending a clinician to the wrong agreement is
// worse than sending them to a generated card, so anything that is not plainly
// the same document is left out and gets its own card.
const KP_AGREEMENT_PANEL_MAP = {
  'prolonged-ed-los-sla': 'plos',
  'hip-fractures-ortho-im': 'hipfracture',
  'im-and-er-code-sepsis-service-agreement': 'im-codesepsis',
  'necrotizing-fasciitis-service-agreement': 'necfasc',
  'neurosurgery-ed-transfer-agreement': 'neurosurg-transfer',
  'ophthalmology-and-emergency-medicine-service-agreement': 'ophtho-em',
  'pediatric-appendicitis-service-line-agreement-with-appendicitis': 'pedsappendix',
  'psych-and-ed-service-agreement': 'psych-ed',
  'urology-and-emergency-medicine-service-agreement-2019': 'urology',
  'urology-and-emergency-medicine-service-agreement': 'urology',
};

function kpNormalizeAgreementSearchItem(agreement) {
  if (!agreement || typeof agreement !== 'object') return null;
  const title = String(agreement.title || '').trim();
  if (!title) return null;
  const agreementId = String(agreement.id || '').trim();
  const panel = KP_AGREEMENT_PANEL_MAP[agreementId];
  const href = panel
    ? `service-agreements.html#${panel}`
    : agreementId
      ? `service-agreements.html?id=${encodeURIComponent(agreementId)}`
      : `service-agreements.html?q=${encodeURIComponent(title)}`;
  return kpNormalizeSearchItem({
    type: 'page',
    i: '📑',
    t: title,
    s: kpBuildAgreementSearchSubtitle(agreement),
    g: 'Service Agreements',
    gc: 't-algo',
    u: href,
  });
}

function kpReadServiceAgreementIndexFromStorage() {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(KP_SERVICE_AGREEMENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(kpNormalizeSearchItem).filter(Boolean);
  } catch (err) {
    return [];
  }
}

function kpWriteServiceAgreementIndexToStorage(items) {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(KP_SERVICE_AGREEMENTS_STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    // Ignore storage quota/private mode failures.
  }
}

async function kpRefreshServiceAgreementIndex() {
  if (typeof window === 'undefined' || typeof fetch !== 'function') return;
  try {
    const res = await fetch(KP_SERVICE_AGREEMENTS_URL, { cache: 'no-store' });
    if (!res.ok) return;
    const payload = await res.json();
    const agreements = Array.isArray(payload && payload.agreements) ? payload.agreements : [];
    const items = agreements
      .filter((agreement) => {
        const src = String((agreement && agreement.source_filename) || '').toLowerCase();
        return src.endsWith('.doc') || src.endsWith('.docx');
      })
      .map(kpNormalizeAgreementSearchItem)
      .filter(Boolean);
    kpWriteServiceAgreementIndexToStorage(items);
    if (typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
      window.dispatchEvent(new CustomEvent('kp-search-index-updated'));
    }
  } catch (err) {
    // Ignore network failures so static search still works.
  }
}

function getSearchIndex() {
  const merged = [];
  const seen = new Set();

  const add = (item) => {
    const normalized = kpNormalizeSearchItem(item);
    if (!normalized) return;
    // Dedupe on identity only (type + title + target). The keyword blob `s`
    // differs between the hand-written phone rows in SEARCH_INDEX and the
    // ones ed-phone-directory.html exports to localStorage, so including it
    // let both survive — every phone entry appeared twice once a user had
    // opened the directory. Genuinely custom entries have their own title
    // and still come through.
    const key = [
      normalized.type,
      normalized.t.toLowerCase(),
      normalized.u.toLowerCase(),
    ].join('|');
    if (seen.has(key)) return;
    seen.add(key);
    merged.push(normalized);
  };

  SEARCH_INDEX.forEach(add);
  kpReadPhoneIndexFromStorage().forEach(add);
  kpReadServiceAgreementIndexFromStorage().forEach(add);
  return merged;
}

// ── SHARED SEARCH ──────────────────────────────────────────────────────
// One matcher for every search box on the site. Previously there were three
// (this file's nav bar, theme.js's Cmd-K modal, index.html's hero) with
// different rules, so the same query gave different answers depending on
// which box you used.
const KP_SEARCH_SPLIT = /[\s\-\/(),.:;]+/;
const KP_SEARCH_LIMIT = 25;

// Union of both historical behaviours: the whole query appearing as a
// substring (what the nav bar did) OR every token being the prefix of some
// word (what the hero and modal did). A superset of each, so nothing that
// was findable before stops being findable, and reversed word order
// ("turnaround radiology") now works everywhere.
function kpSearchMatch(item, lo, tokens) {
  const hay = [item.t, item.s, item.g].join(' ').toLowerCase();
  if (hay.indexOf(lo) >= 0) return true;
  const words = hay.split(KP_SEARCH_SPLIT).filter(Boolean);
  return tokens.every((tok) => words.some((w) => w.startsWith(tok)));
}

// Rank by where the match lives: title-prefix > title-word > keyword-only.
function kpSearchRank(item, firstToken) {
  const t = (item.t || '').toLowerCase();
  if (t.indexOf(firstToken) === 0) return 0;
  const words = t.split(KP_SEARCH_SPLIT);
  for (let i = 0; i < words.length; i++) {
    if (words[i] && words[i].startsWith(firstToken)) return 1;
  }
  return 2;
}

// `filter` lets each UI apply its own filter chips. Dotphrases are excluded
// unless asked for: there are ~100 of them and they would swamp every query.
function kpRunSearch(query, options) {
  const opts = options || {};
  const lo = String(query || '').trim().toLowerCase();
  if (!lo) return { results: [], total: 0 };
  const tokens = lo.split(/\s+/).filter(Boolean);

  const matched = getSearchIndex().filter((item) => {
    if (!opts.includePhrases && item.type === 'phrase') return false;
    if (typeof opts.filter === 'function' && !opts.filter(item)) return false;
    return kpSearchMatch(item, lo, tokens);
  });

  const first = tokens[0] || lo;
  matched.sort((a, b) => kpSearchRank(a, first) - kpSearchRank(b, first));

  const limit = opts.limit || KP_SEARCH_LIMIT;
  return { results: matched.slice(0, limit), total: matched.length };
}

if (typeof window !== 'undefined') {
  window.getSearchIndex = getSearchIndex;
  window.KP_ER_SEARCH = {
    getSearchIndex,
    runSearch: kpRunSearch,
    rewriteHref: kpRewriteHref,
    phoneQueryForTitle: kpPhoneQueryForTitle,
    agreementPanelMap: KP_AGREEMENT_PANEL_MAP,
    serviceAgreementsUrl: KP_SERVICE_AGREEMENTS_URL,
    searchLimit: KP_SEARCH_LIMIT,
    phoneIndexStorageKey: KP_PHONE_INDEX_STORAGE_KEY,
    serviceAgreementsStorageKey: KP_SERVICE_AGREEMENTS_STORAGE_KEY,
  };
  kpRefreshServiceAgreementIndex();
}

(function initSharedNavSearch() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  // Home has a dedicated hero search. Directory has its own large live-search bar.
  if (document.getElementById('si') || document.getElementById('globalSearch')) return;
  if (document.getElementById('kp-shared-search-host')) return;

  const nav = document.querySelector('.sitenav');
  if (!nav) return;

  const styleId = 'kp-shared-search-style';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
#kp-shared-search-host{background:#0d1829;border-bottom:1px solid #1a2d48;padding:10px 20px}
#kp-shared-search-wrap{max-width:1200px;margin:0 auto;position:relative}
#kp-shared-search-input{width:100%;padding:12px 40px 12px 44px;background:#111f35;border:1px solid #243d5c;border-radius:10px;color:#e8f0fc;font-size:14px;outline:none;transition:border-color .15s,box-shadow .15s}
#kp-shared-search-input:focus{border-color:#3b82f6;box-shadow:0 0 0 3px rgba(59,130,246,.15)}
#kp-shared-search-input::placeholder{color:#4a6280}
#kp-shared-search-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:15px;pointer-events:none}
#kp-shared-search-kbd{position:absolute;right:12px;top:50%;transform:translateY(-50%);font:11px 'JetBrains Mono',monospace;color:#8fa8c8;background:#0d2038;border:1px solid #1a2d48;padding:2px 7px;border-radius:5px}
#kp-shared-search-dd{position:absolute;left:0;right:0;top:calc(100% + 8px);background:#0d1829;border:1px solid #243d5c;border-radius:12px;overflow:hidden;box-shadow:0 22px 48px rgba(0,0,0,.55);display:none;max-height:68vh;overflow-y:auto;z-index:1000}
#kp-shared-search-dd.open{display:block}
.kp-sg{padding:7px 14px 4px;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#4a6280;border-top:1px solid #1a2d48;background:#0d1829;position:sticky;top:0}
.kp-sg:first-child{border-top:none}
.kp-sr{display:flex;align-items:center;gap:10px;padding:9px 14px;text-decoration:none}
.kp-sr:hover,.kp-sr.hi{background:#111f35}
.kp-sr:focus-visible{outline:2px solid #60a5fa;outline-offset:-2px}
.kp-si{width:20px;text-align:center;font-size:14px;flex-shrink:0}
.kp-sb{flex:1;min-width:0}
.kp-st{font-size:13px;color:#e8f0fc;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kp-ss{font-size:11px;color:#8fa8c8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kp-tag{font-size:10px;padding:2px 7px;border-radius:20px;font-weight:700;border:1px solid transparent;white-space:nowrap;flex-shrink:0}
.kp-empty{padding:16px 14px;text-align:center;color:#8fa8c8;font-size:12px}
.kp-foot{padding:6px 14px 8px;font-size:11px;color:#8fa8c8;border-top:1px solid #1a2d48}
.kp-tag.t-phrase{background:#0d2038;color:#38bdf8;border-color:#0369a1}
.kp-tag.t-calc{background:#0d2d1f;color:#4ade80;border-color:#15803d}
.kp-tag.t-drug{background:#2d1f0d;color:#fb923c;border-color:#c2410c}
.kp-tag.t-phone{background:#1f1a0d;color:#facc15;border-color:#a16207}
.kp-tag.t-algo{background:#0d2d2d;color:#22d3ee;border-color:#0e7490}
.kp-tag.t-neuro{background:#1f0d2d;color:#e879f9;border-color:#a21caf}
@media(max-width:640px){#kp-shared-search-host{padding:8px 12px}#kp-shared-search-kbd{display:none}}
`;
    document.head.appendChild(style);
  }

  const host = document.createElement('div');
  host.id = 'kp-shared-search-host';
  host.innerHTML = `
<div id="kp-shared-search-wrap">
  <span id="kp-shared-search-icon">🔎</span>
  <input id="kp-shared-search-input" type="text" autocomplete="off" spellcheck="false" placeholder="Search toolkit + phone directory..."
    role="combobox" aria-autocomplete="list" aria-haspopup="listbox" aria-expanded="false"
    aria-controls="kp-shared-search-dd" aria-label="Search toolkit and phone directory">
  <span id="kp-shared-search-kbd">⌘K</span>
  <div id="kp-shared-search-dd" role="listbox" aria-label="Search results"></div>
</div>`;
  nav.insertAdjacentElement('afterend', host);

  const input = document.getElementById('kp-shared-search-input');
  const dd = document.getElementById('kp-shared-search-dd');
  let hiIdx = -1;

  const GROUP_PRIORITY = [
    'Dotphrases',
    'Calculators',
    'Algorithms',
    'Neuro Hub',
    'Peds Fever',
    'Drugs',
    'OMC',
    'FMC',
    'External',
    'OMC Imaging Orders',
    'FMC Imaging Orders',
    'OMC Key Staff',
    'FMC Key Staff',
    'Service Agreements',
    'Reference',
  ];

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (ch) => (
    ch === '&' ? '&amp;' :
    ch === '<' ? '&lt;' :
    ch === '>' ? '&gt;' :
    ch === '"' ? '&quot;' : '&#39;'
  ));

  const safeHref = (href) => {
    const trimmed = String(href || '').trim();
    if (/^https?:\/\/[^\s]+$/i.test(trimmed)) return trimmed;
    if (/^[A-Za-z0-9._/-]+\.html(?:\?[A-Za-z0-9._%=&:+-]+)?(?:#[A-Za-z0-9._:-]+)?$/.test(trimmed)) return trimmed;
    if (/^assets\/[A-Za-z0-9._%-]+\.[A-Za-z0-9]+$/.test(trimmed)) return trimmed;
    return 'index.html';
  };
  const resultHref = (item, query) => kpRewriteHref(safeHref(item && item.u), item, query);
  const setExpanded = (open) => input.setAttribute('aria-expanded', open ? 'true' : 'false');
  const clearActiveDescendant = () => input.removeAttribute('aria-activedescendant');
  const setActiveDescendant = (rows) => {
    if (hiIdx >= 0 && rows[hiIdx] && rows[hiIdx].id) input.setAttribute('aria-activedescendant', rows[hiIdx].id);
    else clearActiveDescendant();
  };

  const getGroup = (item) => {
    if (item.type === 'phrase') return 'Dotphrases';
    if (item.type === 'calc') return 'Calculators';
    if (item.type === 'algo') return 'Algorithms';
    if (item.type === 'neuro') return 'Neuro Hub';
    if (item.type === 'drug') return 'Drugs';
    if (item.type === 'imaging') return item.g || 'Imaging Orders';
    if (item.type === 'staff') return item.g || 'Key Staff';
    if (item.type === 'page') return item.g || 'Reference';
    if (item.type === 'phone') return item.g || 'Phone Directory';
    return item.g || 'Other';
  };

  const orderedGroups = (groups) => {
    const names = Object.keys(groups);
    const remaining = names
      .filter((name) => !GROUP_PRIORITY.includes(name))
      .sort((a, b) => a.localeCompare(b));
    return GROUP_PRIORITY.filter((name) => groups[name]).concat(remaining);
  };

  const render = (rawQuery) => {
    const query = (rawQuery || '').trim();
    if (!query) {
      dd.classList.remove('open');
      dd.innerHTML = '';
      hiIdx = -1;
      clearActiveDescendant();
      setExpanded(false);
      return;
    }

    const ran = kpRunSearch(query);
    let results = ran.results;
    const total = ran.total;
    hiIdx = -1;

    if (!results.length) {
      dd.innerHTML = '<div class="kp-empty" role="status" aria-live="polite">No results</div>';
      dd.classList.add('open');
      setExpanded(true);
      return;
    }

    const grouped = {};
    results.forEach((item) => {
      const grp = getGroup(item);
      if (!grouped[grp]) grouped[grp] = [];
      grouped[grp].push(item);
    });

    let html = '';
    let rowIndex = 0;
    // results is already rank-sorted by the shared runner, so order groups by
    // where each one's best result lands in that list. Keeps the rendered
    // order consistent with the hero and the Cmd-K modal, which do the same.
    const groupPos = {};
    results.forEach((item, i) => {
      const g = getGroup(item);
      if (!(g in groupPos)) groupPos[g] = i;
    });
    orderedGroups(grouped)
      .sort((a, b) => (groupPos[a] || 0) - (groupPos[b] || 0))
      .forEach((groupName) => {
      html += `<div class="kp-sg">${escapeHtml(groupName)}</div>`;
      grouped[groupName].forEach((item) => {
        const rowId = `kp-sr-${rowIndex++}`;
        html += `<a class="kp-sr" id="${rowId}" role="option" aria-selected="false" href="${resultHref(item, query)}">
  <span class="kp-si">${escapeHtml(item.i)}</span>
  <div class="kp-sb">
    <div class="kp-st">${escapeHtml(item.t)}</div>
    <div class="kp-ss">${escapeHtml(item.s)}</div>
  </div>
  <span class="kp-tag ${escapeHtml(item.gc)}">${escapeHtml(item.g)}</span>
</a>`;
      });
    });

    if (total > 24) {
      html += `<div class="kp-foot">Showing ${results.length} of ${total} results</div>`;
    }

    dd.innerHTML = html;
    dd.classList.add('open');
    setExpanded(true);
    clearActiveDescendant();
  };

  input.addEventListener('input', () => render(input.value));
  input.addEventListener('focus', () => { if (input.value.trim()) render(input.value); });
  window.addEventListener('kp-search-index-updated', () => {
    if (input.value.trim()) render(input.value);
  });
  input.addEventListener('keydown', (e) => {
    const rows = Array.from(dd.querySelectorAll('.kp-sr'));
    if (e.key === 'ArrowDown') {
      hiIdx = Math.min(hiIdx + 1, rows.length - 1);
      rows.forEach((el, i) => {
        const active = i === hiIdx;
        el.classList.toggle('hi', active);
        el.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      setActiveDescendant(rows);
      if (rows[hiIdx]) rows[hiIdx].scrollIntoView({ block: 'nearest' });
      e.preventDefault();
      return;
    }
    if (e.key === 'ArrowUp') {
      hiIdx = Math.max(hiIdx - 1, 0);
      rows.forEach((el, i) => {
        const active = i === hiIdx;
        el.classList.toggle('hi', active);
        el.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      setActiveDescendant(rows);
      e.preventDefault();
      return;
    }
    if (e.key === 'Enter' && hiIdx >= 0 && rows[hiIdx]) {
      rows[hiIdx].click();
      return;
    }
    if (e.key === 'Escape') {
      dd.classList.remove('open');
      setExpanded(false);
      clearActiveDescendant();
      input.blur();
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#kp-shared-search-wrap')) {
      dd.classList.remove('open');
      setExpanded(false);
      clearActiveDescendant();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      input.focus();
      input.select();
    }
  });
})();
