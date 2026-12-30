import type {
  AboutFeature,
  Facility,
  GalleryItem,
  HeroProfile,
  MembershipPlan,
  NavItem,
  Testimonial,
} from '../types/gym';

/**
 * ============================================================================
 * EDITABLE HERO PROFILE (yourname & photo)
 * Update `name`, `role`, and `photoUrl` below to personalize the Hero Section.
 * You can place your photo in /public/assets/your-photo.jpg and reference it
 * as "/assets/your-photo.jpg", or paste any hosted image URL.
 * ============================================================================
 */
export const HERO_PROFILE: HeroProfile = {
  name: '(Your Name)',
  role: 'Founder & Head Coach',
  location: 'Aakhada Gym • Shivpuri, Patna',
  photoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAtBnKOISYVh_hni-Ddu5CxAwPUxf4fkjbsxH7S7NAp_hXGO48AbOaGZ3BqrM7tXGS8KfU2Wt9AirvIeTG5mm16n6HbrNg_7FYDXBfgBDA27hQMu4FZIBxQz72RdafVHQp-tUjYtA25hWNXlrQy4NiVdTZKloCi9npr768b3aJL6Y_gvmqeTgIG7xp02oZkflZi5J8I61MXGudHuTEa0jXY3DzNzuq9Ed4lfAE4CQPfdiRlO1EnyXh7r32j2B9Kig',
  photoAlt: 'Your photo — Founder and Head Coach at Aakhada Gym',
};

/** Central business metadata reused across Header, Contact, Booking, and Footer. */
export const GYM_INFO = {
  name: 'AAKHADA GYM',
  displayName: 'Aakhada Gym',
  tagline: 'SHIVPURI • PATNA',
  ratingLabel: '4.8/5 Google Rating • Shivpuri, Patna',
  ratingShort: '4.8/5 Google',
  logoUrl: '/assets/aakhada-logo.png',
  heroImageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBI7HgWEurIT2MMXMlzeYK6r0m9t7iUQFRSR9xlm4zxqJvfDiy9damSjiZ0yLaMz2r9zXqblrG4L_yiB6anghs_rBopfQynt9anRusLQhkfqEMhQpWXt5D3_AsczOKPLkZ4Y65jcFWwzZD2nWVPOoDl1LiCdHQym5tK8hO7qPqgtq01j5hwbALuL_64OjWvstvTwtLTHXcbdpiNA3YBsrN7Yyf3Nd57jaYaLj1W74bbx-ny_M4kCMUDgQ',
  address:
    'Raj Commercial Complex, Sabji Mandi, RKM Rd, Shivpuri, Rajbansi Nagar, Patna, Bihar 801103',
  shortAddress: 'Raj Commercial Complex, RKM Rd, Shivpuri',
  cityLine: 'Shivpuri, Rajbansi Nagar, Patna',
  phone: '8789525102',
  phoneDisplay: '+91 8789525102',
  phoneHref: 'tel:+918789525102',
  whatsappHref:
    'https://wa.me/918789525102?text=Hello%20Aakhada%20Gym%2C%20I%20would%20like%20to%20enquire%20about%20membership%20plans%20and%20visiting%20hours.',
  websiteUrl: 'https://www.akhadagymshivpuri.in/',
  websiteLabel: 'www.akhadagymshivpuri.in',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Aakhada+Gym+Raj+Commercial+Complex+Shivpuri+Rajbansi+Nagar+Patna+Bihar+801103',
  hours: 'Monday – Saturday: 5:30 AM – 9:30 PM • Sunday: Confirm via Call',
  copyright: '© 2026 Aakhada Gym, Patna. All rights reserved.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Membership', href: '#membership' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_SHOWCASE_IMAGES = [
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBHkvdT9l2yaQUMdhmMfPf3kA3qTN-qwXUHzOaOiPjfPbIeYNQ9BgRsDM1WYxGP_Jzqn-OAyIW8HK8fUMfqdQv38cQWchmjN4fXaJVeqybCtULzXxDRlV1WOjwnrC8QESziXLmZQnHCMbNWiFnsYFOLnrlktISq3Tx24SXpKuN4dZuEPfQD5Y5FbfoacBLSJ7X-AGTs8N7t8FIOj0wtHKRlLza_xBXiS-nz1-AGuUawiUXFJlZ87CBjFsIVtzLW',
    alt: 'Free weights and dumbbell rack inside Aakhada Gym',
  },
  {
    src: '/assets/aakhada-cable-row.png',
    alt: 'Cable row training station at Aakhada Gym',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAtBnKOISYVh_hni-Ddu5CxAwPUxf4fkjbsxH7S7NAp_hXGO48AbOaGZ3BqrM7tXGS8KfU2Wt9AirvIeTG5mm16n6HbrNg_7FYDXBfgBDA27hQMu4FZIBxQz72RdafVHQp-tUjYtA25hWNXlrQy4NiVdTZKloCi9npr768b3aJL6Y_gvmqeTgIG7xp02oZkflZi5J8I61MXGudHuTEa0jXY3DzNzuq9Ed4lfAE4CQPfdiRlO1EnyXh7r32j2B9Kig',
    alt: 'Member consultation at Aakhada Gym reception',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBS-GdTontXxnHvzvV7q2A561iOCBtehyO5a28ssruRb6Qu6uh5b_STh9oLfQcR9BSucYhRdPWyERAF2FDIp44Fg4684OJ_cJi4-_5yLQAGSgc9Kt9MG5K3OtVBO1ld688MKmZI1G30TaDdBwAf5-ZMwYBcYEWulzA78Eldylq5AY9EypX3HfDCV2X-gH2tCEl3ImlklgLK8I6Gs5HKQWl9-S9DR9fl0nRRiM8BM9tMrrPTapFrq6D2q2dc',
    alt: 'Aakhada Gym fitness community and award celebration',
  },
];

