// Mock data and functions for The Pearl Dentistry website

export const clinicInfo = {
  name: "The Pearl Dentistry",
  tagline: "Smile Confidently with Us",
  phone: "094900 24654",
  whatsapp: "919490024654",
  address: "First Floor, Anna Rao Circle, 18-01-31, KT Rd, opposite Indane Gas, Srinivasa Nagar, Ramchandra Nagar, Tirupati, Andhra Pradesh 517507",
  mapUrl: "https://maps.google.com/?q=JCX9+CW+Tirupati,+Andhra+Pradesh",
  embedMapUrl: "https://maps.google.com/maps?q=The+Pearl+Dentistry+Anna+Rao+Circle+Tirupati&t=&z=15&ie=UTF8&iwloc=&output=embed",
  hours: "Opens 5:00 PM",
  instagram: "https://www.instagram.com/the_pearl_dentistry?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  rating: 4.9,
  reviewCount: 50,
  yearsInBusiness: 3
};

export const services = [
  {
    id: 1,
    category: "Specialized Treatments",
    items: [
      {
        name: "Root Canal Treatment",
        description: "High-quality root canal treatment completed in fewer sittings with minimal discomfort",
        icon: "activity"
      },
      {
        name: "Wisdom Tooth Removal",
        description: "Safe and efficient wisdom tooth extraction with proper care and guidance",
        icon: "scissors"
      }
    ]
  },
  {
    id: 2,
    category: "General Dentistry",
    items: [
      {
        name: "Routine Dental Care",
        description: "Regular checkups, cleaning, and preventive care for optimal oral health",
        icon: "shield"
      },
      {
        name: "Dental Consultations",
        description: "Expert second opinions and comprehensive treatment planning",
        icon: "clipboard"
      }
    ]
  }
];

export const whyChooseUs = [
  {
    id: 1,
    title: "Modern, Hygienic Clinic",
    description: "Spotless, well-organized clinic with advanced dental equipment",
    icon: "sparkles"
  },
  {
    id: 2,
    title: "Clear Communication",
    description: "Detailed explanations before every treatment so you understand each step",
    icon: "messageCircle"
  },
  {
    id: 3,
    title: "Efficient Procedures",
    description: "Fewer sittings without compromising on quality of care",
    icon: "zap"
  },
  {
    id: 4,
    title: "Patient-Centric Care",
    description: "Friendly, supportive staff dedicated to your comfort and well-being",
    icon: "heart"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Saai Charan",
    text: "Dr. Vinitha completed my root canal in fewer sittings than expected. Very impressed with the treatment quality!",
    rating: 5,
    date: "2 years ago"
  },
  {
    id: 2,
    name: "Mahidhar Reddy",
    text: "The clinic is neat, modern, and super comfortable. The doctor was patient and made sure I understood everything before starting.",
    rating: 5,
    date: "10 months ago"
  },
  {
    id: 3,
    name: "Johnson",
    text: "Clinic was spotless and well-organized. Had my wisdom tooth removed and the experience was very professional.",
    rating: 5,
    date: "1 year ago"
  }
];

export const doctorInfo = {
  name: "Dr. A. Vinitha Pillai",
  qualification: "B.D.S",
  title: "Cosmetic Dental Surgeon",
  specialization: "Precision dentistry with focus on patient communication and efficient treatments",
  image: "https://customer-assets.emergentagent.com/job_98f40138-00d1-4be5-a396-12c313737833/artifacts/7us7fzlr_Screenshot_25-3-2026_155954_www.instagram.com.jpeg"
};

export const images = {
  logo: "https://customer-assets.emergentagent.com/job_98f40138-00d1-4be5-a396-12c313737833/artifacts/jc7e10h5_Pearl_dentistry.jpg",
  clinicInterior1: "https://customer-assets.emergentagent.com/job_98f40138-00d1-4be5-a396-12c313737833/artifacts/y5xjih8l_Screenshot%202026-03-25%20160109.png",
  clinicInterior2: "https://customer-assets.emergentagent.com/job_98f40138-00d1-4be5-a396-12c313737833/artifacts/p6qnt9rr_Screenshot%202026-03-25%20160132.png",
  clinicExterior: "https://customer-assets.emergentagent.com/job_98f40138-00d1-4be5-a396-12c313737833/artifacts/qzvy1scs_Screenshot%202026-03-25%20160240.png",
  heroClinic: "https://images.pexels.com/photos/4269276/pexels-photo-4269276.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  heroSmile: "https://images.unsplash.com/photo-1616434116710-c45ce99c1a77?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwyfHxjb25maWRlbnQlMjBzbWlsZXxlbnwwfHx8d2hpdGV8MTc3NDQzNjYzNHww&ixlib=rb-4.1.0&q=85",
  dentalTools: "https://images.pexels.com/photos/6502661/pexels-photo-6502661.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  dentalChair: "https://images.pexels.com/photos/4269264/pexels-photo-4269264.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  testimonialBg: "https://images.unsplash.com/photo-1619252584172-a83a949b6efd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwYmFja2dyb3VuZHxlbnwwfHx8d2hpdGV8MTc3NDQzNjYzOHww&ixlib=rb-4.1.0&q=85"
};

// Mock appointment booking function
export const submitAppointment = async (formData: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Appointment booking submitted (MOCK):", formData);
      resolve({
        success: true,
        message: "Thank you! We'll contact you soon to confirm your appointment.",
        data: formData
      });
    }, 1000);
  });
};

// Mock contact form submission
export const submitContactForm = async (formData: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Contact form submitted (MOCK):", formData);
      resolve({
        success: true,
        message: "Thank you for reaching out. We'll get back to you shortly!",
        data: formData
      });
    }, 1000);
  });
};
