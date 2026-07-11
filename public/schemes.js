const SCHEMES = [
  {
    "id": "pm-kisan",
    "name": "PM-Kisan Samman Nidhi (PM-KISAN)",
    "category": "Agriculture",
    "description": "Income support of ₹6,000 per year to farmer families, paid in three equal installments of ₹2,000 each.",
    "benefit": "₹6,000 per year cash transfer directly to bank account",
    "applicationProcess": "Visit PM-Kisan portal (pmkisan.gov.in) or local agriculture office. Provide Aadhaar, land records, and bank account details.",
    "documents": [
      "Aadhaar Card",
      "Land documents",
      "Bank account details",
      "Proof of identity"
    ],
    "officialLink": "https://pmkisan.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pmfby",
    "name": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    "category": "Agriculture",
    "description": "Crop insurance scheme providing financial support to farmers suffering crop loss/damage due to natural calamities, pests, or diseases.",
    "benefit": "Insurance coverage for crops with low premium (max 2% for kharif, 1.5% for rabi crops)",
    "applicationProcess": "Apply through bank branches, CSC centers, or insurance company agents before the sowing season. Provide land records and crop details.",
    "documents": [
      "Aadhaar Card",
      "Land records",
      "Bank account",
      "Crop details",
      "Previous year yield data"
    ],
    "officialLink": "https://pmfby.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-kisan-maan-dhan",
    "name": "PM Kisan Maan Dhan Yojana",
    "category": "Agriculture",
    "description": "Pension scheme for small and marginal farmers providing ₹3,000 per month after age 60.",
    "benefit": "₹3,000 monthly pension after age 60",
    "applicationProcess": "Apply at Common Service Centres (CSCs) or PM-Kisan portal. Make monthly contributions between ₹55-₹200 based on entry age.",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Age proof",
      "Land records"
    ],
    "officialLink": "https://pmkisan.gov.in/MaanDhan.aspx",
    "eligibility": {
      "minAge": 18,
      "maxAge": 40,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "soil-health-card",
    "name": "Soil Health Card Scheme",
    "category": "Agriculture",
    "description": "Provides farmers with a Soil Health Card showing nutrient status of their soil and recommending appropriate fertilizer usage.",
    "benefit": "Free soil testing and customized fertilizer recommendations",
    "applicationProcess": "Visit local agriculture department or soil testing lab. Soil samples are collected and tested, report provided within 2 weeks.",
    "documents": [
      "Aadhaar Card",
      "Land documents"
    ],
    "officialLink": "https://soilhealth.dac.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "kisan-credit-card",
    "name": "Kisan Credit Card (KCC) Scheme",
    "category": "Agriculture",
    "description": "Provides farmers with short-term credit at affordable interest rates for cultivation, post-harvest expenses, and other agricultural needs.",
    "benefit": "Credit up to ₹3 lakh at 7% interest (4% on prompt repayment)",
    "applicationProcess": "Apply at any bank branch (public/private/RRB) with KCC application form. For animal husbandry/fisheries farmers as well.",
    "documents": [
      "Aadhaar Card",
      "Land records",
      "Bank account",
      "Passport size photo",
      "Proof of residence"
    ],
    "officialLink": "https://www.nabard.org/content1.aspx?id=594",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-krishi-sinchayee",
    "name": "PM Krishi Sinchayee Yojana (PMKSY)",
    "category": "Agriculture",
    "description": "Aims to enhance water use efficiency in agriculture through micro-irrigation (drip/sprinkler) and better water management.",
    "benefit": "Subsidy up to 55% for micro-irrigation systems for small/marginal farmers",
    "applicationProcess": "Apply through state agriculture department or PMKSY portal. Submit land and crop details for irrigation assessment.",
    "documents": [
      "Aadhaar Card",
      "Land records",
      "Bank account",
      "Crop cultivation details"
    ],
    "officialLink": "https://pmksy.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "enam",
    "name": "National Agriculture Market (e-NAM)",
    "category": "Agriculture",
    "description": "Pan-India electronic trading portal connecting existing APMC mandis to create a unified national market for agricultural commodities.",
    "benefit": "Better price discovery through online trading platform for farmers' produce",
    "applicationProcess": "Register at nearest e-NAM-enabled APMC mandi with required documents. Farmers can trade their produce online across the network.",
    "documents": [
      "Aadhaar Card",
      "Land records",
      "Bank account"
    ],
    "officialLink": "https://enam.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-ayushman",
    "name": "Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (PM-JAY)",
    "category": "Health",
    "description": "World's largest health insurance scheme providing ₹5 lakh per family per year for secondary and tertiary care hospitalization.",
    "benefit": "₹5 lakh health insurance cover per family per year, cashless treatment",
    "applicationProcess": "Check eligibility on PM-JAY portal or visit nearest empanelled hospital. Eligible families receive an e-card. No separate application needed for those in SECC database.",
    "documents": [
      "Aadhaar Card",
      "SECC ration card",
      "BPL certificate",
      "Family documents"
    ],
    "officialLink": "https://pmjay.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer",
        "laborer",
        "self-employed",
        "unemployed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-janaushadhi",
    "name": "PM Bharatiya Janaushadhi Pariyojana (PMBJP)",
    "category": "Health",
    "description": "Provides quality generic medicines at affordable prices through dedicated Janaushadhi Kendras across India.",
    "benefit": "Generic medicines at 50-90% lower prices than branded alternatives",
    "applicationProcess": "Visit any PM Janaushadhi Kendra across India with a doctor's prescription. No registration or documentation required.",
    "documents": [
      "Doctor's prescription"
    ],
    "officialLink": "https://janaushadhi.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "janani-suraksha",
    "name": "Janani Suraksha Yojana (JSY)",
    "category": "Health",
    "description": "Safe motherhood intervention providing cash assistance to pregnant women for institutional delivery to reduce maternal and infant mortality.",
    "benefit": "Cash assistance of ₹1,400 (rural) / ₹1,000 (urban) for institutional delivery",
    "applicationProcess": "Register at nearest government health center or ASHA worker within first trimester of pregnancy. Cash assistance provided after delivery.",
    "documents": [
      "Aadhaar Card",
      "Proof of pregnancy",
      "BPL certificate (if applicable)",
      "Bank account"
    ],
    "officialLink": "https://nhm.gov.in/index1.php?lang=1&level=3&sublinkid=841&lid=309",
    "eligibility": {
      "minAge": 18,
      "maxAge": 49,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isPregnant": true
    }
  },
  {
    "id": "pm-matru-vandana",
    "name": "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    "category": "Health",
    "description": "Cash incentive of ₹5,000 to pregnant and lactating women for their first living child, to compensate for wage loss and improve nutrition.",
    "benefit": "₹5,000 cash incentive for first living child, in installments",
    "applicationProcess": "Apply through Anganwadi center or health facility. Register within first 150 days of pregnancy. Receive installments after fulfilling conditions.",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Proof of pregnancy",
      "Mother and Child Protection (MCP) card"
    ],
    "officialLink": "https://wcd.nic.in/schemes/pradhan-mantri-matru-vandana-yojana",
    "eligibility": {
      "minAge": 18,
      "maxAge": 49,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isPregnant": true,
      "firstChild": true
    }
  },
  {
    "id": "pm-awas-urban",
    "name": "Pradhan Mantri Awas Yojana - Urban (PMAY-U)",
    "category": "Housing",
    "description": "Housing for All mission providing affordable housing to urban poor with interest subsidy on home loans.",
    "benefit": "Interest subsidy of 3-6.5% on home loans of up to ₹12 lakh for EWS/LIG categories",
    "applicationProcess": "Apply through PMAY-U portal or nearest bank branch. Check eligibility under EWS/LIG/MIG categories. Submit income and residence proof.",
    "documents": [
      "Aadhaar Card",
      "Income certificate",
      "Residence proof",
      "Bank account"
    ],
    "officialLink": "https://pmay-urban.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 1800000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-awas-rural",
    "name": "Pradhan Mantri Awas Yojana - Gramin (PMAY-G)",
    "category": "Housing",
    "description": "Provides financial assistance to rural households for construction of pucca houses with basic amenities.",
    "benefit": "₹1.20 lakh assistance for house construction in plain areas, ₹1.30 lakh in hilly areas",
    "applicationProcess": "Apply through Gram Panchayat or PMAY-G portal. Selection through SECC 2011 data. Beneficiaries receive assistance in installments.",
    "documents": [
      "Aadhaar Card",
      "BPL certificate",
      "Land documents",
      "Bank account",
      "SECC data reference"
    ],
    "officialLink": "https://pmayg.nic.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": true,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-ujjwala",
    "name": "Pradhan Mantri Ujjwala Yojana (PMUY)",
    "category": "Housing",
    "description": "Provides free LPG connections to women from below-poverty-line (BPL) households to replace traditional cooking fuels.",
    "benefit": "Free LPG connection with first refill and stove provided",
    "applicationProcess": "Apply at nearest gas agency or through CSC with BPL certificate and identity proof. Connection is issued in the name of the woman.",
    "documents": [
      "Aadhaar Card",
      "BPL certificate",
      "Proof of residence",
      "Bank account"
    ],
    "officialLink": "https://pmuy.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "jal-jeevan",
    "name": "Jal Jeevan Mission (JJM)",
    "category": "Housing",
    "description": "Aims to provide tap water connection to every rural household by 2024, ensuring functional household tap connections.",
    "benefit": "Tap water connection to every rural household",
    "applicationProcess": "Apply through Gram Panchayat or JJM portal. The scheme is demand-driven; communities can apply for water supply schemes.",
    "documents": [
      "Aadhaar Card",
      "Proof of residence",
      "Household details"
    ],
    "officialLink": "https://jaljeevanmission.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": true,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-svanidhi",
    "name": "PM Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi)",
    "category": "Business",
    "description": "Provides working capital loans to street vendors to restart their businesses post-COVID and support their livelihoods.",
    "benefit": "Working capital loan of ₹10,000, with enhanced limits of ₹20,000 and ₹50,000 in subsequent rounds",
    "applicationProcess": "Apply through nearest bank branch, CSC, or PM SVANidhi portal. Vendors with a certificate of vending or ID from municipal corporation can apply.",
    "documents": [
      "Aadhaar Card",
      "Vending certificate/identity card",
      "Bank account",
      "Passport size photo"
    ],
    "officialLink": "https://pmsvanidhi.mohua.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "self-employed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isStreetVendor": true
    }
  },
  {
    "id": "pm-mudra",
    "name": "Pradhan Mantri Mudra Yojana (PMMY)",
    "category": "Business",
    "description": "Provides loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises for income generation.",
    "benefit": "Shishu (up to ₹50,000), Kishor (₹50,001-₹5 lakh), Tarun (₹5-10 lakh) loans without collateral",
    "applicationProcess": "Apply at any bank branch (commercial, RRB, cooperative) with a simple loan application form. Loans are collateral-free.",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Business proof",
      "Income proof",
      "Passport size photo"
    ],
    "officialLink": "https://www.mudra.org.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "self-employed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "stand-up-india",
    "name": "Stand-Up India",
    "category": "Business",
    "description": "Promotes entrepreneurship among SC/ST and women by providing bank loans of ₹10 lakh to ₹1 crore for greenfield enterprises.",
    "benefit": "Bank loans between ₹10 lakh to ₹1 crore for SC/ST and women entrepreneurs",
    "applicationProcess": "Apply at any Scheduled Commercial Bank branch or through Stand-Up India portal. Submit business plan and required documents.",
    "documents": [
      "Aadhaar Card",
      "Caste certificate (SC/ST)",
      "Business plan",
      "Bank account",
      "Income proof"
    ],
    "officialLink": "https://www.standupmitra.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "self-employed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "mgnrega",
    "name": "Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)",
    "category": "Employment",
    "description": "Provides 100 days of guaranteed wage employment per year to rural households whose adult members volunteer for unskilled manual work.",
    "benefit": "100 days of employment per household at notified wage rate (₹200-300 per day depending on state)",
    "applicationProcess": "Apply to Gram Panchayat for Job Card. Once received, submit work application. Work must be provided within 15 days or unemployment allowance is paid.",
    "documents": [
      "Aadhaar Card",
      "Proof of residence",
      "Bank account",
      "Passport size photo"
    ],
    "officialLink": "https://nrega.nic.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer",
        "laborer",
        "unemployed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": true,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pmkvy",
    "name": "Pradhan Mantri Kaushal Vikas Yojana (PMKVY)",
    "category": "Employment",
    "description": "Skill certification and training scheme to enable youth to take up industry-relevant skill training and secure better livelihoods.",
    "benefit": "Free skill training with certification and monetary reward of up to ₹8,000",
    "applicationProcess": "Register on PMKVY portal or visit nearest training center. Select a skill course, complete training, and receive certification.",
    "documents": [
      "Aadhaar Card",
      "Educational certificates",
      "Bank account",
      "Proof of age"
    ],
    "officialLink": "https://www.pmkvyofficial.org",
    "eligibility": {
      "minAge": 15,
      "maxAge": 59,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "nrl",
    "name": "Deendayal Antyodaya Yojana - National Rural Livelihoods Mission (DAY-NRLM)",
    "category": "Employment",
    "description": "Promotes self-employment and rural livelihoods through Self Help Groups (SHGs), skill training, and market linkages.",
    "benefit": "Access to credit, skill training, and livelihood support through SHG network",
    "applicationProcess": "Contact nearest block office or NRLM district unit. Join or form a Self Help Group (SHG) of 10-15 women members.",
    "documents": [
      "Aadhaar Card",
      "Proof of residence",
      "Bank account",
      "BPL certificate (if available)"
    ],
    "officialLink": "https://www.aajeevika.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": true,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "nsp-central",
    "name": "National Scholarship Portal - Central Sector Scheme",
    "category": "Education",
    "description": "Merit-cum-means scholarship for students from economically weaker families pursuing higher education (college/university level).",
    "benefit": "Up to ₹20,000 per year (tuition fees + maintenance allowance)",
    "applicationProcess": "Apply through National Scholarship Portal (scholarships.gov.in) after admission. Merit-based selection within income limits.",
    "documents": [
      "Aadhaar Card",
      "Income certificate",
      "Previous year marksheet",
      "Bank account",
      "Fee receipt"
    ],
    "officialLink": "https://scholarships.gov.in",
    "eligibility": {
      "minAge": 16,
      "maxAge": 30,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 800000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "nmmss",
    "name": "National Means-cum-Merit Scholarship Scheme (NMMSS)",
    "category": "Education",
    "description": "Scholarship for meritorious students from economically weaker families at class VIII level to prevent dropout at secondary stage.",
    "benefit": "₹12,000 per year from class IX to XII",
    "applicationProcess": "Apply through National Scholarship Portal. Students must pass the NMMS examination conducted by states/UTs. Based on class VIII marks.",
    "documents": [
      "Aadhaar Card",
      "Income certificate",
      "Previous class marksheet",
      "Bank account",
      "School bonafide certificate"
    ],
    "officialLink": "https://scholarships.gov.in",
    "eligibility": {
      "minAge": 13,
      "maxAge": 16,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 350000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "begum-hazrat",
    "name": "Begum Hazrat Mahal National Scholarship",
    "category": "Education",
    "description": "Merit-cum-means scholarship for meritorious girls belonging to Muslim, Christian, Sikh, Buddhist, Jain, Parsi communities studying in classes 9-12.",
    "benefit": "₹12,000 per year for day scholars, ₹24,000 per year for hostellers",
    "applicationProcess": "Apply through Maulana Azad Education Foundation portal. Submit community certificate and income proof.",
    "documents": [
      "Aadhaar Card",
      "Community certificate",
      "Income certificate",
      "Previous marksheet",
      "Bank account"
    ],
    "officialLink": "https://maef.nic.in",
    "eligibility": {
      "minAge": 14,
      "maxAge": 18,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 200000,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isMinority": true
    }
  },
  {
    "id": "pragati-scholarship",
    "name": "AICTE Pragati Scholarship for Girls",
    "category": "Education",
    "description": "Scholarship for girl students pursuing technical education (engineering, management, pharmacy, etc.) at AICTE-approved institutions.",
    "benefit": "₹50,000 per year tuition fee + ₹2,000 per month for 10 months as incidentals",
    "applicationProcess": "Apply through AICTE portal. One girl per family. Admission to AICTE-approved institution required.",
    "documents": [
      "Aadhaar Card",
      "Income certificate",
      "Admission letter",
      "Previous marksheet",
      "Bank account"
    ],
    "officialLink": "https://www.aicte-india.org/bureaus/swanath",
    "eligibility": {
      "minAge": 17,
      "maxAge": 25,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 800000,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "saksham-scholarship",
    "name": "AICTE Saksham Scholarship for Differently Abled",
    "category": "Education",
    "description": "Scholarship for differently-abled students pursuing technical education at AICTE-approved institutions.",
    "benefit": "₹50,000 per year tuition fee + ₹2,000 per month incidentals",
    "applicationProcess": "Apply through AICTE portal. Disability certificate and admission to AICTE-approved institution required.",
    "documents": [
      "Aadhaar Card",
      "Disability certificate (40%+ disability)",
      "Income certificate",
      "Admission letter",
      "Bank account"
    ],
    "officialLink": "https://www.aicte-india.org/bureaus/swanath",
    "eligibility": {
      "minAge": 17,
      "maxAge": 25,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 800000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": true,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "national-overseas",
    "name": "National Overseas Scholarship",
    "category": "Education",
    "description": "Scholarship for SC/ST and other marginalized students to pursue higher education (Master's/PhD) abroad.",
    "benefit": "Full tuition fees, living allowance, airfare, and contingency expenses for studying abroad",
    "applicationProcess": "Apply through National Overseas Scholarship portal. Requires admission letter from foreign university and caste certificate.",
    "documents": [
      "Aadhaar Card",
      "Caste certificate",
      "Income certificate",
      "Admission letter from foreign university",
      "Educational certificates"
    ],
    "officialLink": "https://www.overseasscholarship.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": 35,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 800000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "ig-noap",
    "name": "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
    "category": "Pension",
    "description": "Monthly pension for senior citizens (aged 60+) belonging to BPL households.",
    "benefit": "₹200 per month for 60-79 years, ₹500 per month for 80+ years",
    "applicationProcess": "Apply through nearest block office or Social Welfare Department. BPL certificate and age proof required.",
    "documents": [
      "Aadhaar Card",
      "Age proof",
      "BPL certificate",
      "Bank account",
      "Proof of residence"
    ],
    "officialLink": "https://nsap.nic.in",
    "eligibility": {
      "minAge": 60,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": true,
      "isWidow": false
    }
  },
  {
    "id": "ignwps",
    "name": "Indira Gandhi National Widow Pension Scheme (IGNWPS)",
    "category": "Pension",
    "description": "Monthly pension for widows aged 40-59 belonging to BPL households.",
    "benefit": "₹200 per month",
    "applicationProcess": "Apply through block office or Social Welfare Department. Widowhood proof and BPL certificate required.",
    "documents": [
      "Aadhaar Card",
      "Age proof",
      "BPL certificate",
      "Husband's death certificate",
      "Bank account"
    ],
    "officialLink": "https://nsap.nic.in",
    "eligibility": {
      "minAge": 40,
      "maxAge": 59,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": true
    }
  },
  {
    "id": "igndps",
    "name": "Indira Gandhi National Disability Pension Scheme (IGNDPS)",
    "category": "Pension",
    "description": "Monthly pension for persons with severe disabilities (40%+ disability) aged 18-79 belonging to BPL households.",
    "benefit": "₹200 per month",
    "applicationProcess": "Apply through block office or Social Welfare Department. Disability certificate and BPL certificate required.",
    "documents": [
      "Aadhaar Card",
      "Disability certificate (40%+)",
      "BPL certificate",
      "Bank account",
      "Proof of residence"
    ],
    "officialLink": "https://nsap.nic.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": 79,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": true,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-sym",
    "name": "Pradhan Mantri Shram Yogi Maan-dhan (PM-SYM)",
    "category": "Pension",
    "description": "Pension scheme for unorganized workers (street vendors, rickshaw pullers, construction workers, etc.) providing ₹3,000 monthly pension after 60.",
    "benefit": "₹3,000 monthly pension after age 60 with minimal monthly contribution",
    "applicationProcess": "Apply at Common Service Centres (CSCs). Monthly contribution of ₹55-₹200 based on entry age. Co-contribution from government.",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Age proof",
      "Mobile number"
    ],
    "officialLink": "https://maandhan.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": 40,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 1500000,
      "occupations": [
        "laborer",
        "self-employed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "atal-pension",
    "name": "Atal Pension Yojana (APY)",
    "category": "Pension",
    "description": "Universal pension scheme focused on unorganized sector workers, providing a guaranteed minimum pension of ₹1,000-₹5,000 per month after age 60.",
    "benefit": "Guaranteed monthly pension of ₹1,000-₹5,000 from age 60, based on contribution",
    "applicationProcess": "Apply at any bank branch or through bank's online portal. Open to all bank account holders aged 18-40. Auto-debit of monthly contribution from account.",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Mobile number"
    ],
    "officialLink": "https://www.npscra.nsdl.co.in/atal-pension-yojana.php",
    "eligibility": {
      "minAge": 18,
      "maxAge": 40,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pmjjby",
    "name": "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)",
    "category": "Insurance",
    "description": "Life insurance scheme providing risk coverage of ₹2 lakh for death due to any reason, renewable annually.",
    "benefit": "₹2 lakh life insurance cover at ₹436 annual premium",
    "applicationProcess": "Apply through your bank (available to savings account holders aged 18-50). Premium auto-debited annually.",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Mobile number"
    ],
    "officialLink": "https://financialservices.gov.in/betibachao-betipadhao",
    "eligibility": {
      "minAge": 18,
      "maxAge": 50,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pmsby",
    "name": "Pradhan Mantri Suraksha Bima Yojana (PMSBY)",
    "category": "Insurance",
    "description": "Accident insurance scheme providing risk coverage of ₹2 lakh for accidental death or permanent disability, renewable annually.",
    "benefit": "₹2 lakh cover for accidental death/permanent disability at ₹20 annual premium",
    "applicationProcess": "Apply through your bank (available to savings account holders aged 18-70). Premium auto-debited annually.",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Mobile number"
    ],
    "officialLink": "https://financialservices.gov.in/insurance",
    "eligibility": {
      "minAge": 18,
      "maxAge": 70,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "beti-bachao",
    "name": "Beti Bachao Beti Padhao (BBBP)",
    "category": "Social Welfare",
    "description": "National campaign to address declining child sex ratio and promote education and empowerment of girls.",
    "benefit": "Awareness campaigns, conditional cash transfers, and educational support for girl children",
    "applicationProcess": "Contact district administration or Women & Child Development department. Various sub-schemes have their own application processes at local level.",
    "documents": [
      "Aadhaar Card",
      "Birth certificate of girl child",
      "Proof of residence"
    ],
    "officialLink": "https://wcd.nic.in/bbbp",
    "eligibility": {
      "minAge": 0,
      "maxAge": 18,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isParent": true
    }
  },
  {
    "id": "sukanya-samriddhi",
    "name": "Sukanya Samriddhi Yojana (SSY)",
    "category": "Social Welfare",
    "description": "Small savings scheme for the girl child, offering high interest rate and tax benefits to fund her education and marriage.",
    "benefit": "High interest rate (~8% per annum, tax-free), deposit up to ₹1.5 lakh per year with tax deduction under 80C",
    "applicationProcess": "Open account at any post office or authorized bank branch for a girl child below 10 years. Minimum deposit ₹250 per year, maximum ₹1.5 lakh.",
    "documents": [
      "Birth certificate of girl child",
      "Aadhaar of parent/guardian",
      "Proof of residence",
      "Bank account"
    ],
    "officialLink": "https://www.indiapost.gov.in/Financial/Pages/Content/Sukanya-Samriddhi-Account.aspx",
    "eligibility": {
      "minAge": 0,
      "maxAge": 10,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isParent": true
    }
  },
  {
    "id": "one-stop-centre",
    "name": "One Stop Centre Scheme (Sakhi)",
    "category": "Social Welfare",
    "description": "Provides integrated support and assistance to women affected by violence, both in private and public spaces.",
    "benefit": "Emergency response, medical/legal aid, counseling, and temporary shelter for women facing violence",
    "applicationProcess": "Call national helpline 181 or visit the nearest One Stop Centre (Sakhi Centre) in your district. Walk-in and referral-based access.",
    "documents": [
      "Aadhaar Card",
      "Police complaint/FIR (if any)",
      "Medical reports (if applicable)"
    ],
    "officialLink": "https://wcd.nic.in/schemes/one-stop-centre-scheme-sakhi",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "swachh-bharat",
    "name": "Swachh Bharat Mission (SBM) - Rural",
    "category": "Housing",
    "description": "Aims to make rural India open defecation free through construction of individual household latrines and behavior change.",
    "benefit": "Financial assistance for construction of individual household toilets in rural areas",
    "applicationProcess": "Apply through Gram Panchayat or SBM portal. Beneficiary identified through survey. Receive incentive after toilet construction and usage verification.",
    "documents": [
      "Aadhaar Card",
      "Proof of residence",
      "Bank account",
      "BPL certificate (if applicable)"
    ],
    "officialLink": "https://swachhbharatmission.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": true,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "saubhagya",
    "name": "Pradhan Mantri Sahaj Bijli Har Ghar Yojana (Saubhagya)",
    "category": "Housing",
    "description": "Aims to provide electricity connections to all un-electrified households in rural and urban areas.",
    "benefit": "Free electricity connection to all un-electrified households",
    "applicationProcess": "Apply at nearest electricity distribution company office or through Saubhagya portal. Last mile connectivity and connection provided.",
    "documents": [
      "Aadhaar Card",
      "Proof of residence",
      "BPL certificate (if applicable)",
      "Bank account"
    ],
    "officialLink": "https://saubhagya.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pmvln",
    "name": "Prime Minister's Virtual Labs (PM-VLN)",
    "category": "Education",
    "description": "Provides virtual lab access to engineering and science students, enabling remote experimentation and practical learning.",
    "benefit": "Free access to 200+ virtual labs covering engineering and science disciplines",
    "applicationProcess": "Register on the PM-VLN portal with college/institution credentials. No fee required for access.",
    "documents": [
      "Institutional email ID",
      "Student ID card"
    ],
    "officialLink": "https://www.vlab.co.in",
    "eligibility": {
      "minAge": 16,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "rte",
    "name": "Right to Education (RTE) Act - 25% Reservation",
    "category": "Education",
    "description": "Provides free and compulsory education to children aged 6-14, with 25% reservation in private schools for economically weaker sections.",
    "benefit": "Free education up to class VIII in private schools (25% seats reserved for EWS/DG students)",
    "applicationProcess": "Apply through state education department or RTE portal during admission season. Income certificate and proof of residence required.",
    "documents": [
      "Aadhaar Card",
      "Income certificate",
      "Proof of residence",
      "Birth certificate",
      "BPL certificate (if applicable)"
    ],
    "officialLink": "https://rte.gov.in",
    "eligibility": {
      "minAge": 6,
      "maxAge": 14,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "startup-india",
    "name": "Startup India",
    "category": "Business",
    "description": "Flagship government initiative to build a strong ecosystem for nurturing innovation and startups, providing funding support and tax benefits.",
    "benefit": "Tax holiday for 3 years, self-certification compliance, funding support through Fund of Funds (₹10,000 crore corpus)",
    "applicationProcess": "Register as a startup on Startup India portal. Get DPIIT recognition. Company must be incorporated as Private Limited, LLP, or Partnership.",
    "documents": [
      "Certificate of incorporation",
      "Board resolution",
      "Pitch deck/business plan",
      "Aadhaar of directors",
      "PAN of company"
    ],
    "officialLink": "https://www.startupindia.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "self-employed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "maha-e-haat",
    "name": "Mahila E-Haat",
    "category": "Business",
    "description": "An online marketing platform for women entrepreneurs/SHGs to showcase and sell their products and services.",
    "benefit": "Free online platform for women to sell products and services directly to buyers nationwide",
    "applicationProcess": "Register on Mahila E-Haat portal (mahilaehaat-rmk.gov.in) with basic details. Showcase products with photos and descriptions.",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Business details",
      "Product information"
    ],
    "officialLink": "https://mahilaehaat-rmk.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "self-employed"
      ],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "day-nulm",
    "name": "Deendayal Antyodaya Yojana - National Urban Livelihoods Mission (DAY-NULM)",
    "category": "Employment",
    "description": "Reduces poverty and vulnerability of urban poor by providing access to self-employment and skilled wage employment opportunities.",
    "benefit": "Skill training, credit support, and employment opportunities for urban poor",
    "applicationProcess": "Contact city/town municipal corporation or DAY-NULM office. Join Self Help Group (SHG) or apply for skill training programs.",
    "documents": [
      "Aadhaar Card",
      "Proof of residence",
      "BPL certificate",
      "Bank account"
    ],
    "officialLink": "https://nulm.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "vidya-lakshmi",
    "name": "Vidya Lakshmi Education Loan Scheme",
    "category": "Education",
    "description": "Single-window portal for students to apply for education loans and government scholarships for higher education.",
    "benefit": "Access to education loans from 40+ banks and scholarships on a single portal",
    "applicationProcess": "Register on Vidya Lakshmi portal (vidyalakshmi.co.in). Apply for education loans from multiple banks. Track application status.",
    "documents": [
      "Aadhaar Card",
      "Admission letter",
      "Fee structure",
      "Previous marksheets",
      "Co-borrower documents"
    ],
    "officialLink": "https://www.vidyalakshmi.co.in",
    "eligibility": {
      "minAge": 16,
      "maxAge": 35,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "national-health-mission",
    "name": "National Health Mission (NHM)",
    "category": "Health",
    "description": "Provides accessible, affordable, and quality healthcare services to rural and urban populations, especially vulnerable groups.",
    "benefit": "Free healthcare services at government health facilities including medicines, diagnostics, and hospitalization",
    "applicationProcess": "Visit nearest Primary Health Centre (PHC), Community Health Centre (CHC), or district hospital. No formal application needed - walk-in basis.",
    "documents": [
      "Aadhaar Card (recommended)",
      "Proof of residence",
      "BPL card (if available)"
    ],
    "officialLink": "https://nhm.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pmkp",
    "name": "Pradhan Mantri Kaushalya Vikas Yojana (PMKVY 4.0)",
    "category": "Employment",
    "description": "Updated skill development scheme focusing on Industry 4.0 skills, AI, robotics, and advanced manufacturing for youth.",
    "benefit": "Free training in advanced skills with certification and placement assistance",
    "applicationProcess": "Register on Skill India portal or Skill India Digital Hub. Choose from curated courses. Complete training and assessment.",
    "documents": [
      "Aadhaar Card",
      "Educational certificates",
      "Bank account"
    ],
    "officialLink": "https://www.skillindia.gov.in",
    "eligibility": {
      "minAge": 15,
      "maxAge": 45,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "rurban",
    "name": "Shyama Prasad Mukherji Rurban Mission (SPMRM)",
    "category": "Housing",
    "description": "Aims to develop rural areas with urban-like amenities through cluster-based development of villages.",
    "benefit": "Improved infrastructure, digital connectivity, and livelihood opportunities in rural clusters",
    "applicationProcess": "Through Gram Panchayat or district administration. Clusters are identified by state governments based on demographic criteria.",
    "documents": [
      "Aadhaar Card",
      "Proof of residence",
      "BPL certificate (if applicable)"
    ],
    "officialLink": "https://rurban.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": true,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "rashtriya-swasthya",
    "name": "Rashtriya Swasthya Bima Yojana (RSBY)",
    "category": "Health",
    "description": "Health insurance scheme for BPL families (now largely subsumed by Ayushman Bharat, but still operational in some states).",
    "benefit": "₹30,000 health insurance cover per family per year for BPL families",
    "applicationProcess": "Check with state health department or district health office. Smart card issued to eligible BPL families.",
    "documents": [
      "Aadhaar Card",
      "BPL certificate",
      "Proof of residence",
      "Family details"
    ],
    "officialLink": "https://www.rsby.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-viswakarma",
    "name": "PM Vishwakarma Yojana",
    "category": "Business",
    "description": "Comprehensive scheme for artisans and craftspeople (18 traditional trades) providing skill training, toolkit incentives, and credit support.",
    "benefit": "Skill training stipend, toolkit incentive of ₹15,000, collateral-free credit up to ₹1 lakh (first tranche) and ₹2 lakh (second tranche)",
    "applicationProcess": "Register on PM Vishwakarma portal or at Common Service Centre (CSC). Verification by local authorities. Get PM Vishwakarma certificate.",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Proof of artisan/craft work",
      "Mobile number"
    ],
    "officialLink": "https://pmvishwakarma.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "self-employed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isArtisan": true
    }
  },
  {
    "id": "pm-svanidhi-upgraded",
    "name": "PM SVANidhi (Enhanced)",
    "category": "Business",
    "description": "Enhanced working capital loans for street vendors with additional benefits like digital transaction incentives and social security linkage.",
    "benefit": "Up to ₹50,000 working capital loan (3rd tranche), interest subsidy at 7%, digital transaction cashback",
    "applicationProcess": "Existing beneficiaries can apply for enhanced loan through same bank branch. New vendors apply with vending certificate.",
    "documents": [
      "Aadhaar Card",
      "Vending certificate",
      "Bank account",
      "Previous loan repayment proof (if upgrading)"
    ],
    "officialLink": "https://pmsvanidhi.mohua.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "self-employed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isStreetVendor": true
    }
  },
  {
    "id": "prayaas",
    "name": "PRAYAAS - PM Young Achievers Scholarship",
    "category": "Education",
    "description": "Scholarship for students from families with annual income less than ₹8 lakh, covering professional courses at top institutes.",
    "benefit": "Full tuition fee reimbursement at selected professional institutions",
    "applicationProcess": "Apply through National Scholarship Portal after securing admission in eligible institution. Merit-based selection.",
    "documents": [
      "Aadhaar Card",
      "Income certificate",
      "Admission letter",
      "Previous marksheets",
      "Bank account"
    ],
    "officialLink": "https://scholarships.gov.in",
    "eligibility": {
      "minAge": 17,
      "maxAge": 25,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 800000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "aaple-sarkar",
    "name": "Aaple Sarkar - Maharashtra (MahaDBT)",
    "category": "State Scheme",
    "description": "Maharashtra government's direct benefit transfer portal covering multiple state schemes for students, farmers, women, and youth.",
    "benefit": "Varies by scheme - scholarships, pensions, and financial assistance for Maharashtra residents",
    "applicationProcess": "Register on Aaple Sarkar / MahaDBT portal. Select eligible scheme and apply online. Aadhaar-based verification.",
    "documents": [
      "Aadhaar Card",
      "Maharashtra domicile certificate",
      "Income certificate",
      "Bank account",
      "Caste certificate (if applicable)"
    ],
    "officialLink": "https://aaplesarkar.mahaonline.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "Maharashtra"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "ap-pension",
    "name": "Andhra Pradesh YSR Pension Kanuka",
    "category": "State Scheme",
    "description": "Andhra Pradesh state pension scheme for elderly, widows, disabled, and other vulnerable groups.",
    "benefit": "₹3,000 per month pension for eligible beneficiaries",
    "applicationProcess": "Apply through village/ward secretariats in Andhra Pradesh. Biometric verification required.",
    "documents": [
      "Aadhaar Card",
      "AP residence proof",
      "Age proof",
      "Bank account",
      "Category proof (widow/disabled/etc.)"
    ],
    "officialLink": "https://pensionkanuka.ap.gov.in",
    "eligibility": {
      "minAge": 60,
      "maxAge": null,
      "states": [
        "Andhra Pradesh"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": true,
      "isWidow": false
    }
  },
  {
    "id": "kerala-pension",
    "name": "Kerala Social Security Pension",
    "category": "State Scheme",
    "description": "Kerala government's comprehensive social security pension scheme covering elderly, widows, disabled, and landless agricultural workers.",
    "benefit": "₹1,600 per month (general), ₹2,200 per month (disabled) for eligible beneficiaries",
    "applicationProcess": "Apply through Kerala Social Security Mission or local body (Panchayat/Municipality). Submit required documents to Village Office.",
    "documents": [
      "Aadhaar Card",
      "Kerala residence proof",
      "Age proof",
      "Income certificate",
      "Bank account",
      "Category proof"
    ],
    "officialLink": "https://socialsecuritymission.kerala.gov.in",
    "eligibility": {
      "minAge": 60,
      "maxAge": null,
      "states": [
        "Kerala"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": true,
      "isWidow": false
    }
  },
  {
    "id": "tn-schemes",
    "name": "Tamil Nadu Comprehensive Social Security",
    "category": "State Scheme",
    "description": "Tamil Nadu's extensive social welfare schemes including old age pension, marriage assistance, and education support for various communities.",
    "benefit": "Varies - old age pension ₹1,200/month, marriage assistance ₹25,000, scholarship for students",
    "applicationProcess": "Apply through Tamil Nadu e-Sevai portal or nearest e-Sevai centre. Various schemes have specific application forms.",
    "documents": [
      "Aadhaar Card",
      "TN residence proof",
      "Community certificate",
      "Income certificate",
      "Bank account"
    ],
    "officialLink": "https://www.tn.gov.in/scheme",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "Tamil Nadu"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "up-scholarship",
    "name": "Uttar Pradesh State Scholarship Schemes",
    "category": "State Scheme",
    "description": "UP government scholarships for SC/ST/OBC/minority and general category students from class 9 to postgraduate level.",
    "benefit": "₹500-₹30,000 per year depending on course and category",
    "applicationProcess": "Apply through UP Scholarship portal (scholarship.up.gov.in). Fresh and renewal applications accepted during window period.",
    "documents": [
      "Aadhaar Card",
      "UP domicile",
      "Caste certificate",
      "Income certificate",
      "Bank account",
      "Previous marksheet"
    ],
    "officialLink": "https://scholarship.up.gov.in",
    "eligibility": {
      "minAge": 6,
      "maxAge": 30,
      "states": [
        "Uttar Pradesh"
      ],
      "maxAnnualIncome": 250000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "kjyp",
    "name": "Karnataka Yuva Pusthaka Sahaya (Free Textbook Scheme)",
    "category": "State Scheme",
    "description": "Free textbooks and study materials for students from economically weaker sections in Karnataka government schools and colleges.",
    "benefit": "Free textbooks and study materials for students in Karnataka government institutions",
    "applicationProcess": "Through the educational institution - students enrolled in Karnataka government schools/colleges automatically covered.",
    "documents": [
      "Aadhaar Card",
      "Karnataka residence proof",
      "Income certificate"
    ],
    "officialLink": "https://karnataka.gov.in",
    "eligibility": {
      "minAge": 6,
      "maxAge": 18,
      "states": [
        "Karnataka"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "mp-govt-schemes",
    "name": "Madhya Pradesh Sambal Yojana",
    "category": "State Scheme",
    "description": "MP government's umbrella social security scheme covering education, pension, health, and livelihood support for various beneficiary groups.",
    "benefit": "Varies - scholarships, pensions up to ₹1,500/month, and financial assistance",
    "applicationProcess": "Apply through MP Sambal portal or district social welfare office. Unified application form covers multiple sub-schemes.",
    "documents": [
      "Aadhaar Card",
      "MP domicile",
      "Income certificate",
      "Caste certificate",
      "Bank account",
      "Category proof"
    ],
    "officialLink": "https://sambal.mp.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "Madhya Pradesh"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "women-health",
    "name": "Scheme for Promotion of Menstrual Hygiene",
    "category": "Health",
    "description": "Provides sanitary napkins at subsidized rates to adolescent girls in rural areas through ASHA workers and health centers.",
    "benefit": "Sanitary napkin packs at ₹6 per pack of 6 napkins",
    "applicationProcess": "Available through ASHA workers and health centres in rural areas. Free distribution in some states for BPL families.",
    "documents": [],
    "officialLink": "https://nhm.gov.in",
    "eligibility": {
      "minAge": 10,
      "maxAge": 19,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": true,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "working-women-hostel",
    "name": "Working Women Hostel Scheme",
    "category": "Social Welfare",
    "description": "Provides safe and affordable accommodation for working women, with day care facilities for their children.",
    "benefit": "Subsidized hostel accommodation for working women in urban areas",
    "applicationProcess": "Apply through WCD ministry portal or contact hostel directly. Waiting period may apply depending on availability.",
    "documents": [
      "Aadhaar Card",
      "Employment proof",
      "Income certificate",
      "Proof of residence"
    ],
    "officialLink": "https://wcd.nic.in/schemes/working-women-hostel",
    "eligibility": {
      "minAge": 18,
      "maxAge": 60,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "self-employed"
      ],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "day-care",
    "name": "Rajiv Gandhi National Creche Scheme",
    "category": "Social Welfare",
    "description": "Provides day care facilities for children of working mothers aged 6 months to 6 years, including nutrition and health support.",
    "benefit": "Affordable day care, nutrition, and health services for children at creche centers",
    "applicationProcess": "Enroll at nearest creche center running under the scheme. Contact Women & Child Development department for center locations.",
    "documents": [
      "Aadhaar Card",
      "Employment proof of mother",
      "Birth certificate of child",
      "Proof of residence"
    ],
    "officialLink": "https://wcd.nic.in/schemes/rajiv-gandhi-national-creche-scheme",
    "eligibility": {
      "minAge": 0,
      "maxAge": 6,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 120000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isParent": true
    }
  },
  {
    "id": "national-disability",
    "name": "National Disability Insurance Scheme (NDIS-style - ADIP Scheme)",
    "category": "Social Welfare",
    "description": "Assistance to Disabled Persons (ADIP) scheme provides assistive devices and aids to persons with disabilities to improve their mobility and daily living.",
    "benefit": "Free assistive devices (wheelchairs, hearing aids, artificial limbs, etc.) up to ₹10,000",
    "applicationProcess": "Apply through nearest District Disability Rehabilitation Centre (DDRC) or medical college. Assessment camp organized for device distribution.",
    "documents": [
      "Aadhaar Card",
      "Disability certificate",
      "Income certificate",
      "Proof of residence"
    ],
    "officialLink": "https://disabilityaffairs.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": true,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pkvy",
    "name": "Paramparagat Krishi Vikas Yojana (PKVY)",
    "category": "Agriculture",
    "description": "Promotes organic farming through adoption of organic village clusters with certification support and market linkages.",
    "benefit": "₹50,000 per hectare for 3 years for organic farming conversion and certification",
    "applicationProcess": "Apply through state agriculture department or PKVY portal. Farmer clusters of 50+ hectares formed for organic certification.",
    "documents": [
      "Aadhaar Card",
      "Land records",
      "Bank account"
    ],
    "officialLink": "https://pgsindia-ncof.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "nfsm",
    "name": "National Food Security Mission (NFSM)",
    "category": "Agriculture",
    "description": "Mission to increase production of rice, wheat, pulses, coarse cereals, and commercial crops through area expansion and productivity enhancement.",
    "benefit": "Subsidized seeds, soil amendments, and farm machinery to targeted farmers",
    "applicationProcess": "Visit local agriculture department or KVK (Krishi Vigyan Kendra). Scheme implemented through district agriculture offices.",
    "documents": [
      "Aadhaar Card",
      "Land records",
      "Bank account"
    ],
    "officialLink": "https://www.nfsm.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "midh",
    "name": "Mission for Integrated Development of Horticulture (MIDH)",
    "category": "Agriculture",
    "description": "Comprehensive horticulture development scheme covering fruits, vegetables, spices, flowers, mushrooms, and bamboo cultivation.",
    "benefit": "Subsidy up to 50% for horticulture plantation, micro-irrigation, and post-harvest infrastructure",
    "applicationProcess": "Apply through state horticulture department or MIDH portal. Submit land and crop plan for approval.",
    "documents": [
      "Aadhaar Card",
      "Land records",
      "Bank account",
      "Horticulture crop plan"
    ],
    "officialLink": "https://midh.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pmfme",
    "name": "PM Formalisation of Micro Food Processing Enterprises (PMFME)",
    "category": "Agriculture",
    "description": "Provides financial, technical, and business support for micro food processing units across India, especially for women and SHGs.",
    "benefit": "Credit-linked subsidy up to ₹10 lakh for individual micro-enterprises, 35% capital subsidy for SHG/FPO clusters",
    "applicationProcess": "Apply through PMFME portal or state food processing department. Submit business plan and DPR (Detailed Project Report).",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Business plan",
      "Proof of business",
      "GST registration (if applicable)"
    ],
    "officialLink": "https://pmfme.mofpi.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "self-employed",
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "aif",
    "name": "Agricultural Infrastructure Fund (AIF)",
    "category": "Agriculture",
    "description": "Long-term credit facility for investment in viable post-harvest management infrastructure and community farming assets.",
    "benefit": "Loan up to ₹2 crore with 3% interest subvention for farmers, FPOs, and agri-entrepreneurs",
    "applicationProcess": "Apply through any scheduled commercial bank. Submit project proposal for post-harvest infrastructure (warehouses, cold storage, processing units).",
    "documents": [
      "Aadhaar Card",
      "Land records",
      "Project report",
      "Bank account",
      "GST registration"
    ],
    "officialLink": "https://agriinfra.dac.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer",
        "self-employed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "national-livestock",
    "name": "National Livestock Mission (NLM)",
    "category": "Agriculture",
    "description": "Promotes sustainable livestock development through breed improvement, feed management, and livestock health.",
    "benefit": "Subsidy up to 50% for livestock purchase, feed storage, and breeding infrastructure",
    "applicationProcess": "Apply through state animal husbandry department. Submit plan for livestock farming activity.",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Land records (for grazing)",
      "Animal health certificates"
    ],
    "officialLink": "https://nlm.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer",
        "self-employed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-matsya",
    "name": "Pradhan Mantri Matsya Sampada Yojana (PMMSY)",
    "category": "Agriculture",
    "description": "Comprehensive fisheries development scheme covering inland and marine fisheries, fish production, and infrastructure.",
    "benefit": "Capital subsidy up to 40% for fishery activities, boats, and fish processing infrastructure",
    "applicationProcess": "Apply through state fisheries department or PMMSY portal. Submit project plan for fish farming, infrastructure, or processing.",
    "documents": [
      "Aadhaar Card",
      "Bank account",
      "Land/water body lease documents",
      "Project plan"
    ],
    "officialLink": "https://pmmsy.dof.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer",
        "self-employed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pre-matric-sc",
    "name": "Pre-Matric Scholarship for SC Students",
    "category": "Education",
    "description": "Encourages SC children studying in classes 9-10 to continue education by reducing financial burden on families.",
    "benefit": "₹350-₹750 per month depending on day scholar/hosteller, plus annual maintenance allowance",
    "applicationProcess": "Apply through National Scholarship Portal (scholarships.gov.in) or state scholarship portal. Requires caste certificate and income proof.",
    "documents": [
      "Aadhaar Card",
      "SC Caste certificate",
      "Income certificate",
      "Previous marksheet",
      "Bank account",
      "School bonafide"
    ],
    "officialLink": "https://scholarships.gov.in",
    "eligibility": {
      "minAge": 13,
      "maxAge": 16,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 250000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "post-matric-sc",
    "name": "Post-Matric Scholarship for SC Students",
    "category": "Education",
    "description": "Largest scholarship scheme for SC students pursuing post-matric education (class 11 through PhD), covering maintenance, tuition, and other expenses.",
    "benefit": "Full tuition fee reimbursement plus maintenance allowance ₹230-₹1,200 per month depending on course type",
    "applicationProcess": "Apply through National Scholarship Portal. Requires SC certificate, income certificate, and admission proof.",
    "documents": [
      "Aadhaar Card",
      "SC Caste certificate",
      "Income certificate",
      "Admission letter",
      "Previous marksheet",
      "Bank account"
    ],
    "officialLink": "https://scholarships.gov.in",
    "eligibility": {
      "minAge": 15,
      "maxAge": 30,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 250000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "pre-matric-st",
    "name": "Pre-Matric Scholarship for ST Students",
    "category": "Education",
    "description": "Scholarship for ST children studying in classes 9-10 to reduce the financial burden and prevent dropout.",
    "benefit": "₹350-₹750 per month for day scholars/hostellers with annual ad-hoc grant of ₹1,000",
    "applicationProcess": "Apply through National Scholarship Portal or state tribal welfare department. ST certificate and income proof required.",
    "documents": [
      "Aadhaar Card",
      "ST Caste certificate",
      "Income certificate",
      "Previous marksheet",
      "Bank account",
      "School bonafide"
    ],
    "officialLink": "https://scholarships.gov.in",
    "eligibility": {
      "minAge": 13,
      "maxAge": 16,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 250000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "post-matric-st",
    "name": "Post-Matric Scholarship for ST Students",
    "category": "Education",
    "description": "Scholarship for ST students pursuing post-matric education (class 11 onwards), covering maintenance, tuition, and disability allowances.",
    "benefit": "Full tuition fee reimbursement plus maintenance allowance ₹230-₹1,200 per month",
    "applicationProcess": "Apply through National Scholarship Portal or state tribal welfare department. Requires ST certificate, income certificate, and admission proof.",
    "documents": [
      "Aadhaar Card",
      "ST Caste certificate",
      "Income certificate",
      "Admission letter",
      "Previous marksheet",
      "Bank account"
    ],
    "officialLink": "https://scholarships.gov.in",
    "eligibility": {
      "minAge": 15,
      "maxAge": 30,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 250000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "pre-matric-obc",
    "name": "Pre-Matric Scholarship for OBC Students",
    "category": "Education",
    "description": "Scholarship for OBC students studying in classes 9-10 from low-income families to support their education.",
    "benefit": "₹350-₹750 per month depending on residential status",
    "applicationProcess": "Apply through National Scholarship Portal or state backward classes department. OBC certificate and income proof required.",
    "documents": [
      "Aadhaar Card",
      "OBC certificate",
      "Income certificate",
      "Previous marksheet",
      "Bank account",
      "School bonafide"
    ],
    "officialLink": "https://scholarships.gov.in",
    "eligibility": {
      "minAge": 13,
      "maxAge": 16,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 100000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "post-matric-obc",
    "name": "Post-Matric Scholarship for OBC Students",
    "category": "Education",
    "description": "Scholarship for OBC students from low-income families pursuing higher education after class 10.",
    "benefit": "Tuition fee reimbursement and maintenance allowance ₹230-₹750 per month",
    "applicationProcess": "Apply through National Scholarship Portal or state backward classes department. OBC certificate and income proof required.",
    "documents": [
      "Aadhaar Card",
      "OBC certificate",
      "Income certificate",
      "Admission letter",
      "Previous marksheet",
      "Bank account"
    ],
    "officialLink": "https://scholarships.gov.in",
    "eligibility": {
      "minAge": 15,
      "maxAge": 30,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 100000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "top-class-sc",
    "name": "Top Class Education for SC Students",
    "category": "Education",
    "description": "Full financial support to meritorious SC students pursuing professional/technical courses at top-ranked institutions (IITs, IIMs, NITs, AIIMS, etc.).",
    "benefit": "Full tuition fee up to ₹2 lakh per year, living expenses ₹2,500/month, books ₹5,000/year",
    "applicationProcess": "Apply through NSP portal after securing admission in eligible institute. SC certificate, income proof, and admission letter required.",
    "documents": [
      "Aadhaar Card",
      "SC certificate",
      "Income certificate",
      "Admission letter",
      "Previous marksheets",
      "Bank account"
    ],
    "officialLink": "https://scholarships.gov.in",
    "eligibility": {
      "minAge": 17,
      "maxAge": 30,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 250000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "top-class-st",
    "name": "Top Class Education for ST Students",
    "category": "Education",
    "description": "Full financial assistance to meritorious ST students pursuing professional/technical courses at notified premier institutions.",
    "benefit": "Full tuition fee up to ₹2 lakh per year, living expenses ₹2,500/month, books ₹5,000/year",
    "applicationProcess": "Apply through NSP portal after admission. ST certificate, income proof, and admission letter required.",
    "documents": [
      "Aadhaar Card",
      "ST certificate",
      "Income certificate",
      "Admission letter",
      "Previous marksheets",
      "Bank account"
    ],
    "officialLink": "https://scholarships.gov.in",
    "eligibility": {
      "minAge": 17,
      "maxAge": 30,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 250000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "maulana-azad",
    "name": "Maulana Azad National Scholarship for Minorities",
    "category": "Education",
    "description": "Merit-cum-means scholarship for bright girls from minority communities (Muslim, Christian, Sikh, Buddhist, Jain, Parsi) studying in classes 9-12.",
    "benefit": "₹12,000-₹24,000 per year depending on day scholar/hosteller status",
    "applicationProcess": "Apply through Maulana Azad Education Foundation portal. Community certificate and income proof required.",
    "documents": [
      "Aadhaar Card",
      "Minority community certificate",
      "Income certificate",
      "Marksheet",
      "Bank account",
      "School bonafide"
    ],
    "officialLink": "https://maef.nic.in",
    "eligibility": {
      "minAge": 14,
      "maxAge": 18,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 200000,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isMinority": true
    }
  },
  {
    "id": "padho-pardes",
    "name": "Padho Pardes - Interest Subsidy for Minorities",
    "category": "Education",
    "description": "Interest subsidy on education loans for minority community students pursuing higher education abroad (Master's/PhD).",
    "benefit": "Full interest subsidy on education loan up to ₹20 lakh for the duration of the course",
    "applicationProcess": "Apply through Maulana Azad Education Foundation. Requires admission letter from foreign university, community certificate, and loan sanction letter.",
    "documents": [
      "Aadhaar Card",
      "Minority community certificate",
      "Admission letter from foreign institution",
      "Education loan sanction letter",
      "Marksheets"
    ],
    "officialLink": "https://maef.nic.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": 35,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 600000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isMinority": true
    }
  },
  {
    "id": "nfhe-sc",
    "name": "National Fellowship for Higher Education (NFHE) - SC",
    "category": "Education",
    "description": "Fellowship for SC students pursuing M.Phil, PhD, and post-doctoral research in universities and research institutions.",
    "benefit": "JRF (₹37,000/month) and SRF (₹42,000/month) fellowship with annual contingency grant of ₹10,000-₹20,000",
    "applicationProcess": "Apply through UGC portal or through university notification. Requires NET/JRF qualification or selection through university process.",
    "documents": [
      "Aadhaar Card",
      "SC certificate",
      "Educational certificates",
      "NET/JRF scorecard",
      "Research proposal",
      "Bank account"
    ],
    "officialLink": "https://www.ugc.ac.in",
    "eligibility": {
      "minAge": 21,
      "maxAge": 35,
      "states": [
        "All"
      ],
      "maxAnnualIncome": 250000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "pmssy",
    "name": "Pradhan Mantri Swasthya Suraksha Yojana (PMSSY)",
    "category": "Health",
    "description": "Strengthens medical infrastructure by establishing AIIMS-like institutions and upgrading government medical colleges across India.",
    "benefit": "Access to super-specialty healthcare at subsidized rates in government medical institutions",
    "applicationProcess": "No direct application. Visit any PMSSY-supported institution (new AIIMS or upgraded medical colleges) for treatment at subsidized rates.",
    "documents": [
      "Aadhaar Card",
      "Proof of residence",
      "BPL card (if available)"
    ],
    "officialLink": "https://pmssy.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "npcdcs",
    "name": "National Programme for Prevention and Control of Cancer, Diabetes, CVD and Stroke (NPCDCS)",
    "category": "Health",
    "description": "Screening, early detection, and management of non-communicable diseases (NCDs) at primary health centres and community level.",
    "benefit": "Free screening and treatment for hypertension, diabetes, and common cancers at government health facilities",
    "applicationProcess": "Visit nearest Primary Health Centre (PHC), Community Health Centre (CHC), or NCD clinic for free screening. Walk-in basis.",
    "documents": [
      "Aadhaar Card"
    ],
    "officialLink": "https://nhm.gov.in",
    "eligibility": {
      "minAge": 30,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "ntep",
    "name": "National TB Elimination Programme (NTEP)",
    "category": "Health",
    "description": "Free diagnosis, treatment, and nutritional support for tuberculosis patients across India.",
    "benefit": "Free TB diagnosis, medicines, and ₹500/month nutritional support during treatment",
    "applicationProcess": "Visit nearest government health facility if TB symptoms persist (cough >2 weeks, weight loss, fever). Free testing and treatment provided.",
    "documents": [
      "Aadhaar Card",
      "Proof of residence"
    ],
    "officialLink": "https://tbcindia.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "mission-indradhanush",
    "name": "Mission Indradhanush",
    "category": "Health",
    "description": "Immunization program targeting children (0-2 years) and pregnant women who missed routine vaccinations, covering 12 vaccine-preventable diseases.",
    "benefit": "Free vaccination for children and pregnant women at government health centres and outreach camps",
    "applicationProcess": "Visit nearest government health centre, Anganwadi, or vaccination camp during Intensified Mission Indradhanush rounds. Walk-in, no documents needed.",
    "documents": [
      "Child's birth certificate",
      "Mother's health record"
    ],
    "officialLink": "https://nhm.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": 5,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "rbsk",
    "name": "Rashtriya Bal Swasthya Karyakram (RBSK)",
    "category": "Health",
    "description": "Child health screening and early intervention programme for 4 Ds - Defects at birth, Diseases, Deficiencies, and Developmental delays.",
    "benefit": "Free health screening of children (0-18 years) and free treatment for identified health conditions at government facilities",
    "applicationProcess": "Mobile health teams visit schools and Anganwadis. Parents can also take children to nearest government health facility. No formal application.",
    "documents": [
      "Aadhaar Card (child or parent)",
      "Birth certificate"
    ],
    "officialLink": "https://nhm.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": 18,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "dialysis",
    "name": "Pradhan Mantri National Dialysis Programme",
    "category": "Health",
    "description": "Provides free dialysis services to poor patients at government district hospitals and through PPP model at subsidized rates.",
    "benefit": "Free dialysis for BPL patients, subsidized dialysis (₹100-₹300 per session) for others",
    "applicationProcess": "Visit nearest district hospital or designated dialysis centre. Doctor's referral and medical records required. Registration at hospital.",
    "documents": [
      "Aadhaar Card",
      "Doctor's prescription",
      "Medical reports",
      "BPL certificate (if applicable)"
    ],
    "officialLink": "https://nhm.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "smart-cities",
    "name": "Smart Cities Mission",
    "category": "Housing",
    "description": "Develops 100 citizen-friendly and sustainable smart cities with core infrastructure, clean environment, and smart solutions.",
    "benefit": "Improved urban infrastructure, smart governance, and better quality of life in selected cities",
    "applicationProcess": "No direct individual application. Benefits are area-based through city-level Smart City SPVs. Citizens can participate through urban local body consultations.",
    "documents": [],
    "officialLink": "https://smartcities.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "amrut",
    "name": "Atal Mission for Rejuvenation and Urban Transformation (AMRUT)",
    "category": "Housing",
    "description": "Provides basic civic infrastructure (water supply, sewerage, drainage, green spaces) in urban areas to improve living conditions.",
    "benefit": "Improved water supply, sewerage, and drainage infrastructure in urban areas",
    "applicationProcess": "No direct individual application. Projects implemented by urban local bodies. Citizens can raise requests through municipal corporation.",
    "documents": [],
    "officialLink": "https://amrut.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "bharat-net",
    "name": "BharatNet (National Broadband Mission)",
    "category": "Housing",
    "description": "Connects all Gram Panchayats in India with high-speed broadband internet for digital inclusion of rural areas.",
    "benefit": "Access to high-speed broadband internet in rural areas at affordable rates through CSC connectivity",
    "applicationProcess": "Visit nearest Common Service Centre (CSC) in your Gram Panchayat for broadband service. Service activated through local internet service providers.",
    "documents": [
      "Aadhaar Card",
      "Proof of residence"
    ],
    "officialLink": "https://www.bbnl.nic.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": true,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "solar-rooftop",
    "name": "PM Suryodaya Yojana - Rooftop Solar Subsidy",
    "category": "Housing",
    "description": "Subsidized rooftop solar panel installation for residential households to reduce electricity bills and promote renewable energy.",
    "benefit": "Subsidy up to 40% (₹78,000 for 3kW system) on rooftop solar panel installation",
    "applicationProcess": "Apply through DISCOM (power distribution company) or national portal. Get feasibility approval, install through empanelled vendor, claim subsidy.",
    "documents": [
      "Aadhaar Card",
      "Electricity bill",
      "Proof of residence",
      "Bank account",
      "Property documents"
    ],
    "officialLink": "https://pmsuryodaya.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pmegp",
    "name": "Prime Minister's Employment Generation Programme (PMEGP)",
    "category": "Business",
    "description": "Generates employment by establishing micro-enterprises in rural and urban areas through bank loans with government subsidy.",
    "benefit": "Margin money subsidy of 15-35% for projects up to ₹50 lakh (manufacturing) or ₹20 lakh (service)",
    "applicationProcess": "Apply through KVIC (Khadi and Village Industries Commission) portal or nearest bank branch. Submit project proposal with cost estimates.",
    "documents": [
      "Aadhaar Card",
      "Project report",
      "Educational certificates",
      "Bank account",
      "Proof of residence",
      "Income certificate"
    ],
    "officialLink": "https://www.kvic.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "self-employed",
        "unemployed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "cgfmsme",
    "name": "Credit Guarantee Fund Scheme for MSMEs (CGTMSE)",
    "category": "Business",
    "description": "Provides collateral-free credit to micro and small enterprises by guaranteeing loans from banks and financial institutions.",
    "benefit": "Collateral-free loans up to ₹2 crore for MSMEs with government guarantee covering up to 85% of default",
    "applicationProcess": "Apply at any bank branch for MSME loan. Bank processes loan under CGTMSE guarantee. No collateral or third-party guarantee needed.",
    "documents": [
      "Aadhaar Card",
      "Udyam Registration certificate",
      "Business proof",
      "Bank statement",
      "Income tax returns"
    ],
    "officialLink": "https://www.cgtmse.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "self-employed",
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "naps",
    "name": "National Apprenticeship Promotion Scheme (NAPS)",
    "category": "Employment",
    "description": "Promotes apprenticeship training in industries by sharing 25% of stipend with employers and supporting basic training costs.",
    "benefit": "Monthly stipend (₹5,000-₹9,000) during apprenticeship with government sharing 25% of stipend with employer",
    "applicationProcess": "Register on apprenticeship.gov.in portal. Apply to posted apprenticeship opportunities. Selected candidates sign contract and start training.",
    "documents": [
      "Aadhaar Card",
      "Educational certificates",
      "Bank account",
      "Resume"
    ],
    "officialLink": "https://www.apprenticeship.gov.in",
    "eligibility": {
      "minAge": 15,
      "maxAge": 35,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "student",
        "unemployed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-daksh",
    "name": "PM Daksh Skill Development Scheme",
    "category": "Employment",
    "description": "Skill development program for SC/ST and backward classes, providing training for jobs and self-employment opportunities.",
    "benefit": "Free skill training with stipend of ₹1,500-₹3,000 per month and placement assistance",
    "applicationProcess": "Apply through PM Daksh portal or nearest training center. SC/ST/OBC certificate required. Choose from available skill courses.",
    "documents": [
      "Aadhaar Card",
      "Caste certificate (SC/ST/OBC)",
      "Educational certificates",
      "Bank account"
    ],
    "officialLink": "https://pmdaksh.dosje.gov.in",
    "eligibility": {
      "minAge": 15,
      "maxAge": 45,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "student",
        "unemployed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "mission-shakti",
    "name": "Mission Shakti",
    "category": "Social Welfare",
    "description": "Integrated women safety and empowerment program covering prevention of violence, rescue, rehabilitation, and livelihood support.",
    "benefit": "Emergency shelter, legal aid, helpline support (181), and skill development for women in distress",
    "applicationProcess": "Call 181 (Women's Helpline) in case of emergency. Visit One Stop Centre for support services. Apply through WCD department for skill programs.",
    "documents": [
      "Aadhaar Card",
      "Police complaint (if applicable)",
      "Medical reports (if applicable)"
    ],
    "officialLink": "https://wcd.nic.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "niramaya",
    "name": "Niramaya Health Insurance Scheme for Disabled",
    "category": "Health",
    "description": "Affordable health insurance cover for persons with disabilities up to ₹2 lakh for hospitalization and medical treatment.",
    "benefit": "Health insurance up to ₹2 lakh at nominal premium of ₹500-₹750 per year for PwDs",
    "applicationProcess": "Apply through National Trust portal or empanelled insurance companies. Disability certificate (40%+) and Aadhaar required.",
    "documents": [
      "Aadhaar Card",
      "Disability certificate (40%+)",
      "Bank account",
      "Proof of residence"
    ],
    "officialLink": "https://thenationaltrust.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": 80,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": true,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "nai-manzil",
    "name": "Nai Manzil - Skill Development for Minorities",
    "category": "Employment",
    "description": "Integrated education and skill training program for minority youth who are school dropouts or have minimal formal education.",
    "benefit": "Free bridge education (class 8/10 equivalent) + skill training + placement assistance with ₹6,000-₹10,000 stipend",
    "applicationProcess": "Apply through Nai Manzil portal or implementing agencies. Educational qualification of up to class 8/10 required. Minority community certificate.",
    "documents": [
      "Aadhaar Card",
      "Minority community certificate",
      "Educational certificates",
      "Bank account"
    ],
    "officialLink": "https://www.naimanzil.org",
    "eligibility": {
      "minAge": 17,
      "maxAge": 35,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "student",
        "unemployed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isMinority": true
    }
  },
  {
    "id": "seekho-kamao",
    "name": "Seekho aur Kamao (Learn & Earn for Minorities)",
    "category": "Employment",
    "description": "Skill development program for minority youth providing employment-oriented training with placement assurance.",
    "benefit": "Free skill training + stipend up to ₹6,000 per month + job placement with minimum ₹15,000 monthly salary",
    "applicationProcess": "Apply through Maulana Azad Education Foundation portal. Training provided through implementing agencies with placement tracking.",
    "documents": [
      "Aadhaar Card",
      "Minority community certificate",
      "Educational certificates",
      "Bank account"
    ],
    "officialLink": "https://maef.nic.in",
    "eligibility": {
      "minAge": 15,
      "maxAge": 35,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "student",
        "unemployed"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isMinority": true
    }
  },
  {
    "id": "eklavya",
    "name": "Eklavya Model Residential Schools (EMRS)",
    "category": "Education",
    "description": "Free residential schools for ST students from class 6 to 12 with quality education, hostel, and vocational training facilities.",
    "benefit": "Free quality residential education, uniforms, textbooks, and stationery for ST students in EMRS schools",
    "applicationProcess": "Admission through selection test conducted by EMRS/Vidyasamiksha portal. ST certificate and income certificate required for application.",
    "documents": [
      "Aadhaar Card",
      "ST certificate",
      "Birth certificate",
      "Income certificate",
      "Previous class marksheet"
    ],
    "officialLink": "https://emrs.tribal.gov.in",
    "eligibility": {
      "minAge": 10,
      "maxAge": 18,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "bocw",
    "name": "Building and Other Construction Workers (BOCW) Welfare Scheme",
    "category": "Social Welfare",
    "description": "Welfare fund for construction workers providing financial assistance for education, health, housing, and social security.",
    "benefit": "Financial assistance up to ₹50,000 for education, medical, housing, and marriage of children",
    "applicationProcess": "Register with State Building and Other Construction Workers Welfare Board. Submit construction work proof, age proof, and identity documents.",
    "documents": [
      "Aadhaar Card",
      "Age proof",
      "Construction work proof (certificate from employer)",
      "Bank account",
      "Proof of residence"
    ],
    "officialLink": "https://bocw.delhi.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": 60,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "laborer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pmgkay",
    "name": "PM Garib Kalyan Anna Yojana (PMGKAY)",
    "category": "Social Welfare",
    "description": "Food security scheme providing free food grains to all priority household ration card holders under NFSA.",
    "benefit": "5 kg free food grains (wheat/rice) per person per month to priority household ration card holders",
    "applicationProcess": "If you have a ration card issued under NFSA, you automatically receive benefits at your nearest Fair Price Shop (ration shop). New applicants approach local Food & Civil Supplies office.",
    "documents": [
      "Aadhaar Card",
      "Ration card",
      "Proof of residence"
    ],
    "officialLink": "https://www.food.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "nps",
    "name": "National Pension System (NPS)",
    "category": "Pension",
    "description": "Voluntary retirement savings scheme for all citizens with tax benefits, market-linked returns, and a lifelong pension after retirement.",
    "benefit": "Retirement corpus with tax benefits under Section 80CCD(1B) up to ₹50,000 additional deduction, lifelong pension annuity",
    "applicationProcess": "Open NPS account online (eNPS) or through any bank/PO. Minimum contribution ₹500 for Tier I. Choose pension fund manager and investment scheme.",
    "documents": [
      "Aadhaar Card",
      "PAN card",
      "Bank account",
      "Mobile number"
    ],
    "officialLink": "https://www.npscra.nsdl.co.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "vanbandhu",
    "name": "Vanbandhu Kalyan Yojana (VKY)",
    "category": "Social Welfare",
    "description": "Comprehensive tribal development program covering education, health, livelihood, infrastructure, and social security for tribal communities.",
    "benefit": "Integrated tribal development - scholarships, health insurance, skill training, and infrastructure in tribal areas",
    "applicationProcess": "Apply through state tribal welfare department or Integrated Tribal Development Agency (ITDA). Benefits extended based on ST community status.",
    "documents": [
      "Aadhaar Card",
      "ST certificate",
      "Proof of residence"
    ],
    "officialLink": "https://tribal.mygov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isSCST": true
    }
  },
  {
    "id": "ddrs",
    "name": "Deendayal Disabled Rehabilitation Scheme (DDRS)",
    "category": "Social Welfare",
    "description": "Supports NGOs providing rehabilitation services for persons with disabilities including education, vocational training, and therapy.",
    "benefit": "Rehabilitation services, special education, vocational training, and therapy for persons with disabilities at empanelled NGOs",
    "applicationProcess": "Contact empanelled NGOs running DDRS centres. Apply directly to the NGO for services. Disability certificate required for availing benefits.",
    "documents": [
      "Aadhaar Card",
      "Disability certificate",
      "Proof of residence",
      "Income certificate"
    ],
    "officialLink": "https://disabilityaffairs.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": true,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "nai-roshni",
    "name": "Nai Roshni - Leadership Development for Minority Women",
    "category": "Social Welfare",
    "description": "Training program for women from minority communities to develop leadership qualities, decision-making skills, and community participation.",
    "benefit": "Free leadership and skill training program for minority women with certificate",
    "applicationProcess": "Apply through state WCD department or implementing NGOs under Nai Roshni program. Batch-based training conducted in community settings.",
    "documents": [
      "Aadhaar Card",
      "Minority community certificate",
      "Proof of residence"
    ],
    "officialLink": "https://www.minorityaffairs.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": 65,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false,
      "isMinority": true
    }
  },
  {
    "id": "swadhar-greh",
    "name": "Swadhar Greh Scheme",
    "category": "Social Welfare",
    "description": "Provides temporary shelter, food, clothing, medical care, and rehabilitation for women in difficult circumstances (homeless, widowed, deserted, trafficked).",
    "benefit": "Free shelter, food, clothing, medical care, and skill training for up to 1 year",
    "applicationProcess": "Contact nearest Swadhar Greh centre or Women & Child Development department. Referral from police, NGO, or self-reporting accepted.",
    "documents": [
      "Aadhaar Card",
      "Police referral (if applicable)",
      "Medical reports"
    ],
    "officialLink": "https://wcd.nic.in/schemes/swadhar-greh",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "bihar-student-credit",
    "name": "Bihar Student Credit Card Yojana",
    "category": "State Scheme",
    "description": "Bihar government provides education loans up to ₹4 lakh at 1% interest rate to students pursuing higher/professional education.",
    "benefit": "Education loan up to ₹4 lakh at 1% interest rate, no collateral required",
    "applicationProcess": "Apply through Bihar Student Credit Card portal or nearest bank branch in Bihar. Admission proof, income certificate, and domicile required.",
    "documents": [
      "Aadhaar Card",
      "Bihar domicile certificate",
      "Income certificate",
      "Admission letter",
      "Previous marksheets",
      "Bank account"
    ],
    "officialLink": "https://edn.bihar.gov.in",
    "eligibility": {
      "minAge": 17,
      "maxAge": 35,
      "states": [
        "Bihar"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "gujarat-amrutam",
    "name": "Gujarat Mukhyamantri Amrutam Vatsalya Yojana (MAVY)",
    "category": "State Scheme",
    "description": "Cashless health insurance cover for all Gujarat residents providing up to ₹10 lakh per family per year for medical treatment.",
    "benefit": "₹10 lakh cashless health insurance cover per family per year at empanelled hospitals in Gujarat",
    "applicationProcess": "Apply through MAVY portal or nearest Gujarat government health centre. Aadhaar-based family registration. Issue of MAVY card.",
    "documents": [
      "Aadhaar Card",
      "Gujarat residence proof",
      "Family details",
      "Bank account"
    ],
    "officialLink": "https://www.gujarat.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "rajasthan-chiranjeevi",
    "name": "Rajasthan Chiranjeevi Yojana",
    "category": "State Scheme",
    "description": "Rajasthan government's universal health insurance scheme providing ₹5-50 lakh cover for various medical conditions.",
    "benefit": "₹5 lakh to ₹50 lakh health insurance depending on treatment type, cashless across empanelled hospitals in Rajasthan",
    "applicationProcess": "Apply through Chiranjeevi Yojana portal or e-Mitra kiosk in Rajasthan. Aadhaar-based registration. Annual registration fee ₹350-₹850.",
    "documents": [
      "Aadhaar Card",
      "Rajasthan resident proof",
      "Bank account",
      "Family details"
    ],
    "officialLink": "https://chiranjeevi.rajasthan.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "Rajasthan"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "wb-kanyashree",
    "name": "West Bengal Kanyashree Prakalpa",
    "category": "State Scheme",
    "description": "Flagship West Bengal scheme providing cash incentives to girl students aged 13-18 to prevent child marriage and promote education.",
    "benefit": "Annual scholarship ₹1,000 (K1) + one-time grant ₹25,000 at age 18 (K2) for girls continuing education",
    "applicationProcess": "Apply through school or Kanyashree portal in West Bengal. Girl student enrolled in educational institution. Family income and age proof required.",
    "documents": [
      "Aadhaar Card",
      "WB residence proof",
      "Birth certificate",
      "School bonafide",
      "Bank account",
      "Income certificate"
    ],
    "officialLink": "https://www.wbkanyashree.gov.in",
    "eligibility": {
      "minAge": 13,
      "maxAge": 18,
      "states": [
        "West Bengal"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "odisha-kalia",
    "name": "Odisha KALIA Yojana (Krushak Assistance for Livelihood and Income Augmentation)",
    "category": "State Scheme",
    "description": "Odisha's comprehensive farmer support scheme providing financial assistance, livelihood support, and crop insurance coverage.",
    "benefit": "₹10,000 per year per farmer family for cultivation + ₹12,500 for landless farmers for livelihood activities",
    "applicationProcess": "Apply through block office or KALIA portal in Odisha. Eligible small/marginal farmers and landless agricultural households covered.",
    "documents": [
      "Aadhaar Card",
      "Odisha residence proof",
      "Land records (if applicable)",
      "Bank account"
    ],
    "officialLink": "https://kalia.odisha.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "Odisha"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer",
        "laborer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "assam-orunodoi",
    "name": "Assam Orunodoi 2.0",
    "category": "State Scheme",
    "description": "Assam government's flagship financial assistance scheme for poor households providing monthly cash support to the woman of the family.",
    "benefit": "₹1,250 per month directly to the woman's bank account in eligible poor households",
    "applicationProcess": "Apply through Orunodoi portal or nearest Gaon Panchayat in Assam. SECC data based selection with income and family verification.",
    "documents": [
      "Aadhaar Card",
      "Assam residence proof",
      "BPL certificate",
      "Bank account",
      "Income certificate"
    ],
    "officialLink": "https://orunodoi.assam.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "Assam"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "telangana-rythu",
    "name": "Telangana Rythu Bandhu",
    "category": "State Scheme",
    "description": "Telangana's farmer investment support scheme providing upfront investment support for agriculture operations per acre per season.",
    "benefit": "₹10,000 per acre per season (kharif and rabi) as investment support for farmers",
    "applicationProcess": "Land records automatically used for beneficiary identification in Telangana. Farmers receive support directly for their registered land holdings.",
    "documents": [
      "Aadhaar Card",
      "Telangana land records (pattadar passbook)",
      "Bank account"
    ],
    "officialLink": "https://www.telangana.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "Telangana"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "punjab-attadal",
    "name": "Punjab Atta Dal Scheme",
    "category": "State Scheme",
    "description": "Punjab government provides subsidized wheat flour and pulses to poor families at highly subsidized rates.",
    "benefit": "Atta (wheat flour) at ₹2/kg and pulses at ₹30/kg to eligible BPL families in Punjab",
    "applicationProcess": "Available through ration depots in Punjab. Priority households with ration cards automatically eligible.",
    "documents": [
      "Aadhaar Card",
      "Punjab ration card",
      "Proof of residence"
    ],
    "officialLink": "https://punjab.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "Punjab"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "haryana-pension",
    "name": "Haryana Old Age Pension & Social Security",
    "category": "State Scheme",
    "description": "Haryana government's social security pension for elderly, widows, and disabled persons belonging to economically weaker families.",
    "benefit": "₹2,500 per month old age pension (60+), ₹3,000 per month (80+), similar rates for widow and disability pensions",
    "applicationProcess": "Apply through Haryana e-Seva portal or Antyodaya Saral portal. Age proof, income certificate, and category proof required.",
    "documents": [
      "Aadhaar Card",
      "Haryana residence proof",
      "Age proof",
      "Income certificate",
      "Bank account",
      "Category proof (if applicable)"
    ],
    "officialLink": "https://saral.haryana.gov.in",
    "eligibility": {
      "minAge": 60,
      "maxAge": null,
      "states": [
        "Haryana"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": true,
      "isWidow": false
    }
  },
  {
    "id": "jharkhand-pension",
    "name": "Jharkhand Mukhyamantri Sarvajan Pension Yojana",
    "category": "State Scheme",
    "description": "Universal pension scheme in Jharkhand providing monthly pension to all elderly, widows, and disabled persons above certain age thresholds.",
    "benefit": "₹1,000 per month for elderly (60+), widows (50+), and disabled persons (18+) in Jharkhand",
    "applicationProcess": "Apply through Jharkhand Social Welfare department or Jharkhand SARKAR portal. Aadhaar, age proof, and bank account required.",
    "documents": [
      "Aadhaar Card",
      "Jharkhand residence proof",
      "Age proof",
      "Bank account",
      "Category proof (widow/disabled certificate)"
    ],
    "officialLink": "https://www.jharkhand.gov.in",
    "eligibility": {
      "minAge": 60,
      "maxAge": null,
      "states": [
        "Jharkhand"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": true,
      "isWidow": false
    }
  },
  {
    "id": "chhattisgarh-kisan",
    "name": "Chhattisgarh Rajiv Gandhi Kisan Nyay Yojana",
    "category": "State Scheme",
    "description": "CG government provides price support to farmers by purchasing paddy at higher MSP and transferring the difference directly to farmers.",
    "benefit": "₹10,000 per acre per year input support to farmers (₹8,000 upfront + ₹2,000 at harvest)",
    "applicationProcess": "Land records used for identification in Chhattisgarh. Farmers registered with Agriculture Department receive benefits automatically.",
    "documents": [
      "Aadhaar Card",
      "CG land records",
      "Bank account"
    ],
    "officialLink": "https://cgstate.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "Chhattisgarh"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "delhi-old-age",
    "name": "Delhi Old Age Pension Scheme",
    "category": "State Scheme",
    "description": "Delhi government provides monthly pension to elderly, widows, and disabled residents of Delhi belonging to economically weaker sections.",
    "benefit": "₹2,000 per month for seniors (60+), widows (18+), and disabled persons in Delhi",
    "applicationProcess": "Apply through Delhi e-District portal or Delhi Social Welfare department. Age proof, income certificate, and Delhi residence proof required.",
    "documents": [
      "Aadhaar Card",
      "Delhi residence proof",
      "Age proof",
      "Income certificate",
      "Bank account",
      "Category proof"
    ],
    "officialLink": "https://edistrict.delhigovt.nic.in",
    "eligibility": {
      "minAge": 60,
      "maxAge": null,
      "states": [
        "Delhi"
      ],
      "maxAnnualIncome": 100000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": true,
      "isWidow": false
    }
  },
  {
    "id": "uk-pension",
    "name": "Uttarakhand Old Age & Social Security Pension",
    "category": "State Scheme",
    "description": "Uttarakhand government's social security pension for elderly, widows, and disabled persons in the state.",
    "benefit": "₹1,200 per month for elderly (60+), ₹1,800 for 80+, similar rates for widow and disability pensions",
    "applicationProcess": "Apply through Uttarakhand e-District portal or Social Welfare office. Age proof, income certificate, and state residence proof required.",
    "documents": [
      "Aadhaar Card",
      "Uttarakhand residence proof",
      "Age proof",
      "Income certificate",
      "Bank account"
    ],
    "officialLink": "https://uk.gov.in",
    "eligibility": {
      "minAge": 60,
      "maxAge": null,
      "states": [
        "Uttarakhand"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": true,
      "isWidow": false
    }
  },
  {
    "id": "hp-pension",
    "name": "Himachal Pradesh Social Security Pension",
    "category": "State Scheme",
    "description": "Himachal government provides monthly social security pension to elderly, widows, disabled, and destitute persons in the state.",
    "benefit": "₹1,500 per month for elderly (70+), ₹1,000 for 65-69, widow pension ₹1,000, disability pension ₹1,500",
    "applicationProcess": "Apply through HP e-District portal or Social Justice and Empowerment department in Himachal. Age proof, income certificate required.",
    "documents": [
      "Aadhaar Card",
      "HP residence proof",
      "Age proof",
      "Income certificate",
      "Bank account",
      "Category proof"
    ],
    "officialLink": "https://himachal.gov.in",
    "eligibility": {
      "minAge": 65,
      "maxAge": null,
      "states": [
        "Himachal Pradesh"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": true,
      "isWidow": false
    }
  },
  {
    "id": "jk-pension",
    "name": "Jammu & Kashmir Social Security Pension",
    "category": "State Scheme",
    "description": "J&K government provides pension to elderly, widows, and disabled persons in the union territory under integrated social security scheme.",
    "benefit": "₹1,000 per month for elderly (60+), widows, and disabled persons in Jammu & Kashmir",
    "applicationProcess": "Apply through J&K Social Welfare department or e-Unnat portal. Age proof, income certificate, and J&K residence proof required.",
    "documents": [
      "Aadhaar Card",
      "J&K residence proof",
      "Age proof",
      "Income certificate",
      "Bank account"
    ],
    "officialLink": "https://www.jk.gov.in",
    "eligibility": {
      "minAge": 60,
      "maxAge": null,
      "states": [
        "Jammu and Kashmir"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": true,
      "isWidow": false
    }
  },
  {
    "id": "goa-pension",
    "name": "Goa Dayanand Social Security Scheme",
    "category": "State Scheme",
    "description": "Goa government's comprehensive social security scheme providing pension to elderly, widows, disabled, and destitute women.",
    "benefit": "₹2,000 per month for elderly (60+), ₹2,500 for 80+, widow/disabled pension ₹2,000 per month",
    "applicationProcess": "Apply through Goa Social Welfare department or e-District portal. Age proof, income certificate, and Goa residence proof required.",
    "documents": [
      "Aadhaar Card",
      "Goa residence proof",
      "Age proof",
      "Income certificate",
      "Bank account",
      "Category proof"
    ],
    "officialLink": "https://www.goa.gov.in",
    "eligibility": {
      "minAge": 60,
      "maxAge": null,
      "states": [
        "Goa"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": true,
      "isWidow": false
    }
  },
  {
    "id": "punjab-pension",
    "name": "Punjab Old Age Pension (Atta Dal Scheme)",
    "category": "State Scheme",
    "description": "Punjab government's social security pension for senior citizens, widows, and disabled persons from marginalised sections.",
    "benefit": "₹1,500 per month for elderly (65+), widow pension ₹1,000, disability pension ₹1,500 in Punjab",
    "applicationProcess": "Apply through nearest SDM office or Punjab e-Seva portal in Punjab. Age proof, income certificate, and residence proof required.",
    "documents": [
      "Aadhaar Card",
      "Punjab residence proof",
      "Age proof",
      "Income certificate",
      "Bank account",
      "Category certificate"
    ],
    "officialLink": "https://punjab.gov.in",
    "eligibility": {
      "minAge": 65,
      "maxAge": null,
      "states": [
        "Punjab"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": true,
      "isWidow": false
    }
  },
  {
    "id": "delhi-marriage",
    "name": "Delhi Mahila Samman Yojana",
    "category": "State Scheme",
    "description": "Delhi government provides financial assistance to women from poor families for marriage of their daughters or for education/training.",
    "benefit": "₹1,000 per month financial assistance for women aged 18+ years in Delhi with family income below ₹3 lakh",
    "applicationProcess": "Apply through Delhi WCD department or e-District portal. Aadhaar, income certificate, and Delhi residence proof required.",
    "documents": [
      "Aadhaar Card",
      "Delhi residence proof",
      "Income certificate",
      "Bank account"
    ],
    "officialLink": "https://wcd.delhigovt.nic.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "Delhi"
      ],
      "maxAnnualIncome": 300000,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "wb-rupa",
    "name": "West Bengal Rupashree Prakalpa",
    "category": "State Scheme",
    "description": "West Bengal government provides one-time financial assistance to families for marriage expenses of adult women from poor families.",
    "benefit": "One-time grant of ₹25,000 for marriage of adult women from economically weaker families in West Bengal",
    "applicationProcess": "Apply through WB Rupashree portal or block office in West Bengal. Bride's Aadhaar, income certificate, and age proof required.",
    "documents": [
      "Aadhaar Card",
      "WB residence proof",
      "Income certificate",
      "Age proof (18+)",
      "Bank account"
    ],
    "officialLink": "https://www.wb.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "West Bengal"
      ],
      "maxAnnualIncome": 50000,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "bihar-kisan",
    "name": "Bihar Krishi Roadmap / State Agriculture Subsidy",
    "category": "State Scheme",
    "description": "Bihar government provides various subsidies and support to farmers for agricultural inputs, machinery, and irrigation.",
    "benefit": "Subsidy up to 50% on agricultural machinery, quality seeds, and irrigation equipment for Bihar farmers",
    "applicationProcess": "Apply through Bihar agriculture department or nearest block agriculture office in Bihar. Land records and Aadhaar required.",
    "documents": [
      "Aadhaar Card",
      "Bihar land records",
      "Bank account"
    ],
    "officialLink": "https://krishi.bihar.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "Bihar"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "mp-sambal-students",
    "name": "Madhya Pradesh Medhavi Chhatra Yojana",
    "category": "State Scheme",
    "description": "MP government provides free coaching and financial support to meritorious students from poor families for competitive exam preparation.",
    "benefit": "Free coaching for IIT-JEE, NEET, UPSC, CAT etc. with monthly stipend ₹2,500 and hostel facility for MP students",
    "applicationProcess": "Apply through MP Sambal portal or MP Higher Education department. Merit-based selection through state-level exam.",
    "documents": [
      "Aadhaar Card",
      "MP domicile",
      "Income certificate",
      "Previous marksheets",
      "Caste certificate"
    ],
    "officialLink": "https://sambal.mp.gov.in",
    "eligibility": {
      "minAge": 16,
      "maxAge": 25,
      "states": [
        "Madhya Pradesh"
      ],
      "maxAnnualIncome": 600000,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "assam-atul",
    "name": "Assam Atal Amrit Abhiyan (Health Insurance)",
    "category": "State Scheme",
    "description": "Assam government's health insurance scheme providing cashless treatment up to ₹2 lakh for listed diseases and surgeries.",
    "benefit": "Cashless treatment up to ₹2 lakh per year for critical illnesses at empanelled hospitals in Assam",
    "applicationProcess": "Apply through Atal Amrit Abhiyan portal or nearest Assam government hospital. Aadhaar-based family registration.",
    "documents": [
      "Aadhaar Card",
      "Assam residence proof",
      "Family details",
      "Bank account"
    ],
    "officialLink": "https://atalamrit.assam.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "Assam"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "tn-marriage",
    "name": "Tamil Nadu Moovalur Ramamirtham Ammaiyar Marriage Assistance Scheme",
    "category": "State Scheme",
    "description": "TN government provides financial assistance for marriage of women from poor families (SC/ST/OBC/EBC).",
    "benefit": "₹25,000 for inter-caste marriage, ₹20,000 for same-caste marriage of eligible women in Tamil Nadu",
    "applicationProcess": "Apply through TN e-Sevai portal or district social welfare office in Tamil Nadu. Income certificate, community certificate, and age proof required.",
    "documents": [
      "Aadhaar Card",
      "TN residence proof",
      "Income certificate",
      "Community certificate",
      "Age proof",
      "Bank account"
    ],
    "officialLink": "https://www.tn.gov.in/scheme",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "Tamil Nadu"
      ],
      "maxAnnualIncome": 50000,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": true,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-annadata",
    "name": "PM Annadata Aay Sanrakshan Abhiyan",
    "category": "Agriculture",
    "description": "Ensures farmers receive MSP (Minimum Support Price) for their produce through government procurement at support prices.",
    "benefit": "Assured MSP for 23 notified crops with procurement through government agencies",
    "applicationProcess": "Register on e-NAM portal or at nearest APMC mandi. Farmers can sell produce at MSP through government procurement centres.",
    "documents": [
      "Aadhaar Card",
      "Land records",
      "Bank account"
    ],
    "officialLink": "https://www.enam.gov.in",
    "eligibility": {
      "minAge": 18,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [
        "farmer"
      ],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": true,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "nps-vatsalya",
    "name": "NPS Vatsalya (Pension for Minors)",
    "category": "Pension",
    "description": "A pension scheme for minor children where parents/guardians can contribute on their behalf, convertible to regular NPS at adulthood.",
    "benefit": "Long-term retirement savings for minors with NPS returns, minimum contribution ₹1,000 per year",
    "applicationProcess": "Open NPS Vatsalya account through any bank/PO or eNPS portal. Guardian and minor Aadhaar required.",
    "documents": [
      "Aadhaar Card (minor + guardian)",
      "Birth certificate",
      "Guardian's bank account",
      "Guardian's PAN"
    ],
    "officialLink": "https://www.npscra.nsdl.co.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": 18,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "pm-young-scientist",
    "name": "PM Young Scientist Scheme (Vigyan Jyoti)",
    "category": "Education",
    "description": "Encourages meritorious girl students in classes 9-12 to pursue higher education and careers in science and technology.",
    "benefit": "Free summer camps, mentoring by scientists, exposure visits to research institutions, and career guidance for girls in STEM",
    "applicationProcess": "Apply through Vigyan Jyoti portal. Selection through school recommendation and merit in class 9/10 board exams.",
    "documents": [
      "Aadhaar Card",
      "School bonafide",
      "Previous marksheets",
      "Income certificate"
    ],
    "officialLink": "https://vigyanjyoti.dst.gov.in",
    "eligibility": {
      "minAge": 14,
      "maxAge": 18,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "female"
      ],
      "isWomen": true,
      "isDisabled": false,
      "isBPL": false,
      "isRural": false,
      "isStudent": true,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  },
  {
    "id": "udid",
    "name": "Unique Disability ID (UDID) Scheme",
    "category": "Social Welfare",
    "description": "Creates a national database of persons with disabilities and issues a unique disability identity card and smart card.",
    "benefit": "UDID card for availing all government benefits, schemes, and concessions for persons with disabilities",
    "applicationProcess": "Apply through UDID portal or nearest District Disability Rehabilitation Centre. Disability certificate from government hospital required.",
    "documents": [
      "Aadhaar Card",
      "Disability certificate",
      "Proof of residence",
      "Passport size photo"
    ],
    "officialLink": "https://www.swavlambancard.gov.in",
    "eligibility": {
      "minAge": 0,
      "maxAge": null,
      "states": [
        "All"
      ],
      "maxAnnualIncome": null,
      "occupations": [],
      "genders": [
        "male",
        "female"
      ],
      "isWomen": false,
      "isDisabled": true,
      "isBPL": false,
      "isRural": false,
      "isStudent": false,
      "isFarmer": false,
      "isSenior": false,
      "isWidow": false
    }
  }
];

function matchSchemes(profile) {
  const scored = SCHEMES.map(scheme => {
    const el = scheme.eligibility;
    let score = 0, reasons = [], mismatches = [];
    if (el.minAge !== null && profile.age < el.minAge) mismatches.push('age');
    else if (el.minAge !== null && profile.age >= el.minAge) { score += 10; reasons.push('age'); }
    if (el.maxAge !== null && profile.age > el.maxAge) mismatches.push('age max');
    else if (el.maxAge !== null && profile.age <= el.maxAge) { score += 10; reasons.push('age max'); }
    const stateMatch = el.states.includes('All') || el.states.some(s => profile.state.toLowerCase().includes(s.toLowerCase()));
    if (stateMatch) { score += 15; reasons.push('state'); } else mismatches.push('state');
    if (el.maxAnnualIncome !== null) {
      if (profile.income <= el.maxAnnualIncome) { score += 15; reasons.push('income'); } else mismatches.push('income');
    } else score += 5;
    if (el.occupations.length > 0) {
      const occMatch = el.occupations.some(o => profile.occupation.toLowerCase().includes(o.toLowerCase()) || o.toLowerCase().includes(profile.occupation.toLowerCase()));
      if (occMatch) { score += 20; reasons.push('occupation'); } else mismatches.push('occupation');
    } else score += 10;
    if (el.genders.some(g => g === profile.gender)) { score += 5; reasons.push('gender'); } else mismatches.push('gender');
    if (el.isWomen && profile.gender === 'female') score += 10;
    if (el.isBPL && profile.income < 60000) score += 10;
    if (el.isSenior && profile.age >= 60) score += 10;
    if (el.isStudent && profile.occupation === 'student') score += 15;
    if (el.isFarmer && profile.occupation === 'farmer') score += 15;
    const needMap = { education: ['Education'], health: ['Health', 'Insurance'], business: ['Business'], farming: ['Agriculture'], housing: ['Housing'], pension: ['Pension', 'Social Welfare'], employment: ['Employment'] };
    if ((needMap[profile.need] || []).some(cat => scheme.category.includes(cat))) { score += 10; reasons.push('need'); }
    return { scheme, score, eligible: mismatches.length === 0, reasons, mismatches };
  });
  scored.sort((a, b) => { if (a.eligible !== b.eligible) return a.eligible ? -1 : 1; return b.score - a.score; });
  const matched = scored.filter(s => s.eligible);
  const maybe = scored.filter(s => !s.eligible).slice(0, 5);
  return { matched: matched.slice(0, 20), maybe, totalSchemes: SCHEMES.length, counts: { matched: matched.length, maybe: maybe.length } };
}