export const ABOUT_FEATURES: AboutFeature[] = [
  {
    icon: 'dumbbell',
    title: 'TRAINING ENVIRONMENT',
    description:
      'A motivating atmosphere that encourages consistency and dedication.',
  },
  {
    icon: 'activity',
    title: 'MODERN EQUIPMENT',
    description:
      'A well-equipped fitness environment for different training needs.',
  },
  {
    icon: 'users',
    title: 'FITNESS COMMUNITY',
    description:
      'Be part of an energetic environment focused on fitness and personal growth.',
  },
];

export const FACILITIES: Facility[] = [
  {
    title: 'Free Weights Zone',
    description:
      'Full dumbbell racks, adjustable benches, and mirrored lifting bays for progressive overload.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBHkvdT9l2yaQUMdhmMfPf3kA3qTN-qwXUHzOaOiPjfPbIeYNQ9BgRsDM1WYxGP_Jzqn-OAyIW8HK8fUMfqdQv38cQWchmjN4fXaJVeqybCtULzXxDRlV1WOjwnrC8QESziXLmZQnHCMbNWiFnsYFOLnrlktISq3Tx24SXpKuN4dZuEPfQD5Y5FbfoacBLSJ7X-AGTs8N7t8FIOj0wtHKRlLza_xBXiS-nz1-AGuUawiUXFJlZ87CBjFsIVtzLW',
    imageAlt: 'Free Weights & Dumbbell Rack',
  },
  {
    title: 'Strength & Weight Training',
    description:
      'Commercial barbell bench press stations, Olympic bars, and calibrated weight plates.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBzrBiIT5eDt0j76KzFLN3T33hZi0LvIB6oG9MVPdn0XsY3rOTU-PZ86S7qnouWnoS4P8eo6VreSPGcbjwWQ06Sw4prF2MgsmNoKdX2Z_6ngT50pxp9q39JDSeEY1NXDor_SyTbRomnYnCLRukgxQdwNxCEFH6NqsWdo21a9cPV4hrA2WLt6cxnfzbkhyN0kfTHFeUI1i1-dUrgVGRRAAOX8zJBZTaqy2nAQGhpd3btHVzDE83ZEzyG32j-dHoO',
    imageAlt: 'Strength & Weight Training Benches',
  },
  {
    title: 'Modern Gym Equipment',
    description:
      'Lat pulldown, seated cable row, and multi-station selectorized machines.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD-cE_J0s66Z2opN21gWirec1Y5DXXxJVz5yMBgQtvtgGvS-Heqk5hPoQxkRiSgfeuxO3_i8QD2tecYThVbwx-PfvMF15q82x8C5Uav4JBaJ5hpF5oc5xfOWtJEB6sb_kKwiuWGTTSkMSt-5W7VE7GpCUbYuLRImf3sejBEHtrLrDf3POA-dpd6WEtent56wyzAhZGKHCLisQO8OxfUM_nk0D0m8CLtBh2KAM0_Ol2MY8BkE111Z0OrBqxSfg',
    imageAlt: 'Cable & Pulldown Machines',
  },
  {
    title: 'Cardio Training',
    description:
      'Dedicated spin bikes and treadmills for endurance, conditioning, and fat loss.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD4raKnT8sn4FjOr5t_DLt9zHRxmYHiLYBld_Af7M1A_Xn9lweM4a0N6gvun1SNCz10azIEJHiywOgZ2FY2TQEznEzZKv32bBd8oHuCi8dhnxfN0pbam-jVDa8ncQXuMGhBrgC-nhmsnv6yOlp40FE27gRRdHhU-F3ittSHIHGMfyZoNRsX1ac_aTOE4ZXp1Uu_1Q5HPU56TVNMe_PwhwECiyc58CUnBrFxpiFtksUfSY9qy-xZcSiIy8SCKz_AA-ROKg',
    imageAlt: 'Cardio & Spin Bikes Area',
  },
  {
    title: 'Functional Fitness Area',
    description:
      'Open green turf lane with battle ropes and barbell deadlift space.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCgTP93CLfymjpOe_98igqKMeJANzM4LqJdf0OlbmD6Gr8HfbRMFhLt0mB5uXC7Hrmtu8bPdvYg34W_Hb_p88gRcj63yd2cImpxbHD3fF_pm1s4fuVVwac3iBbMltX7L-7FelKn9RWyWwIkujZ8lBP6HDn2NQhxpokl8oynNdVQcra5u4Hs6orLgUBrWUm3XZuDkZWPMPpZ4wDbaXPK_tg7k9Fcgez7ybzuJw9l0xmSoSecW57QMcFWu8Vmgts6XmqgUQ',
    imageAlt: 'Functional Fitness Turf & Battle Ropes',
  },
  {
    title: 'Personal Training & Guidance',
    description: '1-on-1 onboarding consultation and floor support.',
    editableNote: '[Editable: Add specific PT packages]',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAtBnKOISYVh_hni-Ddu5CxAwPUxf4fkjbsxH7S7NAp_hXGO48AbOaGZ3BqrM7tXGS8KfU2Wt9AirvIeTG5mm16n6HbrNg_7FYDXBfgBDA27hQMu4FZIBxQz72RdafVHQp-tUjYtA25hWNXlrQy4NiVdTZKloCi9npr768b3aJL6Y_gvmqeTgIG7xp02oZkflZi5J8I61MXGudHuTEa0jXY3DzNzuq9Ed4lfAE4CQPfdiRlO1EnyXh7r32j2B9Kig',
    imageAlt: 'Guidance & Consultation Desk',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    badge: 'Starter Plan',
    title: 'Monthly Membership',
    priceLabel: 'Contact for Pricing',
    description:
      'Flexible month-to-month access to all gym floor equipment and cardio zone.',
    enquiryValue: 'Monthly Membership Enquiry',
  },
  {
    id: 'quarterly',
    badge: '90-Day Focus',
    title: 'Quarterly Membership',
    priceLabel: 'Contact for Pricing',
    description:
      'Three-month commitment designed to build consistent training habits.',
    enquiryValue: 'Quarterly Membership Enquiry',
  },
  {
    id: 'half-yearly',
    badge: '6-Month Goal',
    title: 'Half-Yearly Membership',
    priceLabel: 'Contact for Pricing',
    description:
      'Structured half-year access for measurable strength and physique transformation.',
    enquiryValue: 'Half-Yearly Membership Enquiry',
  },
  {
    id: 'annual',
    badge: 'Best Value',
    title: 'Annual Membership',
    priceLabel: 'Contact for Pricing',
    description:
      'Full-year dedication with complete access to strength, cardio, and turf zones.',
    enquiryValue: 'Annual Membership Enquiry',
    highlighted: true,
  },
];

