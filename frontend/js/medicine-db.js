/**
 * MedScan AI — Built-in Medicine Database
 * Contains ~100 commonly recognized medicines with structured medical information.
 * 
 * DISCLAIMER: This database is for informational/educational purposes only.
 * Always consult a healthcare professional for medical advice.
 */

const MEDICINE_DB = [
  // ═══════════════════════════════════════
  // PAIN & FEVER
  // ═══════════════════════════════════════
  {
    name: "Paracetamol",
    aliases: ["Acetaminophen", "Tylenol", "Crocin", "Dolo", "Calpol", "Panadol"],
    composition: "Paracetamol (Acetaminophen)",
    drugClass: "Analgesic / Antipyretic",
    uses: ["Pain relief", "Fever reduction", "Headache", "Muscle aches", "Toothache"],
    typicalDosage: "Adults: 500–1000 mg every 4–6 hours. Max 4g/day.",
    sideEffects: ["Nausea", "Rash (rare)", "Liver damage (overdose)"],
    warnings: ["Do not exceed recommended dose", "Avoid with alcohol", "Liver toxicity risk with overdose"],
    isHighRisk: false
  },
  {
    name: "Ibuprofen",
    aliases: ["Advil", "Motrin", "Brufen", "Nurofen", "Ibugesic"],
    composition: "Ibuprofen",
    drugClass: "NSAID (Non-Steroidal Anti-Inflammatory Drug)",
    uses: ["Pain relief", "Inflammation", "Fever", "Arthritis", "Menstrual cramps"],
    typicalDosage: "Adults: 200–400 mg every 4–6 hours. Max 1200 mg/day (OTC).",
    sideEffects: ["Stomach upset", "Nausea", "Dizziness", "Heartburn", "GI bleeding (rare)"],
    warnings: ["Take with food", "Avoid in kidney disease", "Not recommended in late pregnancy", "Increased cardiovascular risk with prolonged use"],
    isHighRisk: false
  },
  {
    name: "Aspirin",
    aliases: ["Ecosprin", "Disprin", "Bayer Aspirin", "Acetylsalicylic Acid"],
    composition: "Acetylsalicylic Acid (Aspirin)",
    drugClass: "NSAID / Antiplatelet",
    uses: ["Pain relief", "Fever", "Inflammation", "Heart attack prevention", "Blood thinning"],
    typicalDosage: "Pain: 325–650 mg every 4–6 hours. Cardiac: 75–100 mg daily.",
    sideEffects: ["Stomach irritation", "GI bleeding", "Tinnitus", "Bruising"],
    warnings: ["Not for children under 16 (Reye's syndrome risk)", "Avoid if allergic to NSAIDs", "Increases bleeding risk"],
    isHighRisk: false
  },
  {
    name: "Diclofenac",
    aliases: ["Voltaren", "Voveran", "Cataflam", "Diclofenac Sodium"],
    composition: "Diclofenac Sodium",
    drugClass: "NSAID",
    uses: ["Pain relief", "Inflammation", "Arthritis", "Sprains", "Post-operative pain"],
    typicalDosage: "Adults: 50 mg 2–3 times daily or 75 mg twice daily.",
    sideEffects: ["Stomach pain", "Nausea", "Headache", "Dizziness", "Elevated liver enzymes"],
    warnings: ["Take with food", "Avoid in heart failure", "Monitor liver function", "Cardiovascular risk with long-term use"],
    isHighRisk: false
  },
  {
    name: "Naproxen",
    aliases: ["Aleve", "Naprosyn", "Anaprox"],
    composition: "Naproxen Sodium",
    drugClass: "NSAID",
    uses: ["Pain relief", "Inflammation", "Arthritis", "Gout", "Menstrual cramps"],
    typicalDosage: "Adults: 250–500 mg twice daily.",
    sideEffects: ["Stomach upset", "Drowsiness", "Headache", "Dizziness"],
    warnings: ["Take with food", "Avoid in kidney disease", "Cardiovascular risk"],
    isHighRisk: false
  },
  {
    name: "Tramadol",
    aliases: ["Ultram", "Contramal", "Tramadol HCl"],
    composition: "Tramadol Hydrochloride",
    drugClass: "Opioid Analgesic",
    uses: ["Moderate to severe pain", "Post-surgical pain", "Chronic pain"],
    typicalDosage: "Adults: 50–100 mg every 4–6 hours. Max 400 mg/day.",
    sideEffects: ["Dizziness", "Nausea", "Constipation", "Drowsiness", "Headache"],
    warnings: ["Risk of dependence and addiction", "Do not combine with alcohol", "Seizure risk", "Respiratory depression risk", "Controlled substance"],
    isHighRisk: true
  },

  // ═══════════════════════════════════════
  // ANTIBIOTICS
  // ═══════════════════════════════════════
  {
    name: "Amoxicillin",
    aliases: ["Amoxil", "Mox", "Novamox", "Augmentin (combination)"],
    composition: "Amoxicillin Trihydrate",
    drugClass: "Penicillin-type Antibiotic",
    uses: ["Bacterial infections", "Ear infections", "Urinary tract infections", "Respiratory infections", "Dental infections"],
    typicalDosage: "Adults: 250–500 mg every 8 hours or 500–875 mg every 12 hours.",
    sideEffects: ["Diarrhea", "Nausea", "Rash", "Vomiting", "Allergic reactions"],
    warnings: ["Complete the full course", "Inform doctor of penicillin allergy", "Misuse contributes to antibiotic resistance", "May reduce oral contraceptive effectiveness"],
    isHighRisk: true
  },
  {
    name: "Azithromycin",
    aliases: ["Zithromax", "Z-Pack", "Azee", "Azithral"],
    composition: "Azithromycin Dihydrate",
    drugClass: "Macrolide Antibiotic",
    uses: ["Bacterial infections", "Respiratory infections", "Skin infections", "Ear infections", "STIs"],
    typicalDosage: "Adults: 500 mg on day 1, then 250 mg daily for 4 days (Z-pack). Or 500 mg daily for 3 days.",
    sideEffects: ["Nausea", "Diarrhea", "Abdominal pain", "Headache"],
    warnings: ["Complete the full course", "QT prolongation risk", "Misuse contributes to antibiotic resistance", "Inform doctor of liver issues"],
    isHighRisk: true
  },
  {
    name: "Ciprofloxacin",
    aliases: ["Cipro", "Ciplox", "Cifran"],
    composition: "Ciprofloxacin Hydrochloride",
    drugClass: "Fluoroquinolone Antibiotic",
    uses: ["Urinary tract infections", "Respiratory infections", "GI infections", "Bone/joint infections"],
    typicalDosage: "Adults: 250–750 mg every 12 hours for 7–14 days.",
    sideEffects: ["Nausea", "Diarrhea", "Dizziness", "Tendon pain", "Photosensitivity"],
    warnings: ["Tendon rupture risk", "Avoid in children", "Complete the full course", "Misuse contributes to antibiotic resistance", "May cause peripheral neuropathy"],
    isHighRisk: true
  },
  {
    name: "Metronidazole",
    aliases: ["Flagyl", "Metrogyl", "Metro"],
    composition: "Metronidazole",
    drugClass: "Nitroimidazole Antibiotic / Antiprotozoal",
    uses: ["Bacterial infections", "Parasitic infections", "Dental infections", "Amoebiasis", "Giardiasis"],
    typicalDosage: "Adults: 400–500 mg 2–3 times daily for 7–10 days.",
    sideEffects: ["Nausea", "Metallic taste", "Headache", "Dark urine", "Dizziness"],
    warnings: ["Absolutely avoid alcohol during and 48 hours after treatment", "Complete the full course", "Misuse contributes to antibiotic resistance"],
    isHighRisk: true
  },
  {
    name: "Doxycycline",
    aliases: ["Vibramycin", "Doxy", "Doxylab"],
    composition: "Doxycycline Hyclate",
    drugClass: "Tetracycline Antibiotic",
    uses: ["Bacterial infections", "Acne", "Malaria prevention", "Respiratory infections", "Lyme disease"],
    typicalDosage: "Adults: 100 mg twice daily on day 1, then 100 mg once or twice daily.",
    sideEffects: ["Nausea", "Photosensitivity", "Esophageal irritation", "Diarrhea"],
    warnings: ["Avoid sun exposure", "Take upright with water", "Not for children under 8", "Complete the full course", "Misuse contributes to antibiotic resistance"],
    isHighRisk: true
  },
  {
    name: "Cephalexin",
    aliases: ["Keflex", "Cefalexin", "Sporidex"],
    composition: "Cephalexin Monohydrate",
    drugClass: "Cephalosporin Antibiotic",
    uses: ["Skin infections", "Urinary tract infections", "Respiratory infections", "Bone infections"],
    typicalDosage: "Adults: 250–500 mg every 6 hours.",
    sideEffects: ["Diarrhea", "Nausea", "Stomach pain", "Rash"],
    warnings: ["Inform of penicillin allergy (cross-reactivity)", "Complete the full course", "Misuse contributes to antibiotic resistance"],
    isHighRisk: true
  },
  {
    name: "Levofloxacin",
    aliases: ["Levaquin", "Levoflox", "Tavanic"],
    composition: "Levofloxacin Hemihydrate",
    drugClass: "Fluoroquinolone Antibiotic",
    uses: ["Pneumonia", "Urinary tract infections", "Sinusitis", "Skin infections"],
    typicalDosage: "Adults: 250–750 mg once daily for 7–14 days.",
    sideEffects: ["Nausea", "Diarrhea", "Headache", "Insomnia", "Tendon pain"],
    warnings: ["Tendon rupture risk", "QT prolongation", "Peripheral neuropathy risk", "Complete the full course"],
    isHighRisk: true
  },
  {
    name: "Clindamycin",
    aliases: ["Cleocin", "Dalacin", "Clindac"],
    composition: "Clindamycin Hydrochloride",
    drugClass: "Lincosamide Antibiotic",
    uses: ["Skin infections", "Dental infections", "Bone infections", "Pelvic infections", "Acne (topical)"],
    typicalDosage: "Adults: 150–300 mg every 6 hours.",
    sideEffects: ["Diarrhea", "Nausea", "Rash", "Abdominal pain"],
    warnings: ["Risk of C. difficile colitis", "Stop if severe diarrhea occurs", "Complete the full course"],
    isHighRisk: true
  },

  // ═══════════════════════════════════════
  // GASTROINTESTINAL
  // ═══════════════════════════════════════
  {
    name: "Omeprazole",
    aliases: ["Prilosec", "Omez", "Losec"],
    composition: "Omeprazole",
    drugClass: "Proton Pump Inhibitor (PPI)",
    uses: ["Acid reflux (GERD)", "Stomach ulcers", "Heartburn", "Zollinger-Ellison syndrome", "H. pylori eradication (combination)"],
    typicalDosage: "Adults: 20–40 mg once daily before meals.",
    sideEffects: ["Headache", "Nausea", "Diarrhea", "Abdominal pain", "Flatulence"],
    warnings: ["Long-term use may increase fracture risk", "Vitamin B12 deficiency with prolonged use", "May mask stomach cancer symptoms"],
    isHighRisk: false
  },
  {
    name: "Pantoprazole",
    aliases: ["Protonix", "Pan", "Pantop", "Pan-D"],
    composition: "Pantoprazole Sodium",
    drugClass: "Proton Pump Inhibitor (PPI)",
    uses: ["Acid reflux (GERD)", "Stomach ulcers", "Erosive esophagitis", "Heartburn"],
    typicalDosage: "Adults: 20–40 mg once daily before breakfast.",
    sideEffects: ["Headache", "Diarrhea", "Nausea", "Abdominal pain"],
    warnings: ["Long-term use may increase fracture risk", "Magnesium deficiency with prolonged use"],
    isHighRisk: false
  },
  {
    name: "Ranitidine",
    aliases: ["Zantac", "Rantac", "Aciloc"],
    composition: "Ranitidine Hydrochloride",
    drugClass: "H2 Receptor Antagonist",
    uses: ["Acid reflux", "Stomach ulcers", "Heartburn", "Zollinger-Ellison syndrome"],
    typicalDosage: "Adults: 150 mg twice daily or 300 mg at bedtime.",
    sideEffects: ["Headache", "Dizziness", "Constipation", "Diarrhea"],
    warnings: ["Withdrawn in many countries due to NDMA contamination concerns", "Consult pharmacist for availability", "May mask stomach cancer symptoms"],
    isHighRisk: false
  },
  {
    name: "Domperidone",
    aliases: ["Motilium", "Domstal", "Vomistop"],
    composition: "Domperidone",
    drugClass: "Dopamine Antagonist / Antiemetic",
    uses: ["Nausea and vomiting", "Bloating", "Gastroparesis", "Acid reflux"],
    typicalDosage: "Adults: 10 mg up to 3 times daily before meals.",
    sideEffects: ["Dry mouth", "Headache", "Diarrhea", "Drowsiness"],
    warnings: ["Cardiac arrhythmia risk", "Not recommended for long-term use", "Restricted in some countries"],
    isHighRisk: false
  },
  {
    name: "Ondansetron",
    aliases: ["Zofran", "Emeset", "Vomikind"],
    composition: "Ondansetron Hydrochloride",
    drugClass: "5-HT3 Receptor Antagonist / Antiemetic",
    uses: ["Nausea and vomiting", "Chemotherapy-induced nausea", "Post-operative nausea"],
    typicalDosage: "Adults: 4–8 mg every 8 hours as needed.",
    sideEffects: ["Headache", "Constipation", "Dizziness", "Fatigue"],
    warnings: ["QT prolongation risk", "Use caution in liver disease"],
    isHighRisk: false
  },
  {
    name: "Loperamide",
    aliases: ["Imodium", "Lopamide", "Eldoper"],
    composition: "Loperamide Hydrochloride",
    drugClass: "Antidiarrheal",
    uses: ["Acute diarrhea", "Chronic diarrhea", "Traveler's diarrhea"],
    typicalDosage: "Adults: 4 mg initially, then 2 mg after each loose stool. Max 16 mg/day.",
    sideEffects: ["Constipation", "Abdominal cramps", "Dizziness", "Nausea"],
    warnings: ["Do not use if blood in stool", "Not for bacterial dysentery", "Abuse potential at high doses"],
    isHighRisk: false
  },
  {
    name: "Sucralfate",
    aliases: ["Carafate", "Sucrafil"],
    composition: "Sucralfate",
    drugClass: "Mucosal Protective Agent",
    uses: ["Stomach ulcers", "Duodenal ulcers", "GERD"],
    typicalDosage: "Adults: 1 g four times daily on empty stomach.",
    sideEffects: ["Constipation", "Dry mouth", "Nausea"],
    warnings: ["Take on empty stomach", "May interfere with absorption of other drugs"],
    isHighRisk: false
  },

  // ═══════════════════════════════════════
  // ALLERGY & RESPIRATORY
  // ═══════════════════════════════════════
  {
    name: "Cetirizine",
    aliases: ["Zyrtec", "Cetzine", "Alerid"],
    composition: "Cetirizine Hydrochloride",
    drugClass: "Second-Generation Antihistamine",
    uses: ["Allergies", "Hay fever", "Urticaria (hives)", "Itching", "Allergic rhinitis"],
    typicalDosage: "Adults: 10 mg once daily.",
    sideEffects: ["Drowsiness", "Dry mouth", "Fatigue", "Headache"],
    warnings: ["May cause drowsiness", "Avoid alcohol", "Use caution when driving"],
    isHighRisk: false
  },
  {
    name: "Loratadine",
    aliases: ["Claritin", "Lorfast", "Alavert"],
    composition: "Loratadine",
    drugClass: "Second-Generation Antihistamine",
    uses: ["Allergies", "Hay fever", "Urticaria (hives)", "Allergic rhinitis"],
    typicalDosage: "Adults: 10 mg once daily.",
    sideEffects: ["Headache", "Dry mouth", "Fatigue", "Drowsiness (rare)"],
    warnings: ["Less sedating than first-gen antihistamines", "Caution in liver disease"],
    isHighRisk: false
  },
  {
    name: "Fexofenadine",
    aliases: ["Allegra", "Fexo", "Telfast"],
    composition: "Fexofenadine Hydrochloride",
    drugClass: "Second-Generation Antihistamine",
    uses: ["Allergies", "Hay fever", "Chronic urticaria", "Allergic rhinitis"],
    typicalDosage: "Adults: 120 mg once daily or 180 mg once daily.",
    sideEffects: ["Headache", "Nausea", "Dizziness", "Back pain (rare)"],
    warnings: ["Non-sedating antihistamine", "Avoid with fruit juices (reduces absorption)"],
    isHighRisk: false
  },
  {
    name: "Montelukast",
    aliases: ["Singulair", "Montair", "Montek"],
    composition: "Montelukast Sodium",
    drugClass: "Leukotriene Receptor Antagonist",
    uses: ["Asthma prevention", "Allergic rhinitis", "Exercise-induced bronchoconstriction"],
    typicalDosage: "Adults: 10 mg once daily in the evening.",
    sideEffects: ["Headache", "Abdominal pain", "Fatigue", "Dizziness"],
    warnings: ["Not for acute asthma attacks", "Neuropsychiatric events reported (mood changes, suicidal thoughts)", "FDA boxed warning"],
    isHighRisk: false
  },
  {
    name: "Salbutamol",
    aliases: ["Albuterol", "Ventolin", "ProAir", "Asthalin", "Sultolin"],
    composition: "Salbutamol Sulfate",
    drugClass: "Short-Acting Beta-2 Agonist (SABA) Bronchodilator",
    uses: ["Asthma relief", "Bronchospasm", "COPD", "Exercise-induced asthma"],
    typicalDosage: "Inhaler: 1–2 puffs (100 mcg each) every 4–6 hours as needed.",
    sideEffects: ["Tremor", "Palpitations", "Headache", "Muscle cramps", "Nervousness"],
    warnings: ["Rescue inhaler only — not for regular prevention", "Seek medical help if needing more than usual", "Overuse may worsen asthma"],
    isHighRisk: false
  },
  {
    name: "Budesonide",
    aliases: ["Pulmicort", "Budecort", "Rhinocort"],
    composition: "Budesonide",
    drugClass: "Inhaled Corticosteroid",
    uses: ["Asthma prevention", "COPD", "Allergic rhinitis", "Inflammatory bowel disease"],
    typicalDosage: "Inhaler: 200–400 mcg twice daily. Nasal: 1–2 sprays per nostril daily.",
    sideEffects: ["Oral thrush", "Hoarseness", "Cough", "Headache"],
    warnings: ["Rinse mouth after inhaler use", "Not for acute asthma attacks", "Steroid — potential for immunosuppression with systemic absorption"],
    isHighRisk: true
  },

  // ═══════════════════════════════════════
  // CARDIOVASCULAR
  // ═══════════════════════════════════════
  {
    name: "Atorvastatin",
    aliases: ["Lipitor", "Atorva", "Tonact"],
    composition: "Atorvastatin Calcium",
    drugClass: "Statin (HMG-CoA Reductase Inhibitor)",
    uses: ["High cholesterol", "Cardiovascular risk reduction", "Hyperlipidemia"],
    typicalDosage: "Adults: 10–80 mg once daily.",
    sideEffects: ["Muscle pain", "Headache", "Nausea", "Diarrhea", "Elevated liver enzymes"],
    warnings: ["Report unexplained muscle pain", "Monitor liver function", "Avoid grapefruit juice", "Not for use in pregnancy"],
    isHighRisk: false
  },
  {
    name: "Amlodipine",
    aliases: ["Norvasc", "Amlong", "Amlod", "Amlopress"],
    composition: "Amlodipine Besylate",
    drugClass: "Calcium Channel Blocker",
    uses: ["High blood pressure", "Angina (chest pain)", "Coronary artery disease"],
    typicalDosage: "Adults: 5–10 mg once daily.",
    sideEffects: ["Swelling (ankle/feet)", "Dizziness", "Flushing", "Fatigue", "Palpitations"],
    warnings: ["Do not stop abruptly", "Monitor blood pressure regularly", "Grapefruit interaction"],
    isHighRisk: false
  },
  {
    name: "Metoprolol",
    aliases: ["Lopressor", "Betaloc", "Toprol-XL"],
    composition: "Metoprolol Succinate / Tartrate",
    drugClass: "Beta-Blocker",
    uses: ["High blood pressure", "Angina", "Heart failure", "Post-heart attack", "Arrhythmias"],
    typicalDosage: "Adults: 25–100 mg once or twice daily (depends on formulation).",
    sideEffects: ["Fatigue", "Dizziness", "Bradycardia", "Cold extremities", "Depression"],
    warnings: ["Do not stop abruptly (rebound effect)", "Masks hypoglycemia symptoms in diabetics", "Caution in asthma/COPD"],
    isHighRisk: false
  },
  {
    name: "Losartan",
    aliases: ["Cozaar", "Losar", "Losanorm"],
    composition: "Losartan Potassium",
    drugClass: "Angiotensin II Receptor Blocker (ARB)",
    uses: ["High blood pressure", "Diabetic nephropathy", "Heart failure", "Stroke prevention"],
    typicalDosage: "Adults: 50–100 mg once daily.",
    sideEffects: ["Dizziness", "Fatigue", "Hyperkalemia", "Back pain", "Nasal congestion"],
    warnings: ["Not for use in pregnancy", "Monitor potassium levels", "May cause kidney function changes"],
    isHighRisk: false
  },
  {
    name: "Enalapril",
    aliases: ["Vasotec", "Enam", "Envas"],
    composition: "Enalapril Maleate",
    drugClass: "ACE Inhibitor",
    uses: ["High blood pressure", "Heart failure", "Diabetic nephropathy"],
    typicalDosage: "Adults: 5–20 mg once or twice daily.",
    sideEffects: ["Dry cough", "Dizziness", "Headache", "Hyperkalemia", "Fatigue"],
    warnings: ["Not for use in pregnancy", "Angioedema risk", "Monitor kidney function and potassium"],
    isHighRisk: false
  },
  {
    name: "Telmisartan",
    aliases: ["Micardis", "Telma", "Telmikind"],
    composition: "Telmisartan",
    drugClass: "Angiotensin II Receptor Blocker (ARB)",
    uses: ["High blood pressure", "Cardiovascular risk reduction"],
    typicalDosage: "Adults: 20–80 mg once daily.",
    sideEffects: ["Dizziness", "Back pain", "Diarrhea", "Sinusitis"],
    warnings: ["Not for use in pregnancy", "Monitor potassium levels"],
    isHighRisk: false
  },
  {
    name: "Hydrochlorothiazide",
    aliases: ["HCTZ", "Microzide", "Aquazide"],
    composition: "Hydrochlorothiazide",
    drugClass: "Thiazide Diuretic",
    uses: ["High blood pressure", "Edema", "Heart failure"],
    typicalDosage: "Adults: 12.5–50 mg once daily.",
    sideEffects: ["Frequent urination", "Dizziness", "Electrolyte imbalance", "Photosensitivity"],
    warnings: ["Monitor electrolytes (potassium, sodium)", "Stay hydrated", "Sun protection needed"],
    isHighRisk: false
  },
  {
    name: "Clopidogrel",
    aliases: ["Plavix", "Clopilet", "Deplatt"],
    composition: "Clopidogrel Bisulfate",
    drugClass: "Antiplatelet Agent",
    uses: ["Heart attack prevention", "Stroke prevention", "Peripheral artery disease", "Post-stent placement"],
    typicalDosage: "Adults: 75 mg once daily.",
    sideEffects: ["Bleeding", "Bruising", "Diarrhea", "Rash", "Abdominal pain"],
    warnings: ["Increases bleeding risk", "Inform surgeon before procedures", "Do not stop without medical advice"],
    isHighRisk: false
  },
  {
    name: "Warfarin",
    aliases: ["Coumadin", "Warf", "Jantoven"],
    composition: "Warfarin Sodium",
    drugClass: "Anticoagulant (Vitamin K Antagonist)",
    uses: ["Blood clot prevention", "Deep vein thrombosis", "Pulmonary embolism", "Atrial fibrillation"],
    typicalDosage: "Adults: Highly individualized — typically 2–10 mg daily based on INR.",
    sideEffects: ["Bleeding", "Bruising", "Nausea", "Hair loss"],
    warnings: ["Requires regular INR monitoring", "Many drug and food interactions (Vitamin K foods)", "High bleeding risk", "Do not self-adjust dose"],
    isHighRisk: true
  },

  // ═══════════════════════════════════════
  // DIABETES
  // ═══════════════════════════════════════
  {
    name: "Metformin",
    aliases: ["Glucophage", "Glycomet", "Obimet", "Metformin HCl"],
    composition: "Metformin Hydrochloride",
    drugClass: "Biguanide (Antidiabetic)",
    uses: ["Type 2 diabetes", "Insulin resistance", "PCOS (off-label)"],
    typicalDosage: "Adults: 500 mg twice daily, gradually increased. Max 2000–2500 mg/day.",
    sideEffects: ["Nausea", "Diarrhea", "Abdominal pain", "Metallic taste", "Vitamin B12 deficiency (long-term)"],
    warnings: ["Take with food", "Avoid in severe kidney disease", "Risk of lactic acidosis (rare)", "Hold before contrast imaging"],
    isHighRisk: false
  },
  {
    name: "Glimepiride",
    aliases: ["Amaryl", "Glimisave", "Glimy"],
    composition: "Glimepiride",
    drugClass: "Sulfonylurea (Antidiabetic)",
    uses: ["Type 2 diabetes"],
    typicalDosage: "Adults: 1–4 mg once daily with breakfast.",
    sideEffects: ["Hypoglycemia", "Weight gain", "Dizziness", "Nausea"],
    warnings: ["Risk of low blood sugar", "Take with food", "Avoid alcohol", "Monitor blood glucose regularly"],
    isHighRisk: false
  },
  {
    name: "Sitagliptin",
    aliases: ["Januvia", "Istavel"],
    composition: "Sitagliptin Phosphate",
    drugClass: "DPP-4 Inhibitor (Antidiabetic)",
    uses: ["Type 2 diabetes"],
    typicalDosage: "Adults: 100 mg once daily.",
    sideEffects: ["Headache", "Nasopharyngitis", "Upper respiratory infection"],
    warnings: ["Pancreatitis risk (rare)", "Dose adjustment in kidney disease"],
    isHighRisk: false
  },
  {
    name: "Insulin Glargine",
    aliases: ["Lantus", "Basaglar", "Toujeo"],
    composition: "Insulin Glargine (recombinant)",
    drugClass: "Long-Acting Insulin",
    uses: ["Type 1 diabetes", "Type 2 diabetes"],
    typicalDosage: "Individualized — typically 10 units once daily, adjusted by physician.",
    sideEffects: ["Hypoglycemia", "Weight gain", "Injection site reactions", "Lipodystrophy"],
    warnings: ["Never share insulin pens", "Monitor blood glucose regularly", "Hypoglycemia risk", "Store properly (refrigerate)"],
    isHighRisk: true
  },

  // ═══════════════════════════════════════
  // MENTAL HEALTH
  // ═══════════════════════════════════════
  {
    name: "Escitalopram",
    aliases: ["Lexapro", "Cipralex", "Nexito", "S-Citadep"],
    composition: "Escitalopram Oxalate",
    drugClass: "SSRI (Selective Serotonin Reuptake Inhibitor)",
    uses: ["Depression", "Generalized anxiety disorder", "Panic disorder", "OCD"],
    typicalDosage: "Adults: 10–20 mg once daily.",
    sideEffects: ["Nausea", "Headache", "Insomnia", "Sexual dysfunction", "Drowsiness"],
    warnings: ["May worsen suicidal thoughts in young adults initially", "Do not stop abruptly (withdrawal)", "Serotonin syndrome risk with other serotonergic drugs"],
    isHighRisk: true
  },
  {
    name: "Sertraline",
    aliases: ["Zoloft", "Daxid", "Serlift"],
    composition: "Sertraline Hydrochloride",
    drugClass: "SSRI (Selective Serotonin Reuptake Inhibitor)",
    uses: ["Depression", "Anxiety", "OCD", "PTSD", "Panic disorder"],
    typicalDosage: "Adults: 50–200 mg once daily.",
    sideEffects: ["Nausea", "Diarrhea", "Insomnia", "Sexual dysfunction", "Tremor"],
    warnings: ["May worsen suicidal thoughts initially", "Do not stop abruptly", "Serotonin syndrome risk"],
    isHighRisk: true
  },
  {
    name: "Alprazolam",
    aliases: ["Xanax", "Alprax", "Restyl", "Trika"],
    composition: "Alprazolam",
    drugClass: "Benzodiazepine (Anxiolytic)",
    uses: ["Anxiety disorders", "Panic disorder", "Short-term anxiety relief"],
    typicalDosage: "Adults: 0.25–0.5 mg 2–3 times daily.",
    sideEffects: ["Drowsiness", "Dizziness", "Memory impairment", "Fatigue", "Dependence"],
    warnings: ["High risk of dependence and addiction", "Do not combine with alcohol or opioids", "Do not stop abruptly (seizure risk)", "Controlled substance", "Short-term use only recommended"],
    isHighRisk: true
  },
  {
    name: "Clonazepam",
    aliases: ["Klonopin", "Rivotril", "Clonotril"],
    composition: "Clonazepam",
    drugClass: "Benzodiazepine (Anticonvulsant / Anxiolytic)",
    uses: ["Seizure disorders", "Panic disorder", "Anxiety"],
    typicalDosage: "Adults: 0.5–2 mg 2–3 times daily.",
    sideEffects: ["Drowsiness", "Dizziness", "Coordination problems", "Memory issues", "Depression"],
    warnings: ["Risk of dependence", "Do not stop abruptly", "Controlled substance", "Avoid alcohol", "Respiratory depression risk with opioids"],
    isHighRisk: true
  },
  {
    name: "Amitriptyline",
    aliases: ["Elavil", "Tryptomer", "Sarotena"],
    composition: "Amitriptyline Hydrochloride",
    drugClass: "Tricyclic Antidepressant (TCA)",
    uses: ["Depression", "Neuropathic pain", "Migraine prevention", "Insomnia"],
    typicalDosage: "Adults: 25–150 mg at bedtime.",
    sideEffects: ["Drowsiness", "Dry mouth", "Constipation", "Weight gain", "Blurred vision"],
    warnings: ["Overdose can be fatal", "Do not stop abruptly", "May worsen suicidal thoughts initially", "Sedating — take at bedtime"],
    isHighRisk: true
  },
  {
    name: "Quetiapine",
    aliases: ["Seroquel", "Quel"],
    composition: "Quetiapine Fumarate",
    drugClass: "Atypical Antipsychotic",
    uses: ["Schizophrenia", "Bipolar disorder", "Major depressive disorder (adjunct)"],
    typicalDosage: "Adults: 25–800 mg daily (varies by condition).",
    sideEffects: ["Drowsiness", "Weight gain", "Dizziness", "Dry mouth", "Metabolic changes"],
    warnings: ["Monitor blood sugar and lipids", "Sedating — especially at lower doses", "Risk of tardive dyskinesia", "Do not stop abruptly"],
    isHighRisk: true
  },

  // ═══════════════════════════════════════
  // STEROIDS & ANTI-INFLAMMATORY
  // ═══════════════════════════════════════
  {
    name: "Prednisolone",
    aliases: ["Omnacortil", "Wysolone", "Prelone", "Predsolone"],
    composition: "Prednisolone",
    drugClass: "Corticosteroid",
    uses: ["Inflammation", "Allergic conditions", "Autoimmune diseases", "Asthma exacerbations", "Arthritis"],
    typicalDosage: "Adults: 5–60 mg daily (varies widely by condition).",
    sideEffects: ["Weight gain", "Mood changes", "Insomnia", "Increased appetite", "Elevated blood sugar"],
    warnings: ["Do not stop abruptly (adrenal suppression)", "Immunosuppression risk", "Long-term use causes osteoporosis, diabetes, cataracts", "Steroid — potential for serious side effects"],
    isHighRisk: true
  },
  {
    name: "Dexamethasone",
    aliases: ["Decadron", "Dexona", "Dexsol"],
    composition: "Dexamethasone",
    drugClass: "Corticosteroid",
    uses: ["Severe inflammation", "Allergic reactions", "Cerebral edema", "Chemotherapy nausea", "COVID-19 (severe)"],
    typicalDosage: "Adults: 0.5–10 mg daily (varies by condition).",
    sideEffects: ["Insomnia", "Mood changes", "Increased blood sugar", "Weight gain", "Stomach upset"],
    warnings: ["Do not stop abruptly", "Potent steroid — use shortest duration possible", "Immunosuppression", "Monitor blood sugar"],
    isHighRisk: true
  },
  {
    name: "Methylprednisolone",
    aliases: ["Medrol", "Solu-Medrol", "Depo-Medrol"],
    composition: "Methylprednisolone",
    drugClass: "Corticosteroid",
    uses: ["Severe inflammation", "Allergie reactions", "Multiple sclerosis flares", "Arthritis"],
    typicalDosage: "Dose pack: Tapered over 6 days (start 24 mg, decrease by 4 mg daily).",
    sideEffects: ["Insomnia", "Mood changes", "Stomach upset", "Increased appetite"],
    warnings: ["Do not stop abruptly", "Short courses preferred", "Immunosuppression risk"],
    isHighRisk: true
  },

  // ═══════════════════════════════════════
  // THYROID
  // ═══════════════════════════════════════
  {
    name: "Levothyroxine",
    aliases: ["Synthroid", "Thyronorm", "Eltroxin", "Levo-T"],
    composition: "Levothyroxine Sodium",
    drugClass: "Thyroid Hormone Replacement",
    uses: ["Hypothyroidism", "Thyroid hormone deficiency", "Goiter", "Post-thyroidectomy"],
    typicalDosage: "Adults: 25–200 mcg once daily on empty stomach.",
    sideEffects: ["Palpitations (if overdosed)", "Weight loss (if overdosed)", "Insomnia", "Tremor"],
    warnings: ["Take on empty stomach 30–60 min before food", "Many drug interactions", "Regular thyroid function monitoring required"],
    isHighRisk: false
  },

  // ═══════════════════════════════════════
  // VITAMINS & SUPPLEMENTS
  // ═══════════════════════════════════════
  {
    name: "Vitamin D3",
    aliases: ["Cholecalciferol", "D3", "Calcirol", "Arachitol"],
    composition: "Cholecalciferol (Vitamin D3)",
    drugClass: "Vitamin Supplement",
    uses: ["Vitamin D deficiency", "Bone health", "Calcium absorption", "Osteoporosis prevention"],
    typicalDosage: "Varies: 1000–2000 IU daily or 60,000 IU weekly (as directed).",
    sideEffects: ["Hypercalcemia (overdose)", "Nausea", "Constipation (rare)"],
    warnings: ["Do not exceed recommended dose", "Monitor calcium levels in high-dose therapy"],
    isHighRisk: false
  },
  {
    name: "Vitamin B Complex",
    aliases: ["B-Complex", "Becosules", "Neurobion", "Beplex"],
    composition: "Vitamins B1, B2, B3, B5, B6, B7, B9, B12",
    drugClass: "Vitamin Supplement",
    uses: ["Vitamin B deficiency", "Nerve health", "Energy metabolism", "Anemia prevention"],
    typicalDosage: "Adults: 1 tablet daily or as directed.",
    sideEffects: ["Bright yellow urine", "Nausea (rare)", "Flushing (niacin)"],
    warnings: ["Generally safe at recommended doses", "High-dose B6 may cause neuropathy"],
    isHighRisk: false
  },
  {
    name: "Ferrous Sulfate",
    aliases: ["Iron Supplement", "Feosol", "Fefol", "Autrin"],
    composition: "Ferrous Sulfate (Iron)",
    drugClass: "Iron Supplement",
    uses: ["Iron deficiency anemia", "Iron supplementation in pregnancy"],
    typicalDosage: "Adults: 325 mg (65 mg elemental iron) 1–3 times daily.",
    sideEffects: ["Constipation", "Dark stools", "Nausea", "Stomach upset"],
    warnings: ["Take on empty stomach for best absorption", "Vitamin C enhances absorption", "Keep away from children (iron poisoning risk)"],
    isHighRisk: false
  },
  {
    name: "Folic Acid",
    aliases: ["Folate", "Vitamin B9", "Folvite"],
    composition: "Folic Acid",
    drugClass: "Vitamin Supplement",
    uses: ["Folate deficiency", "Pregnancy supplementation", "Megaloblastic anemia", "Neural tube defect prevention"],
    typicalDosage: "Adults: 0.4–1 mg daily. Pregnancy: 0.4–0.8 mg daily.",
    sideEffects: ["Generally well-tolerated", "Nausea (rare)", "Bloating (rare)"],
    warnings: ["May mask Vitamin B12 deficiency", "Important before and during pregnancy"],
    isHighRisk: false
  },
  {
    name: "Calcium Carbonate",
    aliases: ["Tums", "Os-Cal", "Shelcal", "Calcimax"],
    composition: "Calcium Carbonate",
    drugClass: "Calcium Supplement / Antacid",
    uses: ["Calcium supplementation", "Osteoporosis prevention", "Antacid"],
    typicalDosage: "Adults: 500–1000 mg elemental calcium daily.",
    sideEffects: ["Constipation", "Gas", "Bloating"],
    warnings: ["Take with food for better absorption", "Do not exceed 2500 mg/day", "May interact with other medications"],
    isHighRisk: false
  },
  {
    name: "Omega-3 Fatty Acids",
    aliases: ["Fish Oil", "EPA/DHA", "Maxepa", "Mega-3"],
    composition: "Eicosapentaenoic Acid (EPA) + Docosahexaenoic Acid (DHA)",
    drugClass: "Nutritional Supplement",
    uses: ["Heart health", "Triglyceride reduction", "Joint health", "Brain health"],
    typicalDosage: "Adults: 1–4 g daily (EPA + DHA combined).",
    sideEffects: ["Fishy aftertaste", "Nausea", "Diarrhea", "Bloating"],
    warnings: ["May increase bleeding risk at high doses", "Inform doctor if on blood thinners"],
    isHighRisk: false
  },

  // ═══════════════════════════════════════
  // ANTI-FUNGAL
  // ═══════════════════════════════════════
  {
    name: "Fluconazole",
    aliases: ["Diflucan", "Forcan", "Zocon"],
    composition: "Fluconazole",
    drugClass: "Azole Antifungal",
    uses: ["Fungal infections", "Candidiasis", "Cryptococcal meningitis", "Vaginal yeast infections"],
    typicalDosage: "Adults: 150 mg single dose (vaginal candidiasis) or 100–400 mg daily for systemic infections.",
    sideEffects: ["Nausea", "Headache", "Abdominal pain", "Diarrhea", "Rash"],
    warnings: ["Liver toxicity risk", "Many drug interactions", "QT prolongation risk"],
    isHighRisk: false
  },
  {
    name: "Clotrimazole",
    aliases: ["Lotrimin", "Canesten", "Candid"],
    composition: "Clotrimazole",
    drugClass: "Azole Antifungal (Topical)",
    uses: ["Athlete's foot", "Jock itch", "Ringworm", "Oral thrush", "Vaginal yeast infections"],
    typicalDosage: "Topical: Apply 2–3 times daily. Troche: 1 troche 5 times daily.",
    sideEffects: ["Skin irritation", "Burning", "Itching (at application site)"],
    warnings: ["For external/topical use only (unless troche)", "Complete the full course"],
    isHighRisk: false
  },

  // ═══════════════════════════════════════
  // MIGRAINE & NEUROLOGY
  // ═══════════════════════════════════════
  {
    name: "Sumatriptan",
    aliases: ["Imitrex", "Suminat", "Treximet"],
    composition: "Sumatriptan Succinate",
    drugClass: "Triptan (Serotonin 5-HT1 Agonist)",
    uses: ["Migraine", "Cluster headaches"],
    typicalDosage: "Adults: 25–100 mg at onset. May repeat after 2 hours. Max 200 mg/day.",
    sideEffects: ["Tingling", "Flushing", "Chest tightness", "Dizziness", "Drowsiness"],
    warnings: ["Not for prevention — only acute attacks", "Avoid in cardiovascular disease", "Serotonin syndrome risk with SSRIs"],
    isHighRisk: false
  },
  {
    name: "Gabapentin",
    aliases: ["Neurontin", "Gabapin", "Gralise"],
    composition: "Gabapentin",
    drugClass: "Anticonvulsant / Neuropathic Pain Agent",
    uses: ["Neuropathic pain", "Epilepsy", "Restless leg syndrome", "Postherpetic neuralgia"],
    typicalDosage: "Adults: 300–600 mg 3 times daily. Titrated gradually.",
    sideEffects: ["Drowsiness", "Dizziness", "Fatigue", "Edema", "Weight gain"],
    warnings: ["Do not stop abruptly (seizure risk)", "May impair driving", "Dose adjustment in kidney disease"],
    isHighRisk: false
  },
  {
    name: "Pregabalin",
    aliases: ["Lyrica", "Pregalin", "Pregaba"],
    composition: "Pregabalin",
    drugClass: "Anticonvulsant / Neuropathic Pain Agent",
    uses: ["Neuropathic pain", "Fibromyalgia", "Epilepsy", "Generalized anxiety disorder"],
    typicalDosage: "Adults: 75 mg twice daily, may increase to 150–300 mg twice daily.",
    sideEffects: ["Dizziness", "Drowsiness", "Weight gain", "Blurred vision", "Edema"],
    warnings: ["Controlled substance in some jurisdictions", "Do not stop abruptly", "May impair driving"],
    isHighRisk: true
  },

  // ═══════════════════════════════════════
  // MUSCLE RELAXANTS
  // ═══════════════════════════════════════
  {
    name: "Cyclobenzaprine",
    aliases: ["Flexeril", "Amrix"],
    composition: "Cyclobenzaprine Hydrochloride",
    drugClass: "Muscle Relaxant",
    uses: ["Muscle spasms", "Musculoskeletal pain"],
    typicalDosage: "Adults: 5–10 mg 3 times daily. Short-term use (2–3 weeks).",
    sideEffects: ["Drowsiness", "Dry mouth", "Dizziness", "Fatigue"],
    warnings: ["Short-term use only", "May impair driving", "Avoid with MAOIs"],
    isHighRisk: false
  },
  {
    name: "Tizanidine",
    aliases: ["Zanaflex", "Sirdalud", "Tizan"],
    composition: "Tizanidine Hydrochloride",
    drugClass: "Muscle Relaxant (Alpha-2 Agonist)",
    uses: ["Muscle spasticity", "Multiple sclerosis", "Spinal cord injury"],
    typicalDosage: "Adults: 2–4 mg every 6–8 hours. Max 36 mg/day.",
    sideEffects: ["Drowsiness", "Dry mouth", "Dizziness", "Hypotension", "Weakness"],
    warnings: ["Avoid with CYP1A2 inhibitors (ciprofloxacin)", "Monitor liver function", "Sedating"],
    isHighRisk: false
  },

  // ═══════════════════════════════════════
  // ANTI-MALARIAL / ANTI-PARASITIC
  // ═══════════════════════════════════════
  {
    name: "Hydroxychloroquine",
    aliases: ["Plaquenil", "HCQS", "HCQ"],
    composition: "Hydroxychloroquine Sulfate",
    drugClass: "Antimalarial / Disease-Modifying Agent",
    uses: ["Rheumatoid arthritis", "Lupus (SLE)", "Malaria prevention and treatment"],
    typicalDosage: "RA/Lupus: 200–400 mg daily. Malaria: varies by protocol.",
    sideEffects: ["Nausea", "Diarrhea", "Headache", "Dizziness", "Retinal toxicity (long-term)"],
    warnings: ["Regular eye exams required (retinopathy risk)", "QT prolongation risk", "Not recommended for COVID-19 treatment"],
    isHighRisk: false
  },
  {
    name: "Albendazole",
    aliases: ["Zentel", "Albenza", "Bandy"],
    composition: "Albendazole",
    drugClass: "Anthelmintic (Deworming Agent)",
    uses: ["Worm infections", "Roundworm", "Hookworm", "Tapeworm", "Pinworm"],
    typicalDosage: "Adults: 400 mg single dose or 400 mg twice daily for 3 days (varies by infection).",
    sideEffects: ["Nausea", "Abdominal pain", "Headache", "Dizziness", "Elevated liver enzymes"],
    warnings: ["Not for use in pregnancy", "Monitor liver function in prolonged use", "Take with food for cystic infections"],
    isHighRisk: false
  },

  // ═══════════════════════════════════════
  // UROLOGICAL
  // ═══════════════════════════════════════
  {
    name: "Tamsulosin",
    aliases: ["Flomax", "Urimax", "Contiflo"],
    composition: "Tamsulosin Hydrochloride",
    drugClass: "Alpha-1 Blocker",
    uses: ["Benign prostatic hyperplasia (BPH)", "Urinary retention", "Kidney stones (off-label)"],
    typicalDosage: "Adults: 0.4 mg once daily after a meal.",
    sideEffects: ["Dizziness", "Abnormal ejaculation", "Runny nose", "Headache"],
    warnings: ["Orthostatic hypotension", "Intraoperative floppy iris syndrome — inform ophthalmologist"],
    isHighRisk: false
  },
  {
    name: "Sildenafil",
    aliases: ["Viagra", "Revatio", "Penegra"],
    composition: "Sildenafil Citrate",
    drugClass: "PDE5 Inhibitor",
    uses: ["Erectile dysfunction", "Pulmonary arterial hypertension"],
    typicalDosage: "ED: 50 mg approximately 1 hour before activity. Range: 25–100 mg.",
    sideEffects: ["Headache", "Flushing", "Nasal congestion", "Visual changes", "Dizziness"],
    warnings: ["Absolutely do NOT combine with nitrates (fatal hypotension)", "Cardiovascular risk — consult doctor", "Priapism — seek emergency care if erection > 4 hours"],
    isHighRisk: true
  },

  // ═══════════════════════════════════════
  // DERMATOLOGY
  // ═══════════════════════════════════════
  {
    name: "Isotretinoin",
    aliases: ["Accutane", "Roaccutane", "Tretiva", "Sotret"],
    composition: "Isotretinoin",
    drugClass: "Retinoid (Vitamin A Derivative)",
    uses: ["Severe cystic acne", "Acne unresponsive to other treatments"],
    typicalDosage: "Adults: 0.5–1 mg/kg/day for 15–20 weeks.",
    sideEffects: ["Dry skin", "Dry lips", "Joint pain", "Elevated triglycerides", "Mood changes"],
    warnings: ["ABSOLUTELY CONTRAINDICATED IN PREGNANCY (severe birth defects)", "iPLEDGE program required", "Monitor liver function and lipids", "Depression and suicidal thoughts reported"],
    isHighRisk: true
  },
  {
    name: "Mupirocin",
    aliases: ["Bactroban", "T-Bact", "Mupiderm"],
    composition: "Mupirocin",
    drugClass: "Topical Antibiotic",
    uses: ["Skin infections", "Impetigo", "MRSA decolonization"],
    typicalDosage: "Apply thin layer to affected area 3 times daily for 5–14 days.",
    sideEffects: ["Burning at site", "Itching", "Rash"],
    warnings: ["For external use only", "Do not use on large areas or open wounds without medical advice"],
    isHighRisk: false
  },

  // ═══════════════════════════════════════
  // ANTI-ANXIETY / SLEEP
  // ═══════════════════════════════════════
  {
    name: "Zolpidem",
    aliases: ["Ambien", "Stilnox", "Stilnoct", "Zolfresh"],
    composition: "Zolpidem Tartrate",
    drugClass: "Non-Benzodiazepine Hypnotic (Z-drug)",
    uses: ["Insomnia", "Short-term sleep aid"],
    typicalDosage: "Adults: 5–10 mg at bedtime. Short-term use recommended.",
    sideEffects: ["Drowsiness", "Dizziness", "Headache", "Sleepwalking", "Memory impairment"],
    warnings: ["Risk of dependence", "Complex sleep behaviors (sleepwalking, sleep-driving)", "Do not combine with alcohol", "Controlled substance"],
    isHighRisk: true
  },
  {
    name: "Melatonin",
    aliases: ["Meloset", "Circadin"],
    composition: "Melatonin",
    drugClass: "Hormone / Sleep Aid",
    uses: ["Insomnia", "Jet lag", "Sleep cycle regulation"],
    typicalDosage: "Adults: 0.5–5 mg 30–60 minutes before bedtime.",
    sideEffects: ["Drowsiness", "Headache", "Dizziness", "Nausea"],
    warnings: ["May interact with blood thinners and immunosuppressants", "Not FDA-regulated as a drug in some countries"],
    isHighRisk: false
  },

  // ═══════════════════════════════════════
  // ANTI-EMETIC / MOTION SICKNESS
  // ═══════════════════════════════════════
  {
    name: "Meclizine",
    aliases: ["Antivert", "Bonine", "Dramamine Less Drowsy"],
    composition: "Meclizine Hydrochloride",
    drugClass: "Antihistamine / Antiemetic",
    uses: ["Motion sickness", "Vertigo", "Nausea"],
    typicalDosage: "Adults: 25–50 mg 1 hour before travel. Vertigo: 25–100 mg daily in divided doses.",
    sideEffects: ["Drowsiness", "Dry mouth", "Blurred vision", "Fatigue"],
    warnings: ["May impair driving", "Avoid alcohol"],
    isHighRisk: false
  },
  {
    name: "Dimenhydrinate",
    aliases: ["Dramamine", "Gravol", "Avomine"],
    composition: "Dimenhydrinate",
    drugClass: "Antihistamine / Antiemetic",
    uses: ["Motion sickness", "Nausea", "Vomiting", "Vertigo"],
    typicalDosage: "Adults: 50–100 mg every 4–6 hours. Max 400 mg/day.",
    sideEffects: ["Drowsiness", "Dry mouth", "Blurred vision", "Constipation"],
    warnings: ["Causes drowsiness", "Avoid alcohol", "May impair driving"],
    isHighRisk: false
  },

  // ═══════════════════════════════════════
  // EYE CARE
  // ═══════════════════════════════════════
  {
    name: "Timolol",
    aliases: ["Timoptic", "Iotim"],
    composition: "Timolol Maleate",
    drugClass: "Beta-Blocker (Ophthalmic)",
    uses: ["Glaucoma", "Ocular hypertension"],
    typicalDosage: "1 drop in affected eye(s) twice daily.",
    sideEffects: ["Eye stinging", "Blurred vision", "Bradycardia", "Fatigue"],
    warnings: ["Systemic absorption can occur", "Caution in asthma/COPD", "Monitor heart rate"],
    isHighRisk: false
  },

  // ═══════════════════════════════════════
  // COUGH/COLD
  // ═══════════════════════════════════════
  {
    name: "Dextromethorphan",
    aliases: ["Robitussin DM", "Benylin DM", "DXM"],
    composition: "Dextromethorphan Hydrobromide",
    drugClass: "Antitussive (Cough Suppressant)",
    uses: ["Dry cough", "Cough suppression"],
    typicalDosage: "Adults: 10–30 mg every 4–8 hours. Max 120 mg/day.",
    sideEffects: ["Drowsiness", "Dizziness", "Nausea", "Stomach upset"],
    warnings: ["Serotonin syndrome risk with SSRIs/MAOIs", "Abuse potential at high doses", "Not for productive/wet cough"],
    isHighRisk: false
  },
  {
    name: "Guaifenesin",
    aliases: ["Mucinex", "Robitussin", "Alex"],
    composition: "Guaifenesin",
    drugClass: "Expectorant",
    uses: ["Chest congestion", "Productive cough", "Mucus thinning"],
    typicalDosage: "Adults: 200–400 mg every 4 hours. Max 2400 mg/day.",
    sideEffects: ["Nausea", "Vomiting", "Dizziness", "Headache"],
    warnings: ["Drink plenty of fluids", "Not for persistent cough (> 7 days)"],
    isHighRisk: false
  },
  {
    name: "Pseudoephedrine",
    aliases: ["Sudafed", "Sinutab"],
    composition: "Pseudoephedrine Hydrochloride",
    drugClass: "Decongestant",
    uses: ["Nasal congestion", "Sinus congestion", "Common cold"],
    typicalDosage: "Adults: 60 mg every 4–6 hours. Max 240 mg/day.",
    sideEffects: ["Insomnia", "Nervousness", "Increased blood pressure", "Palpitations"],
    warnings: ["Avoid in uncontrolled high blood pressure", "Behind-the-counter in many countries", "May interact with MAOIs"],
    isHighRisk: false
  },

  // ═══════════════════════════════════════
  // ADDITIONAL COMMON MEDICINES
  // ═══════════════════════════════════════
  {
    name: "Ranitidine",
    aliases: ["Zantac", "Aciloc", "Rantac"],
    composition: "Ranitidine Hydrochloride",
    drugClass: "H2 Receptor Antagonist",
    uses: ["Acid reflux", "Peptic ulcers", "Heartburn"],
    typicalDosage: "Adults: 150 mg twice daily or 300 mg at bedtime.",
    sideEffects: ["Headache", "Constipation", "Diarrhea"],
    warnings: ["NDMA contamination recall in many markets", "Consult pharmacist for current availability"],
    isHighRisk: false
  },
  {
    name: "Acetylcysteine",
    aliases: ["NAC", "Mucomyst", "ACC"],
    composition: "N-Acetylcysteine",
    drugClass: "Mucolytic / Antioxidant",
    uses: ["Mucus thinning", "Paracetamol overdose treatment", "Chronic bronchitis"],
    typicalDosage: "Mucolytic: 600 mg daily. Paracetamol overdose: per hospital protocol.",
    sideEffects: ["Nausea", "Vomiting", "Diarrhea", "Rash"],
    warnings: ["Hospital setting for paracetamol overdose", "May cause bronchospasm in asthmatics"],
    isHighRisk: false
  },
  {
    name: "Phenylephrine",
    aliases: ["Sinarest", "Neo-Synephrine"],
    composition: "Phenylephrine Hydrochloride",
    drugClass: "Decongestant",
    uses: ["Nasal congestion", "Sinus congestion"],
    typicalDosage: "Adults: 10 mg every 4 hours. Max 60 mg/day.",
    sideEffects: ["Headache", "Nervousness", "Insomnia", "Nausea"],
    warnings: ["Questionable oral efficacy (FDA advisory)", "Avoid in high blood pressure"],
    isHighRisk: false
  },
  {
    name: "Chlorpheniramine",
    aliases: ["Chlor-Trimeton", "Piriton", "CPM"],
    composition: "Chlorpheniramine Maleate",
    drugClass: "First-Generation Antihistamine",
    uses: ["Allergies", "Hay fever", "Common cold symptoms", "Itching"],
    typicalDosage: "Adults: 4 mg every 4–6 hours. Max 24 mg/day.",
    sideEffects: ["Drowsiness", "Dry mouth", "Blurred vision", "Constipation"],
    warnings: ["Causes significant drowsiness", "Avoid alcohol", "May impair driving"],
    isHighRisk: false
  },
  {
    name: "Spironolactone",
    aliases: ["Aldactone", "Spirotone"],
    composition: "Spironolactone",
    drugClass: "Potassium-Sparing Diuretic / Aldosterone Antagonist",
    uses: ["Heart failure", "Edema", "High blood pressure", "Hormonal acne", "PCOS"],
    typicalDosage: "Adults: 25–100 mg daily.",
    sideEffects: ["Hyperkalemia", "Gynecomastia", "Dizziness", "Menstrual irregularities"],
    warnings: ["Monitor potassium levels", "Not for use in pregnancy", "Avoid potassium supplements"],
    isHighRisk: false
  },
  {
    name: "Rosuvastatin",
    aliases: ["Crestor", "Rosuvas", "Rosulip"],
    composition: "Rosuvastatin Calcium",
    drugClass: "Statin (HMG-CoA Reductase Inhibitor)",
    uses: ["High cholesterol", "Cardiovascular risk reduction"],
    typicalDosage: "Adults: 5–40 mg once daily.",
    sideEffects: ["Muscle pain", "Headache", "Nausea", "Abdominal pain"],
    warnings: ["Report unexplained muscle pain", "Monitor liver function", "Not for use in pregnancy"],
    isHighRisk: false
  },
  {
    name: "Lisinopril",
    aliases: ["Zestril", "Prinivil", "Listril"],
    composition: "Lisinopril",
    drugClass: "ACE Inhibitor",
    uses: ["High blood pressure", "Heart failure", "Post-heart attack"],
    typicalDosage: "Adults: 10–40 mg once daily.",
    sideEffects: ["Dry cough", "Dizziness", "Headache", "Hyperkalemia"],
    warnings: ["Not for use in pregnancy", "Angioedema risk", "Monitor kidney function"],
    isHighRisk: false
  },
  {
    name: "Ramipril",
    aliases: ["Altace", "Cardace", "Rampril"],
    composition: "Ramipril",
    drugClass: "ACE Inhibitor",
    uses: ["High blood pressure", "Heart failure", "Post-heart attack", "Diabetic nephropathy"],
    typicalDosage: "Adults: 2.5–10 mg once daily.",
    sideEffects: ["Dry cough", "Dizziness", "Fatigue", "Headache"],
    warnings: ["Not for use in pregnancy", "Angioedema risk", "Monitor kidney function and potassium"],
    isHighRisk: false
  },
  {
    name: "Pioglitazone",
    aliases: ["Actos", "Pioz"],
    composition: "Pioglitazone Hydrochloride",
    drugClass: "Thiazolidinedione (Antidiabetic)",
    uses: ["Type 2 diabetes"],
    typicalDosage: "Adults: 15–45 mg once daily.",
    sideEffects: ["Weight gain", "Edema", "Bone fractures", "Headache"],
    warnings: ["Heart failure risk", "Bladder cancer risk (debated)", "Monitor liver function"],
    isHighRisk: false
  },
  {
    name: "Empagliflozin",
    aliases: ["Jardiance"],
    composition: "Empagliflozin",
    drugClass: "SGLT2 Inhibitor (Antidiabetic)",
    uses: ["Type 2 diabetes", "Heart failure", "Cardiovascular risk reduction"],
    typicalDosage: "Adults: 10–25 mg once daily.",
    sideEffects: ["Urinary tract infections", "Genital yeast infections", "Increased urination", "Dehydration"],
    warnings: ["Diabetic ketoacidosis risk", "Genital infection risk", "Adequate hydration needed"],
    isHighRisk: false
  },
  {
    name: "Duloxetine",
    aliases: ["Cymbalta", "Duzela", "Dulane"],
    composition: "Duloxetine Hydrochloride",
    drugClass: "SNRI (Serotonin-Norepinephrine Reuptake Inhibitor)",
    uses: ["Depression", "Anxiety", "Neuropathic pain", "Fibromyalgia", "Chronic musculoskeletal pain"],
    typicalDosage: "Adults: 30–60 mg once daily.",
    sideEffects: ["Nausea", "Dry mouth", "Drowsiness", "Dizziness", "Constipation"],
    warnings: ["May worsen suicidal thoughts initially", "Do not stop abruptly", "Liver toxicity risk", "Serotonin syndrome risk"],
    isHighRisk: true
  },
  {
    name: "Venlafaxine",
    aliases: ["Effexor", "Venlor"],
    composition: "Venlafaxine Hydrochloride",
    drugClass: "SNRI (Serotonin-Norepinephrine Reuptake Inhibitor)",
    uses: ["Depression", "Anxiety", "Panic disorder", "Social anxiety"],
    typicalDosage: "Adults: 75–225 mg daily (extended-release).",
    sideEffects: ["Nausea", "Headache", "Dizziness", "Insomnia", "Increased blood pressure"],
    warnings: ["Do not stop abruptly (severe withdrawal)", "Monitor blood pressure", "Serotonin syndrome risk"],
    isHighRisk: true
  },
  {
    name: "Mirtazapine",
    aliases: ["Remeron", "Mirtaz"],
    composition: "Mirtazapine",
    drugClass: "Tetracyclic Antidepressant (NaSSA)",
    uses: ["Depression", "Insomnia (off-label)", "Appetite stimulation"],
    typicalDosage: "Adults: 15–45 mg at bedtime.",
    sideEffects: ["Drowsiness", "Weight gain", "Increased appetite", "Dry mouth", "Dizziness"],
    warnings: ["Highly sedating", "Weight gain common", "May worsen suicidal thoughts initially"],
    isHighRisk: true
  }
];

// Export for use in other modules
export { MEDICINE_DB };
