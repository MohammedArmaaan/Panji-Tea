import { WHATSAPP_NUMBER } from './products';

export const BUSINESS_INFO = {
  brandName: 'Panji Tea',
  legalName: 'Panji Tea Depo',
  owner: 'Mohammedzaid Yunus Panji',
  addressLine1: '3285, Opposite Pili Building, Near Shah Fazal Masjid',
  addressLine2: 'Near Gafurji Ni Gali, Navi Masjid, Chhipaa Wad, Jamalpur',
  cityStatePin: 'Ahmedabad, Gujarat 380001',
  fullAddress:
    '3285, Opposite Pili Building, Near Shah Fazal Masjid, Navi Masjid, Chhipaa Wad, Jamalpur, Ahmedabad, Gujarat 380001',
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: '+91 98248 77666',
  email: 'info@panjitea.com',
  wholesaleEmail: 'wholesale@panjitea.com',
  hoursShort: 'Mon – Sat • 8:00 AM – 10:00 PM (Sun Open)',
  hoursDetailed: [
    'Mon – Sat: 8:00 AM – 10:00 PM',
    'Sunday: Open (Morning – Evening)',
  ],
  justdialRating: '4.8',
  justdialReviewCount: '39+',
  justdialUrl:
    'https://www.justdial.com/Ahmedabad/Panji-Tea-Opposite-Pili-Building-Near-Shah-Fazal-Masjid-Jamalpur/079PXX79-XX79-230613140226-M5P6_BZDET',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Panji+Tea,+Opposite+Pili+Building,+Shah+Fazal+Masjid,+Jamalpur,+Ahmedabad,+Gujarat+380001&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Panji+Tea,+Opposite+Pili+Building,+Shah+Fazal+Masjid,+Jamalpur,+Ahmedabad,+Gujarat+380001',
};

export const VERIFIED_DIRECTORY_RATINGS = [
  {
    platform: 'Justdial (Jamalpur / Khamasa)',
    score: '4.8 / 5',
    detail: '39+ Customer Ratings',
    url: BUSINESS_INFO.justdialUrl,
  },
  {
    platform: 'Magicpin Ahmedabad',
    score: '4.7 / 5',
    detail: 'Verified Local Score',
  },
  {
    platform: 'IndiaMART B2B Supply',
    score: '5.0 / 5',
    detail: 'Wholesale Partner Feedback',
  },
];