export const VISIT_PURPOSES = [
  'Free Gym Visit & Tour',
  'Monthly Membership Enquiry',
  'Quarterly Membership Enquiry',
  'Half-Yearly Membership Enquiry',
  'Annual Membership Enquiry',
  'Personal Training Consultation',
] as const;

export const TIME_SLOTS = [
  '06:00 AM',
  '07:30 AM',
  '09:00 AM',
  '10:30 AM',
  '04:30 PM',
  '06:00 PM',
  '07:30 PM',
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBHkvdT9l2yaQUMdhmMfPf3kA3qTN-qwXUHzOaOiPjfPbIeYNQ9BgRsDM1WYxGP_Jzqn-OAyIW8HK8fUMfqdQv38cQWchmjN4fXaJVeqybCtULzXxDRlV1WOjwnrC8QESziXLmZQnHCMbNWiFnsYFOLnrlktISq3Tx24SXpKuN4dZuEPfQD5Y5FbfoacBLSJ7X-AGTs8N7t8FIOj0wtHKRlLza_xBXiS-nz1-AGuUawiUXFJlZ87CBjFsIVtzLW',
    alt: 'Free weights training at Aakhada Gym',
    caption: 'Free Weights & Dumbbell Training Bay',
    spanClass: 'md:col-span-2 aspect-[16/10]',
  },
  {
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBzrBiIT5eDt0j76KzFLN3T33hZi0LvIB6oG9MVPdn0XsY3rOTU-PZ86S7qnouWnoS4P8eo6VreSPGcbjwWQ06Sw4prF2MgsmNoKdX2Z_6ngT50pxp9q39JDSeEY1NXDor_SyTbRomnYnCLRukgxQdwNxCEFH6NqsWdo21a9cPV4hrA2WLt6cxnfzbkhyN0kfTHFeUI1i1-dUrgVGRRAAOX8zJBZTaqy2nAQGhpd3btHVzDE83ZEzyG32j-dHoO',
    alt: 'Barbell bench press station at Aakhada Gym',
    caption: 'Barbell Bench Press & Strength Rack',
    spanClass: 'aspect-[4/3] md:aspect-auto',
  },
  {
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCgTP93CLfymjpOe_98igqKMeJANzM4LqJdf0OlbmD6Gr8HfbRMFhLt0mB5uXC7Hrmtu8bPdvYg34W_Hb_p88gRcj63yd2cImpxbHD3fF_pm1s4fuVVwac3iBbMltX7L-7FelKn9RWyWwIkujZ8lBP6HDn2NQhxpokl8oynNdVQcra5u4Hs6orLgUBrWUm3XZuDkZWPMPpZ4wDbaXPK_tg7k9Fcgez7ybzuJw9l0xmSoSecW57QMcFWu8Vmgts6XmqgUQ',
    alt: 'Functional turf and barbell deadlift at Aakhada Gym',
    caption: 'Functional Turf, Battle Ropes & Barbell Zone',
    spanClass: 'aspect-[4/3]',
  },
  {
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD4raKnT8sn4FjOr5t_DLt9zHRxmYHiLYBld_Af7M1A_Xn9lweM4a0N6gvun1SNCz10azIEJHiywOgZ2FY2TQEznEzZKv32bBd8oHuCi8dhnxfN0pbam-jVDa8ncQXuMGhBrgC-nhmsnv6yOlp40FE27gRRdHhU-F3ittSHIHGMfyZoNRsX1ac_aTOE4ZXp1Uu_1Q5HPU56TVNMe_PwhwECiyc58CUnBrFxpiFtksUfSY9qy-xZcSiIy8SCKz_AA-ROKg',
    alt: 'Lat pulldown and cardio bikes at Aakhada Gym',
    caption: 'Lat Pulldown & Spin Cycling Cardio Zone',
    spanClass: 'aspect-[4/3]',
  },
  {
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD-cE_J0s66Z2opN21gWirec1Y5DXXxJVz5yMBgQtvtgGvS-Heqk5hPoQxkRiSgfeuxO3_i8QD2tecYThVbwx-PfvMF15q82x8C5Uav4JBaJ5hpF5oc5xfOWtJEB6sb_kKwiuWGTTSkMSt-5W7VE7GpCUbYuLRImf3sejBEHtrLrDf3POA-dpd6WEtent56wyzAhZGKHCLisQO8OxfUM_nk0D0m8CLtBh2KAM0_Ol2MY8BkE111Z0OrBqxSfg',
    alt: 'Seated cable row machine at Aakhada Gym',
    caption: 'Seated Cable Row & Hanuman Mural',
    spanClass: 'aspect-[4/3]',
  },
  {
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD2gQ8GQ7_lFDEf6mUADlSgR2qubXDrzvPVXF-YPH202QgRmBfk18ofhUPajfb4KWm2Y7n_5_cdaHzlcQnFIDHerScIBF-tYjBYKZSuo9dn7cPgBNaZ1FxjjDbQxKWOvmLPgr1JvBm3I7kxBKOoHDGmm2FtCAVCGl4QQFNoZMY1cvqAnQQGQY8OyWl4HlWDrOUsEBLCQjhrKSvRMPIWXY8Bw7gdvWBfCoNfZ-vxhJvnGJgpBsLxLuuOh1U2f7MV',
    alt: 'Weight bench and cable machine at Aakhada Gym',
    caption: 'Adjustable Incline Bench & Cable Crossover',
    spanClass: 'aspect-[4/3]',
  },
  {
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBS-GdTontXxnHvzvV7q2A561iOCBtehyO5a28ssruRb6Qu6uh5b_STh9oLfQcR9BSucYhRdPWyERAF2FDIp44Fg4684OJ_cJi4-_5yLQAGSgc9Kt9MG5K3OtVBO1ld688MKmZI1G30TaDdBwAf5-ZMwYBcYEWulzA78Eldylq5AY9EypX3HfDCV2X-gH2tCEl3ImlklgLK8I6Gs5HKQWl9-S9DR9fl0nRRiM8BM9tMrrPTapFrq6D2q2dc',
    alt: 'Aakhada Gym members and community',
    caption: 'Aakhada Gym Community & Recognition',
    spanClass: 'aspect-[4/3]',
  },
  {
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBWinXlj9GoprlZGn9byG6SFfVHD4b59UOZgczN6Tagh9V52vas9LLZGVVswbfiYUAyG5NoEu2QwJqhurZyrz7WO87Ipr9jk8Fo_ajgK5_Oe1lrcUZnSdgiZnkSzt6wQ3T0mx8HFKrM3ONffwnR4ecpjgERf7nOF6QxXvL15p4V2cHM3f389OI2Yq5b1soG0QH5VnGNm_p4n3c0IDZbLWlZv9H3Q6RpyMnZnRx6g4ugJxMdpkY6ftzsZCNa',
    alt: 'Aakhada Gym exterior storefront in Shivpuri, Patna',
    caption: 'Aakhada Gym Entrance — Shivpuri, Patna',
    spanClass: 'aspect-[4/3]',
  },
  {
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCY2RXldwJAVtMXNXzY0ecFVcCMnkMENvK7oGIyEmcf4Xd7uVZpgPKSXlo_wnO866z64ahd0aQjxrjwh5Y-OnMgzMvpfnxsTuW0Ps71seSUef-HKCLSBNwWOPDQNu-ZAbXZNVSnTEWplPtizTHHltv86pakUMhXpG6XmXFaEoIr8xC17RYO8oiwgILElLVK6CmzXhEr4D0CCkQXVEltIU4n3NiHjjJULSVtdZ_kDHDXQMUg7_LUmg',
    alt: 'Aakhada Gym front desk',
    caption: 'Front Desk & Member Registration',
    spanClass: 'md:col-span-3 aspect-[16/7]',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      '"[Placeholder Review] Insert a verified Aakhada Gym member quote highlighting training atmosphere, equipment, and daily consistency."',
    memberName: '[Member Name Placeholder]',
    sourceLabel: 'Verified Google Review Placeholder',
    rating: 5,
  },
  {
    quote:
      '"[Placeholder Review] Insert a verified Aakhada Gym member quote about trainer support, cleanliness, or strength progress."',
    memberName: '[Member Name Placeholder]',
    sourceLabel: 'Verified Google Review Placeholder',
    rating: 5,
  },
  {
    quote:
      '"[Placeholder Review] Insert a verified Aakhada Gym member quote about community energy in Shivpuri, Patna."',
    memberName: '[Member Name Placeholder]',
    sourceLabel: 'Verified Google Review Placeholder',
    rating: 5,
  },
];

export const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'Aakhada Gym respects your privacy. Details entered into the online visit booking or quick enquiry form (such as your name, mobile number, optional email address, and training goal) are used solely to schedule your gym tour and respond to membership enquiries.',
      'In this standalone web version, booking records and quick enquiries are stored locally in your browser using localStorage so the calendar prevents double-booking immediately. No personal data is sold or shared with third parties.',
      'For questions or removal of your scheduled visit record, call us directly at +91 8789525102 or cancel your slot from the confirmation dialog or Admin Booking View.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    paragraphs: [
      'All gym visits booked online are complimentary introductory tours. Membership pricing, personal training packages, and Sunday operating hours are confirmed directly at the Aakhada Gym front desk in Shivpuri, Patna.',
      'Members and visitors are expected to follow gym floor etiquette, wear clean indoor training footwear, re-rack weights after use, and notify staff regarding any health conditions before strenuous exercise.',
      'Aakhada Gym reserves the right to reschedule visit slots when necessary. You can reach our front desk at +91 8789525102 for immediate assistance.',
    ],
  },
} as const;
