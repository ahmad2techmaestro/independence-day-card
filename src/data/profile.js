import profilePhoto from "../assets/profile-photo.jpg";

// Single source of truth for the phone number, so the tel: link,
// display format, and WhatsApp link never drift out of sync.
const COUNTRY_CODE = "91";
const LOCAL_NUMBER = "9120954685";
const DIGITS = `${COUNTRY_CODE}${LOCAL_NUMBER}`;

export const profile = {
  name: "Shah Ahmad Raza",
  role: "Full Stack Developer",
  stack: "MERN",
  photo: profilePhoto,
  email: "ahmedraza.fs099@gmail.com",
  phone: `+${COUNTRY_CODE} ${LOCAL_NUMBER}`,
  phoneHref: `+${DIGITS}`,
  whatsappUrl: `https://wa.me/${DIGITS}`,
};

export const socialLinks = [
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/shah-ahmad-raza-62a72722b",
  },
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/ahmad2techmaestro",
  },
  {
    id: "instagram",
    label: "Instagram",
    url: "https://www.instagram.com/imraza.ahmad",
  },
  {
    id: "x",
    label: "X",
    url: "https://x.com/tech2ahmad",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    url: profile.whatsappUrl,
  },
];
