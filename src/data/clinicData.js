export const CLINIC_CONTACT = {
  name: 'The Life Tree Clinics',
  tagline: 'Complete Healthcare Services Under One Roof',
  phoneDisplay: '+91 91940 80295',
  phoneHref: 'tel:+919194080295',
  instagram: '@the.lifetreeclinics',
  instagramUrl: 'https://www.instagram.com/the.lifetreeclinics/',
  addressLine1: '754 Lakhanpur, Awadhpuri, GT Road',
  addressLine2: 'Opposite Metro Pillar Number 123',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=754+Lakhanpur+Awadhpuri+GT+Road+Opposite+Metro+Pillar+123+Kanpur'
}

export const NAV_LINKS = [
  { label: 'Specialties', href: '#specialties' },
  { label: 'Services', href: '#services' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Hours', href: '#hours' },
  { label: 'Location', href: '#location' }
]

export const STATS = [
  { value: '4', label: 'Specialist Clinics' },
  { value: '5', label: 'Diagnostic Facilities' },
  { value: '1', label: 'Convenient Location' },
  { value: '7 Days', label: 'Care & Support' }
]

export const ORBIT_NODES = [
  {
    id: 'cardionova',
    title: 'CardioNova',
    subtitle: 'Heart Care',
    fullLabel: 'CardioNova (Heart Care)',
    detail: 'Interventional cardiology, preventive cardiac screening, ECG, 2D Echo, and TMT.',
    ring: 1,
    angle: -90
  },
  {
    id: 'pedianova',
    title: 'PediaNova',
    subtitle: 'Child Care',
    fullLabel: 'PediaNova (Child Care)',
    detail: 'Dedicated newborn, infant, and adolescent consultations with timely immunization.',
    ring: 2,
    angle: -30
  },
  {
    id: 'ortheon',
    title: 'Ortheon',
    subtitle: 'Bone & Joint',
    fullLabel: 'Ortheon (Bone & Joint)',
    detail: 'Arthroscopy, sports injury rehabilitation, fracture care, and joint replacement surgery.',
    ring: 3,
    angle: 30
  },
  {
    id: 'pulmonova',
    title: 'PulmoNova',
    subtitle: 'Lung & Sleep',
    fullLabel: 'PulmoNova (Lung & Sleep)',
    detail: 'Asthma, COPD, sleep apnoea, allergy care, PFT, and bronchoscopy services.',
    ring: 2,
    angle: 90
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics',
    subtitle: 'ECG, ECHO, TMT',
    fullLabel: 'Diagnostics (ECG, ECHO, TMT)',
    detail: 'Rapid on-site cardiac testing and clinical laboratory reports under one roof.',
    ring: 3,
    angle: 150
  },
  {
    id: 'pharmacy',
    title: 'In-House Pharmacy',
    subtitle: 'Medicines',
    fullLabel: 'In-House Pharmacy',
    detail: 'Convenient prescription dispensing immediately after your specialist consultation.',
    ring: 1,
    angle: 210
  }
]

export const CAPABILITY_ITEMS = [
  {
    title: 'Specialist Consultations',
    description: 'Four focused departments led by experienced super-specialists coordinating care together.'
  },
  {
    title: 'On-Site Lab & Pharmacy',
    description: 'Seamless blood investigations, ECG, 2D Echo, TMT, and immediate prescription dispensing.'
  },
  {
    title: 'Easy Appointment Booking',
    description: 'Call our front desk directly for real-time OPD slots and doctor availability confirmation.'
  }
]

export const STACKED_SERVICES = [
  {
    id: 'cardio',
    tag: 'CardioNova',
    title: 'Cardiology Services (CardioNova)',
    accent: '#0D4F2B',
    items: [
      'Heart disease consultation',
      'Comprehensive cardiac check-up',
      'Coronary angiography & angioplasty (stenting)',
      'Pacemaker & AICD (ICD) implantation'
    ]
  },
  {
    id: 'ortho',
    tag: 'Ortheon',
    title: 'Bone & Joint Services (Ortheon)',
    accent: '#146338',
    items: [
      'Bone & joint consultation',
      'Arthroscopy (keyhole surgery)',
      'Joint replacement surgery (knee, hip & others)',
      'Sports injury surgery'
    ]
  },
  {
    id: 'pulmo',
    tag: 'PulmoNova',
    title: 'Lung & Respiratory Services (PulmoNova)',
    accent: '#0B4625',
    items: [
      'Asthma, COPD & respiratory treatment',
      'Pulmonary Function Test (PFT)',
      'Sleep Study (sleep apnoea)',
      'Bronchoscopy'
    ]
  }
]

export const DIAGNOSTIC_STEPS = [
  {
    id: 'ecg',
    step: '01',
    title: 'ECG',
    short: 'ECG',
    description: 'Rapid cardiac rhythm assessment.'
  },
  {
    id: 'echo',
    step: '02',
    title: '2D ECHO (Echocardiography)',
    short: '2D ECHO',
    description: 'Detailed ultrasound imaging of the heart.'
  },
  {
    id: 'tmt',
    step: '03',
    title: 'TMT (Treadmill Test)',
    short: 'TMT',
    description: 'Cardiac stress testing for heart health evaluation.'
  },
  {
    id: 'lab',
    step: '04',
    title: 'Laboratory (Diagnostic Facility)',
    short: 'Laboratory',
    description: 'In-house clinical testing and reports.'
  },
  {
    id: 'pharmacy',
    step: '05',
    title: 'Pharmacy (Medicine Dispensing)',
    short: 'Pharmacy',
    description: 'Convenient prescription dispensing on-site.'
  }
]

export const HIGHLIGHTS = [
  {
    index: '01',
    tag: 'PediaNova',
    title: 'Child Growth & Development',
    description: 'Comprehensive child healthcare, growth tracking, and developmental assessments under PediaNova.',
    detailPoints: [
      'Routine milestone and nutritional tracking',
      'Preventive pediatric wellness screenings',
      'Dedicated parent guidance across childhood stages'
    ]
  },
  {
    index: '02',
    tag: 'Immunization',
    title: 'Newborn & Child Vaccination',
    description: 'Safe, timely immunization schedules and newborn care by a consultant paediatrician.',
    detailPoints: [
      'IAP-aligned infant and booster vaccination schedules',
      'Neonatal follow-ups and feeding support',
      'Cold-chain maintained vaccine dispensing on-site'
    ]
  },
  {
    index: '03',
    tag: 'PulmoNova',
    title: 'Asthma, COPD & Allergy Care',
    description: 'Targeted respiratory, sleep disorder, and allergy management under PulmoNova.',
    detailPoints: [
      'Individualized inhaler and pulmonary therapy plans',
      'Pulmonary Function Test (PFT) and allergy evaluation',
      'Sleep apnoea screening and long-term chest care'
    ]
  }
]

export const OPD_HOURS = [
  {
    clinic: 'CardioNova',
    specialty: 'Heart Care',
    timing: '5:00 PM – 8:00 PM',
    note: 'Sun: 9:00 AM – 1:00 PM & 5:00 PM onwards',
    doctor: 'Dr. Sharad Maurya'
  },
  {
    clinic: 'PediaNova',
    specialty: 'Child & Newborn',
    timing: '5:00 PM – 8:00 PM',
    note: 'Evening Paediatric OPD',
    doctor: 'Dr. V.K. Katiyar'
  },
  {
    clinic: 'Ortheon',
    specialty: 'Bone & Joint',
    timing: '5:00 PM – 7:00 PM',
    note: 'Evening Orthopaedic OPD',
    doctor: 'Dr. Shubhanshu Srivastava'
  },
  {
    clinic: 'PulmoNova',
    specialty: 'Lung & Sleep',
    timing: '1:00 PM – 5:00 PM',
    note: 'Afternoon Respiratory OPD',
    doctor: 'Dr. Ashish Shukla'
  }
]

export const DOCTORS = [
  {
    id: 'sharad-maurya',
    initials: 'SM',
    name: 'Dr. Sharad Maurya',
    role: 'Interventional Cardiologist',
    credentials: 'MBBS, MD (Internal Medicine), DM (Cardiology) · Gold Medalist',
    clinic: 'CardioNova',
    timing: '5:00 PM – 8:00 PM (Sun: 9:00 AM – 1:00 PM & 5:00 PM onwards)',
    accentLabel: 'Heart & Vascular'
  },
  {
    id: 'vk-katiyar',
    initials: 'VK',
    name: 'Dr. V.K. Katiyar',
    role: 'Consultant Pediatrician & Neonatologist',
    credentials: 'MBBS, DCH (Paediatrics), MIAP',
    clinic: 'PediaNova',
    timing: '5:00 PM – 8:00 PM',
    accentLabel: 'Child & Newborn'
  },
  {
    id: 'shubhanshu-srivastava',
    initials: 'SS',
    name: 'Dr. Shubhanshu Srivastava',
    role: 'Arthroscopic & Orthopaedic Surgeon',
    credentials: 'MBBS, MS (Orthopaedics) · Fellowship in Arthroscopy & Sports Medicine',
    clinic: 'Ortheon',
    timing: '5:00 PM – 7:00 PM',
    accentLabel: 'Bone & Joint'
  },
  {
    id: 'ashish-shukla',
    initials: 'AS',
    name: 'Dr. Ashish Shukla',
    role: 'Senior Consultant & Interventional Pulmonologist',
    credentials: 'MBBS, MD (Pulmonary Medicine), CCPDM · Chest, Diabetes & Sleep Disorders Expert',
    clinic: 'PulmoNova',
    timing: '1:00 PM – 5:00 PM',
    accentLabel: 'Lung & Sleep'
  }
]
