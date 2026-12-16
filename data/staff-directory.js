"use strict";

const staffDirectory = [
  {
    "slug": "abdul-ghani",
    "name": "Abdul Gani Dahman",
    "role": "Licensed Clinical Social Worker",
    "gender": "Male",
    "image": "assets/portraits/abdul-ghani.webp",
    "source": "https://khalilcenter.com/staff/abdul-ghani",
    "locations": [
      "Bay Area",
      "Remote"
    ],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [
      "Individual therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Life transitions",
      "Addiction"
    ]
  },
  {
    "slug": "abdullah-ansari1",
    "name": "Abdullah Ansari",
    "role": "Director of Development",
    "gender": "Male",
    "image": "assets/portraits/abdullah-ansari1.webp",
    "source": "https://khalilcenter.com/staff/abdullah-ansari1",
    "locations": [],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "abeer-shahid",
    "name": "Abeer Shahid",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": "assets/portraits/abeer-shahid.webp",
    "source": "https://khalilcenter.com/staff/abeer-shahid",
    "locations": [
      "Chicagoland"
    ],
    "languages": [
      "English",
      "Urdu",
      "Hindi"
    ],
    "care": [],
    "focus": [
      "Anxiety",
      "Depression",
      "Life transitions",
      "Addiction"
    ]
  },
  {
    "slug": "amal-sheikhaden",
    "name": "Amal Sheikhaden",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": null,
    "source": "https://khalilcenter.com/staff/amal-sheikhaden",
    "locations": [
      "Remote"
    ],
    "languages": [
      "English"
    ],
    "care": [],
    "focus": [
      "Anxiety"
    ]
  },
  {
    "slug": "asma-maghribi",
    "name": "Asma Maghribi",
    "role": "Intern",
    "gender": "Female",
    "image": "assets/portraits/asma-maghribi.webp",
    "source": "https://khalilcenter.com/staff/asma-maghribi",
    "locations": [
      "Chicagoland"
    ],
    "languages": [
      "English",
      "Urdu"
    ],
    "care": [],
    "focus": []
  },
  {
    "slug": "aysegul-tozal",
    "name": "Aysegul Tozal",
    "role": "Graduate Practicum Intern",
    "gender": "Female",
    "image": "assets/portraits/aysegul-tozal.webp",
    "source": "https://khalilcenter.com/staff/aysegul-tozal",
    "locations": [
      "Türkiye"
    ],
    "languages": [
      "English"
    ],
    "care": [],
    "focus": [
      "Anxiety",
      "Depression"
    ]
  },
  {
    "slug": "ayya-elzarka",
    "name": "Ayya Elzarka",
    "role": "Associate Social Worker (ASW)",
    "gender": "Female",
    "image": "assets/portraits/ayya-elzarka.webp",
    "source": "https://khalilcenter.com/staff/ayya-elzarka",
    "locations": [
      "Bay Area"
    ],
    "languages": [
      "English",
      "Urdu"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "Life transitions"
    ]
  },
  {
    "slug": "brandon-rokowski",
    "name": "Brandon Rakowski",
    "role": "Psychotherapist",
    "gender": "Male",
    "image": "assets/portraits/brandon-rokowski.webp",
    "source": "https://khalilcenter.com/staff/brandon-rokowski",
    "locations": [
      "New York"
    ],
    "languages": [
      "English",
      "Arabic",
      "Turkish (intermediate)"
    ],
    "care": [
      "Individual therapy",
      "Family therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Addiction",
      "Life transitions",
      "Grief and loss",
      "Spiritual development",
      "Adolescent and young adult concerns"
    ],
    "summary": "Supports adolescents and adults with mood, addiction, life transitions, and questions of faith and identity.",
    "bio": "Brandon holds a master’s degree in clinical mental health counseling. Alongside his clinical work, he researches care for opioid use disorder and has studied Islamic sciences at Al Maqasid Seminary and in Ankara. His work with adolescents and families includes school stress, identity development, and faith-related concerns.",
    "people": [
      "Adolescents",
      "Adults"
    ]
  },
  {
    "slug": "cody-sana-qureshi",
    "name": "Cody Sana Qureshi",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": "assets/portraits/cody-sana-qureshi.webp",
    "source": "https://khalilcenter.com/staff/cody-sana-qureshi",
    "locations": [
      "Bay Area"
    ],
    "languages": [
      "English"
    ],
    "care": [
      "Premarital coaching",
      "Individual therapy",
      "Client-Center Therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Life transitions",
      "OCD",
      "Premarital Coaching"
    ]
  },
  {
    "slug": "deema-bakleh",
    "name": "Deema Bakleh",
    "role": "Psychotherapist & Licensed Professional Counselor (LPC)",
    "gender": "Female",
    "image": "assets/portraits/deema-bakleh.webp",
    "source": "https://khalilcenter.com/staff/deema-bakleh",
    "locations": [],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [],
    "focus": [
      "OCD",
      "Anxiety",
      "Depression"
    ]
  },
  {
    "slug": "dr-dilek-mccombs",
    "name": "Dr. Dilek McCombs",
    "role": "Licensed Clinical Psychologist",
    "gender": "Female",
    "image": "assets/portraits/dr-dilek-mccombs.webp",
    "source": "https://khalilcenter.com/staff/dr-dilek-mccombs",
    "locations": [
      "Chicagoland"
    ],
    "languages": [
      "English",
      "Turkish"
    ],
    "care": [],
    "focus": []
  },
  {
    "slug": "dr-fahad-khan",
    "name": "Dr. Fahad Khan",
    "role": "Deputy & Clinical Director (National)",
    "gender": "Male",
    "image": "assets/portraits/dr-fahad-khan.webp",
    "source": "https://khalilcenter.com/staff/dr-fahad-khan",
    "locations": [
      "Chicagoland"
    ],
    "languages": [
      "English",
      "Urdu",
      "Punjabi",
      "Hindi"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy",
      "Psychological assessment"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "OCD",
      "Life transitions",
      "Spiritual development"
    ]
  },
  {
    "slug": "farhad-syed-1",
    "name": "Dr. Farhad Syed",
    "role": "Clinical psychologist",
    "gender": "Male",
    "image": "assets/portraits/farhad-syed-1.webp",
    "source": "https://khalilcenter.com/staff/farhad-syed-1",
    "locations": [
      "New York"
    ],
    "languages": [
      "English"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy",
      "Psychological assessment"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "OCD",
      "Personality disorders",
      "Life transitions",
      "Relationship concerns",
      "Spiritual development",
      "Self-esteem"
    ],
    "summary": "Integrates Islamic psychology with emotion-focused and psychodynamic approaches to therapy.",
    "bio": "Farhad holds a Psy.D. in clinical psychology and directs Khalil Center’s New York branch. He completed a university mental health fellowship at Yale focused on Muslim students and has training in Traditional Islamically Integrated Psychotherapy, emotion-focused therapy, and psychodynamic psychotherapy.",
    "people": [
      "Adolescents",
      "Adults"
    ]
  },
  {
    "slug": "dr-hooman-keshavarzi",
    "name": "Dr. Hooman Keshavarzi",
    "role": "Executive Director/Founder",
    "gender": "Male",
    "image": "assets/portraits/dr-hooman-keshavarzi.webp",
    "source": "https://khalilcenter.com/staff/dr-hooman-keshavarzi",
    "locations": [
      "Chicagoland"
    ],
    "languages": [
      "English",
      "Turkish",
      "Azerbaijani"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy",
      "Psychological assessment"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "OCD",
      "Life transitions",
      "Spiritual development"
    ]
  },
  {
    "slug": "dr-khalid-elzamzamy",
    "name": "Dr. Khalid Elzamzamy",
    "role": "Research Faculty",
    "gender": "Male",
    "image": "assets/portraits/dr-khalid-elzamzamy.webp",
    "source": "https://khalilcenter.com/staff/dr-khalid-elzamzamy",
    "locations": [],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "dr-muheeb-giwa",
    "name": "Dr. Muheeb Giwa",
    "role": "Assistant Clinical Director, Psychotherapist",
    "gender": "Male",
    "image": "assets/portraits/dr-muheeb-giwa.webp",
    "source": "https://khalilcenter.com/staff/dr-muheeb-giwa",
    "locations": [
      "Chicagoland"
    ],
    "languages": [
      "English"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Neuropsychological"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "Life transitions",
      "Spiritual development",
      "Health Related Stressors",
      "Geriatric concerns",
      "Anger management"
    ]
  },
  {
    "slug": "samar-harfi-ma-psy-d",
    "name": "Dr. Samar Harfi",
    "role": "Psychologist",
    "gender": "Female",
    "image": "assets/portraits/samar-harfi-ma-psy-d.webp",
    "source": "https://khalilcenter.com/staff/samar-harfi-ma-psy-d",
    "locations": [
      "Chicagoland"
    ],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [],
    "focus": []
  },
  {
    "slug": "sarah-syed-psy-d",
    "name": "Dr. Sarah Syed",
    "role": "Psychologist & Clinical Training Director",
    "gender": "Female",
    "image": "assets/portraits/sarah-syed-psy-d.webp",
    "source": "https://khalilcenter.com/staff/sarah-syed-psy-d",
    "locations": [
      "Chicagoland"
    ],
    "languages": [
      "English",
      "Urdu",
      "Hindi"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Life transitions",
      "Anger management",
      "Domestic violence"
    ]
  },
  {
    "slug": "enes-kaban",
    "name": "Enes Kaban",
    "role": "Psychologist",
    "gender": "Male",
    "image": "assets/portraits/enes-kaban.webp",
    "source": "https://khalilcenter.com/staff/enes-kaban",
    "locations": [
      "Remote"
    ],
    "languages": [
      "English",
      "Turkish"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "OCD",
      "Dissociative identity disorder",
      "Social anxiety"
    ]
  },
  {
    "slug": "esra-altinisik",
    "name": "Esra Altınışık",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": null,
    "source": "https://khalilcenter.com/staff/esra-altinisik",
    "locations": [
      "Türkiye"
    ],
    "languages": [
      "English",
      "Turkish"
    ],
    "care": [
      "Individual therapy"
    ],
    "focus": [
      "Trauma",
      "Addiction",
      "Depression"
    ]
  },
  {
    "slug": "faiza-ghafoor-1",
    "name": "Faiza Ghafoor",
    "role": "Director of Community Engagement & Partnerships - Bay Area",
    "gender": "Female",
    "image": "assets/portraits/faiza-ghafoor-1.webp",
    "source": "https://khalilcenter.com/staff/faiza-ghafoor-1",
    "locations": [
      "Bay Area"
    ],
    "languages": [
      "Urdu",
      "Punjabi",
      "English"
    ],
    "care": [],
    "focus": []
  },
  {
    "slug": "fatima-baig",
    "name": "Fatima Baig",
    "role": "Administrator",
    "gender": "Female",
    "image": "assets/portraits/fatima-baig.webp",
    "source": "https://khalilcenter.com/staff/fatima-baig",
    "locations": [
      "Toronto"
    ],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "fatima-qureshi",
    "name": "Fatima Qureshi",
    "role": "Registered Psychotherapist (Qualifying)",
    "gender": "Female",
    "image": null,
    "source": "https://khalilcenter.com/staff/fatima-qureshi",
    "locations": [
      "Toronto"
    ],
    "languages": [
      "English",
      "Urdu"
    ],
    "care": [
      "Couples therapy",
      "Narrative Story-Telling",
      "Trauma Informed Therapy",
      "Dialectical Behavioral Therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "Spiritual development",
      "PTSD"
    ]
  },
  {
    "slug": "fatima-wahab",
    "name": "Fatima Wahab",
    "role": "Associate Marriage & Family Therapist *Not Accepting New Clients",
    "gender": "Female",
    "image": "assets/portraits/fatima-wahab.webp",
    "source": "https://khalilcenter.com/staff/fatima-wahab",
    "locations": [
      "Los Angeles"
    ],
    "languages": [
      "English"
    ],
    "care": [
      "Premarital coaching",
      "Individual therapy",
      "Couples therapy",
      "Family therapy"
    ],
    "focus": [
      "Spiritual development",
      "Premarital Coaching"
    ]
  },
  {
    "slug": "fiaz-zubair-syed",
    "name": "Fiaz Zubair Syed",
    "role": "Licensed Clinical Social Worker",
    "gender": "Male",
    "image": "assets/portraits/fiaz-zubair-syed.webp",
    "source": "https://khalilcenter.com/staff/fiaz-zubair-syed",
    "locations": [
      "Los Angeles"
    ],
    "languages": [
      "English"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "Life transitions",
      "Adolescents",
      "Addiction"
    ]
  },
  {
    "slug": "halimah-esa",
    "name": "Halimah Esa",
    "role": "Clinical mental health counseling intern",
    "gender": "Female",
    "image": null,
    "source": "https://khalilcenter.com/staff/halimah-esa",
    "locations": [
      "New York"
    ],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [],
    "focus": [
      "Anxiety",
      "Depression",
      "Life transitions",
      "Trauma",
      "Personal development",
      "Adjustment concerns",
      "Domestic violence survivors"
    ],
    "summary": "Focuses on culturally responsive support for life transitions, mood, and trauma.",
    "bio": "Halimah is a graduate student in clinical mental health counseling at the College of Staten Island. Her internship at Khalil Center reflects her interest in reducing stigma and improving access to culturally responsive care for underserved communities.",
    "people": []
  },
  {
    "slug": "heba-el-haddad-ms-clinical-psychology",
    "name": "Heba El-Haddad",
    "role": "Clinical Education and Training Director",
    "gender": "Female",
    "image": "assets/portraits/heba-el-haddad-ms-clinical-psychology.webp",
    "source": "https://khalilcenter.com/staff/heba-el-haddad-ms-clinical-psychology",
    "locations": [
      "Bay Area"
    ],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [
      "Individual therapy"
    ],
    "focus": [
      "Adolescents"
    ]
  },
  {
    "slug": "humera-sheikh",
    "name": "Humera Sheikh",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": "assets/portraits/humera-sheikh.webp",
    "source": "https://khalilcenter.com/staff/humera-sheikh",
    "locations": [
      "Los Angeles"
    ],
    "languages": [
      "English",
      "Punjabi"
    ],
    "care": [
      "Group therapy",
      "CBT",
      "Problem Solving/Solution-Focused Therapy",
      "Restorative Practices"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Addiction",
      "Schizophrenia",
      "Bipolar disorders"
    ]
  },
  {
    "slug": "kareema-abdallah",
    "name": "Kareema Abdallah",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": "assets/portraits/kareema-abdallah.webp",
    "source": "https://khalilcenter.com/staff/kareema-abdallah",
    "locations": [
      "Chicagoland"
    ],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [
      "Individual therapy",
      "Group therapy"
    ],
    "focus": [
      "Depression",
      "Trauma",
      "Addiction",
      "Domestic violence"
    ]
  },
  {
    "slug": "kosar-homani",
    "name": "Kosar Homami",
    "role": "Intern",
    "gender": "Female",
    "image": "assets/portraits/kosar-homani.webp",
    "source": "https://khalilcenter.com/staff/kosar-homani",
    "locations": [
      "Bay Area"
    ],
    "languages": [
      "English"
    ],
    "care": [
      "Individual therapy"
    ],
    "focus": [
      "Anxiety",
      "Attachment"
    ]
  },
  {
    "slug": "layan-abdelhadi",
    "name": "Layan Abdelhadi",
    "role": "Pre-Doctoral intern",
    "gender": "Female",
    "image": "assets/portraits/layan-abdelhadi.webp",
    "source": "https://khalilcenter.com/staff/layan-abdelhadi",
    "locations": [],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [
      "Individual therapy",
      "Family therapy",
      "Group therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Life transitions"
    ]
  },
  {
    "slug": "leenael-gammal",
    "name": "Leena El-Gammal",
    "role": "Social work intern",
    "gender": "Female",
    "image": "assets/portraits/leenael-gammal.webp",
    "source": "https://khalilcenter.com/staff/leenael-gammal",
    "locations": [
      "Lombard",
      "New York"
    ],
    "languages": [
      "English",
      "Arabic",
      "Spanish",
      "Turkish"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Life transitions",
      "Spiritual development",
      "Self-esteem",
      "Adjustment concerns"
    ],
    "summary": "Uses a strengths-based approach that considers culture, relationships, and identity.",
    "bio": "Leena is a Columbia School of Social Work student and MSW intern. Her approach looks at the ways culture, relationships, and surroundings shape a person’s experience. She is particularly interested in acculturation stress and barriers to care faced by immigrant communities.",
    "people": [
      "Adolescents",
      "Adults"
    ]
  },
  {
    "slug": "mahmud-azad",
    "name": "Mahmud Azad",
    "role": "Ramadan Marketing & Outreach Fellow",
    "gender": "Male",
    "image": "assets/portraits/mahmud-azad.webp",
    "source": "https://khalilcenter.com/staff/mahmud-azad",
    "locations": [],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "maria-habeeb",
    "name": "Maria Habeeb",
    "role": "Billing Manager",
    "gender": "Female",
    "image": "assets/portraits/maria-habeeb.webp",
    "source": "https://khalilcenter.com/staff/maria-habeeb",
    "locations": [
      "Chicagoland"
    ],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "mawlana-bilal-ali-ansari",
    "name": "Mawlana Bilal Ali Ansari",
    "role": "Board president",
    "gender": "Male",
    "image": "assets/portraits/mawlana-bilal-ali-ansari.webp",
    "source": "https://khalilcenter.com/staff/mawlana-bilal-ali-ansari",
    "locations": [],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "mohammed-elfiki",
    "name": "Mohammed ElFiki",
    "role": "Psychotherapist",
    "gender": "Male",
    "image": "assets/portraits/mohammed-elfiki.webp",
    "source": "https://khalilcenter.com/staff/mohammed-elfiki",
    "locations": [
      "New York"
    ],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "OCD",
      "Relationship concerns",
      "Stress-related disorders",
      "Somatic symptoms",
      "Sexual concerns",
      "School and workplace concerns",
      "Addiction"
    ],
    "summary": "Brings a collaborative, spiritually integrated approach to individual, couples, and family therapy.",
    "bio": "Mohammed holds a master’s degree in marriage and family therapy from Syracuse University and a bachelor’s degree in Islamic studies from Al-Azhar University. His profile describes systems-based and Islamically integrated work and notes that he is working toward full MFT licensure under Dr. Fahad Khan’s supervision.",
    "people": [
      "Adolescents",
      "Adults"
    ]
  },
  {
    "slug": "munsif-mubarak",
    "name": "Munsif Mubarak",
    "role": "Director of Community Relations (Toronto), Clinical Psychotherapist",
    "gender": "Male",
    "image": "assets/portraits/munsif-mubarak.webp",
    "source": "https://khalilcenter.com/staff/munsif-mubarak",
    "locations": [
      "Toronto"
    ],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "musa-sugapong",
    "name": "Musa Sugapong",
    "role": "Religious Consultant",
    "gender": "Male",
    "image": "assets/portraits/musa-sugapong.webp",
    "source": "https://khalilcenter.com/staff/musa-sugapong",
    "locations": [
      "Remote"
    ],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "nabia-hosy-nasimi",
    "name": "Nabia Hosy Nasimi",
    "role": "Associate Marriage & Family Therapist (AMFT)",
    "gender": "Female",
    "image": "assets/portraits/nabia-hosy-nasimi.webp",
    "source": "https://khalilcenter.com/staff/nabia-hosy-nasimi",
    "locations": [
      "Bay Area"
    ],
    "languages": [
      "English",
      "Urdu",
      "Farsi",
      "Hindi"
    ],
    "care": [],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "OCD",
      "Life transitions"
    ]
  },
  {
    "slug": "nadia-malik",
    "name": "Nadia Malik",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": "assets/portraits/nadia-malik.webp",
    "source": "https://khalilcenter.com/staff/nadia-malik",
    "locations": [],
    "languages": [
      "English",
      "Urdu"
    ],
    "care": [],
    "focus": [
      "Anxiety",
      "Depression",
      "Schizophrenia",
      "Bipolar disorders"
    ]
  },
  {
    "slug": "naveed-bajwa",
    "name": "Naveed Bajwa",
    "role": "Psychotherapist",
    "gender": "Male",
    "image": null,
    "source": "https://khalilcenter.com/staff/naveed-bajwa",
    "locations": [
      "Remote"
    ],
    "languages": [
      "English",
      "Urdu",
      "Punjabi"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "OCD",
      "Spiritual development",
      "Addiction",
      "Schizophrenia",
      "PTSD",
      "Autism"
    ]
  },
  {
    "slug": "nursel-hussain",
    "name": "Nursel Hussain",
    "role": "Therapist",
    "gender": "Female",
    "image": "assets/portraits/nursel-hussain.webp",
    "source": "https://khalilcenter.com/staff/nursel-hussain",
    "locations": [
      "Los Angeles"
    ],
    "languages": [
      "English"
    ],
    "care": [
      "Problem Solving/Solution-Focused Therapy",
      "Art Therapy"
    ],
    "focus": []
  },
  {
    "slug": "rabab-elkadi",
    "name": "Rabab Elkadi",
    "role": "Psychotherapist AMFT",
    "gender": "Female",
    "image": "assets/portraits/rabab-elkadi.webp",
    "source": "https://khalilcenter.com/staff/rabab-elkadi",
    "locations": [
      "Bay Area"
    ],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [
      "Individual therapy"
    ],
    "focus": [
      "Adolescents"
    ]
  },
  {
    "slug": "rabiah-dayala",
    "name": "Rabiah Dayala",
    "role": "Director of Operations",
    "gender": "Female",
    "image": null,
    "source": "https://khalilcenter.com/staff/rabiah-dayala",
    "locations": [
      "Chicagoland"
    ],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "rana-chawla",
    "name": "Rana Chawla",
    "role": "Psychotherapist (LMFT)",
    "gender": "Female",
    "image": "assets/portraits/rana-chawla.webp",
    "source": "https://khalilcenter.com/staff/rana-chawla",
    "locations": [
      "Bay Area"
    ],
    "languages": [
      "English"
    ],
    "care": [
      "Family therapy",
      "Couples therapy"
    ],
    "focus": []
  },
  {
    "slug": "sabreen-azhar",
    "name": "Sabreen Azhar",
    "role": "Operations Manager",
    "gender": "Female",
    "image": null,
    "source": "https://khalilcenter.com/staff/sabreen-azhar",
    "locations": [
      "Bay Area"
    ],
    "languages": [
      "English",
      "Urdu"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "Life transitions"
    ]
  },
  {
    "slug": "sadiyah-chauhan",
    "name": "Sadiyah Chauhan",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": null,
    "source": "https://khalilcenter.com/staff/sadiyah-chauhan",
    "locations": [
      "Toronto"
    ],
    "languages": [
      "English",
      "Urdu",
      "Gujarati"
    ],
    "care": [],
    "focus": []
  },
  {
    "slug": "sahar-najjar",
    "name": "Sahar Al-Najjar",
    "role": "Pre-Doctoral Advanced Extern",
    "gender": "Female",
    "image": "assets/portraits/sahar-najjar.webp",
    "source": "https://khalilcenter.com/staff/sahar-najjar",
    "locations": [],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Life transitions"
    ]
  },
  {
    "slug": "sajida-gangat",
    "name": "Sajida Gangat",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": null,
    "source": "https://khalilcenter.com/staff/sajida-gangat",
    "locations": [
      "Toronto"
    ],
    "languages": [
      "English",
      "Urdu",
      "Gujarati"
    ],
    "care": [],
    "focus": []
  },
  {
    "slug": "sangida-akter",
    "name": "Sangida Akter, M.A.",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": "assets/portraits/sangida-akter.webp",
    "source": "https://khalilcenter.com/staff/sangida-akter",
    "locations": [
      "New York"
    ],
    "languages": [
      "English",
      "Bengali"
    ],
    "care": [
      "Individual therapy",
      "Group therapy",
      "Psychological assessment"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "Life transitions",
      "Relationship concerns",
      "Academic and career stress",
      "Identity-related stress",
      "Justice-system-involved youth"
    ],
    "summary": "Works with teens and adults, drawing on humanistic, psychodynamic, and DBT approaches.",
    "bio": "Sangida is a counseling psychology doctoral candidate at the University of Maryland, College Park. Her experience spans crisis intervention, psychological assessment, and psychotherapy. She draws on humanistic, psychodynamic, multicultural, and interpersonal approaches as well as training in dialectical behavior therapy.",
    "people": [
      "Adolescents",
      "Adults"
    ]
  },
  {
    "slug": "sena-aycan",
    "name": "Sena Aycan",
    "role": "Research & Content Development Fellow",
    "gender": "Female",
    "image": "assets/portraits/sena-aycan.webp",
    "source": "https://khalilcenter.com/staff/sena-aycan",
    "locations": [],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "shireen-musleh",
    "name": "Shireen Musleh",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": "assets/portraits/shireen-musleh.webp",
    "source": "https://khalilcenter.com/staff/shireen-musleh",
    "locations": [
      "Chicagoland"
    ],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [
      "Premarital coaching",
      "Individual therapy",
      "Couples therapy",
      "Family therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "Life transitions",
      "Domestic violence",
      "Premarital Coaching"
    ]
  },
  {
    "slug": "suhail-mulla",
    "name": "Suhail Mulla",
    "role": "Director",
    "gender": "Male",
    "image": "assets/portraits/suhail-mulla.webp",
    "source": "https://khalilcenter.com/staff/suhail-mulla",
    "locations": [
      "Los Angeles"
    ],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [
      "Premarital coaching"
    ],
    "focus": [
      "Spiritual development",
      "Premarital Coaching"
    ]
  },
  {
    "slug": "sumayya-mehmood",
    "name": "Sumayya Mehmood",
    "role": "Social Worker/Therapist",
    "gender": "Female",
    "image": "assets/portraits/sumayya-mehmood.webp",
    "source": "https://khalilcenter.com/staff/sumayya-mehmood",
    "locations": [
      "Toronto"
    ],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "sumayyah-rawashdeh",
    "name": "Sumayyah Rawashdeh",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": "assets/portraits/sumayyah-rawashdeh.webp",
    "source": "https://khalilcenter.com/staff/sumayyah-rawashdeh",
    "locations": [
      "Bay Area"
    ],
    "languages": [
      "English",
      "Arabic"
    ],
    "care": [
      "Family therapy"
    ],
    "focus": [
      "Trauma",
      "Life transitions"
    ]
  },
  {
    "slug": "tamannah-harooni",
    "name": "Tamannah Harooni",
    "role": "Clinical Mental Health Psychotherapist",
    "gender": "Female",
    "image": "assets/portraits/tamannah-harooni.webp",
    "source": "https://khalilcenter.com/staff/tamannah-harooni",
    "locations": [
      "Los Angeles"
    ],
    "languages": [
      "English",
      "Urdu",
      "Punjabi",
      "Hindi",
      "Bengali"
    ],
    "care": [
      "Couples therapy",
      "Premarital coaching",
      "Trauma Informed Therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Trauma",
      "Spiritual development",
      "Premarital Coaching",
      "Pornography addiction",
      "Life transitions"
    ]
  },
  {
    "slug": "tayaba-fatima",
    "name": "Tayaba Fatima",
    "role": "Graduate Intern",
    "gender": "Female",
    "image": "assets/portraits/tayaba-fatima.webp",
    "source": "https://khalilcenter.com/staff/tayaba-fatima",
    "locations": [],
    "languages": [
      "English",
      "Urdu"
    ],
    "care": [
      "Family therapy"
    ],
    "focus": [
      "Life transitions",
      "Anxiety",
      "Depression"
    ]
  },
  {
    "slug": "unaiza-malik",
    "name": "Unaiza Malik",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": "assets/portraits/unaiza-malik.webp",
    "source": "https://khalilcenter.com/staff/unaiza-malik",
    "locations": [
      "Remote"
    ],
    "languages": [
      "English",
      "Urdu",
      "Hindi"
    ],
    "care": [
      "Individual therapy",
      "Couples therapy",
      "Family therapy"
    ],
    "focus": [
      "Anxiety",
      "Depression",
      "Life transitions",
      "Anger management"
    ]
  },
  {
    "slug": "wendy-ayala",
    "name": "Wendy Ayala",
    "role": "Associate Social Worker",
    "gender": "Female",
    "image": "assets/portraits/wendy-ayala.webp",
    "source": "https://khalilcenter.com/staff/wendy-ayala",
    "locations": [
      "Los Angeles"
    ],
    "languages": [],
    "care": [],
    "focus": [
      "Anxiety"
    ]
  },
  {
    "slug": "yasra-syed-1-1",
    "name": "Yasra Syed",
    "role": "Development Associate",
    "gender": "Female",
    "image": null,
    "source": "https://khalilcenter.com/staff/yasra-syed-1-1",
    "locations": [
      "Chicagoland"
    ],
    "languages": [],
    "care": [],
    "focus": []
  },
  {
    "slug": "yusra-nashnoush",
    "name": "Yusra Nashnoush",
    "role": "Psychotherapist",
    "gender": "Female",
    "image": "assets/portraits/yusra-nashnoush.webp",
    "source": "https://khalilcenter.com/staff/yusra-nashnoush",
    "locations": [
      "Bay Area"
    ],
    "languages": [
      "English",
      "Farsi"
    ],
    "care": [],
    "focus": []
  },
  {
    "slug": "yusuf-keshavarzi",
    "name": "Yusuf Keshavarzi",
    "role": "Marketing and Social Media Intern",
    "gender": "Male",
    "image": "assets/portraits/yusuf-keshavarzi.webp",
    "source": "https://khalilcenter.com/staff/yusuf-keshavarzi",
    "locations": [],
    "languages": [
      "English",
      "Turkish"
    ],
    "care": [],
    "focus": []
  }
];
