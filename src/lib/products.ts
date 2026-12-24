export type Size = {
  size: string;
  stockQty: number;
  chest?: string;
  waist?: string;
  hip?: string;
  length?: string;
};

export type Product = {
  id: string;
  slug: string;
  sku: string;
  name: string;
  designer: string;
  gender: "WOMEN" | "MEN";
  category: string;
  collectionTag: string;
  occasions: string[];
  description: string;
  craftNotes: string;
  fabric: string;
  careInstructions: string;
  color: string;
  colorHex: string;
  rentalPrice3Day: number;
  rentalPrice5Day: number;
  rentalPrice7Day: number;
  retailValue: number;
  securityDeposit: number;
  featured: boolean;
  signature: boolean;
  isNewArrival: boolean;
  images: string[];
  deliveryLeadDays: number;
  includes: string[];
  sizes: Size[];
  rating: number;
  reviewsCount: number;
  createdAt: string;
};

export const PRODUCTS: Product[] = [
  {
    "id": "prod-zohra-lehenga",
    "slug": "zohra-burgundy-velvet-lehenga",
    "sku": "AC-W-BL-001",
    "name": "Zohra Burgundy Velvet Lehenga",
    "designer": "AmazeCloset Couture Atelier",
    "gender": "WOMEN",
    "category": "Bridal Lehengas",
    "collectionTag": "The Bride",
    "occasions": [
      "Wedding",
      "Reception",
      "Nikah"
    ],
    "description": "Hand-embroidered in deep wine-burgundy micro-velvet with heirloom antique champagne gold zardozi, micro-pearls, and scalloped dabka borders. Engineered with balanced internal can-can layering for sweeping architectural movement down the aisle.",
    "craftNotes": "Over 380 artisan hours of traditional Lucknowi and Rajasthani aari-zardozi work, framed by a featherlight sheer tissue veil.",
    "fabric": "Pure Silk Micro-Velvet with Organza Dupatta",
    "careInstructions": "Specialist dry clean & steam finish handled exclusively by AmazeCloset after return.",
    "color": "Deep Burgundy",
    "colorHex": "#431A28",
    "rentalPrice3Day": 18500,
    "rentalPrice5Day": 24500,
    "rentalPrice7Day": 29500,
    "retailValue": 185000,
    "securityDeposit": 12000,
    "featured": true,
    "signature": true,
    "isNewArrival": true,
    "images": [
      "/images/bridal-burgundy-lehenga.jpg",
      "/images/hero-bride-colonnade.jpg",
      "/images/atelier-zardozi-craft.jpg"
    ],
    "deliveryLeadDays": 4,
    "includes": [
      "Embroidered Lehenga Skirt",
      "Structured Blouse",
      "Primary Organza Veil",
      "Draping Dupatta",
      "Archival Garment Box"
    ],
    "sizes": [
      {
        "size": "XS",
        "stockQty": 1,
        "chest": "32\"",
        "waist": "26\"",
        "hip": "36\"",
        "length": "42\""
      },
      {
        "size": "S",
        "stockQty": 2,
        "chest": "34\"",
        "waist": "28\"",
        "hip": "38\"",
        "length": "42\""
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "36\"",
        "waist": "30\"",
        "hip": "40\"",
        "length": "43\""
      },
      {
        "size": "L",
        "stockQty": 1,
        "chest": "38\"",
        "waist": "32\"",
        "hip": "42\"",
        "length": "43\""
      },
      {
        "size": "Custom",
        "stockQty": 1,
        "chest": "Made to adjust",
        "waist": "Made to adjust",
        "hip": "Made to adjust",
        "length": "Adjustable"
      }
    ],
    "rating": 4.9,
    "reviewsCount": 28,
    "createdAt": "2026-10-10T10:00:00Z"
  },
  {
    "id": "prod-raghav-sherwani",
    "slug": "raghav-ivory-raw-silk-sherwani",
    "sku": "AC-M-SH-002",
    "name": "Raghav Ivory Raw Silk Sherwani",
    "designer": "House of Mewar Heritage",
    "gender": "MEN",
    "category": "Designer Sherwanis",
    "collectionTag": "The Groom",
    "occasions": [
      "Wedding",
      "Engagement",
      "Nikah"
    ],
    "description": "Cut from luminous warm ivory mulberry raw silk with understated tone-on-tone resham florals and antique gold thread accents. Paired with a floating champagne tissue stole and custom bronze crest brooch.",
    "craftNotes": "Canvassed chest construction with hand-finished band collar and concealed brass buttons for effortless regal posture.",
    "fabric": "Pure Mulberry Raw Silk & Chanderi Tissue",
    "careInstructions": "Professional atelier garment restoration included in every rental.",
    "color": "Warm Ivory",
    "colorHex": "#F6F0E8",
    "rentalPrice3Day": 14000,
    "rentalPrice5Day": 18500,
    "rentalPrice7Day": 22500,
    "retailValue": 128000,
    "securityDeposit": 9000,
    "featured": true,
    "signature": true,
    "isNewArrival": true,
    "images": [
      "/images/groom-ivory-sherwani.jpg",
      "/images/campaign-royal-couple.jpg",
      "/images/b2b-couture-showroom.jpg"
    ],
    "deliveryLeadDays": 3,
    "includes": [
      "Ivory Embroidered Sherwani",
      "Fitted Silk Churidar",
      "Champagne Tissue Stole",
      "Antique Brooch",
      "Garment Cover"
    ],
    "sizes": [
      {
        "size": "S",
        "stockQty": 1,
        "chest": "38\"",
        "waist": "32\"",
        "length": "42\""
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "40\"",
        "waist": "34\"",
        "length": "43\""
      },
      {
        "size": "L",
        "stockQty": 2,
        "chest": "42\"",
        "waist": "36\"",
        "length": "44\""
      },
      {
        "size": "XL",
        "stockQty": 1,
        "chest": "44\"",
        "waist": "38\"",
        "length": "44\""
      }
    ],
    "rating": 4.9,
    "reviewsCount": 22,
    "createdAt": "2026-10-12T10:00:00Z"
  },
  {
    "id": "prod-banarasi-saree",
    "slug": "noor-champagne-banarasi-saree",
    "sku": "AC-W-SR-003",
    "name": "Noor Champagne Banarasi Saree",
    "designer": "Varanasi Loom Collective",
    "gender": "WOMEN",
    "category": "Designer Sarees",
    "collectionTag": "The Wedding Guest",
    "occasions": [
      "Wedding",
      "Reception",
      "Engagement",
      "Special Celebrations"
    ],
    "description": "Handwoven on traditional pit looms in heirloom champagne gold and muted rose katan silk with real silver-dipped zari buttis. Designed to drape like liquid gold beneath both sunlit courtyards and chandelier halls.",
    "craftNotes": "Museum-grade kadwa weave featuring delicate geometric pallu tassels and an optional tailored raw silk blouse.",
    "fabric": "Pure Katan Banarasi Silk with Zari",
    "careInstructions": "Dry clean only — return folded gently inside the supplied muslin bag.",
    "color": "Champagne Gold",
    "colorHex": "#C6A36A",
    "rentalPrice3Day": 8500,
    "rentalPrice5Day": 11200,
    "rentalPrice7Day": 13800,
    "retailValue": 74000,
    "securityDeposit": 6000,
    "featured": true,
    "signature": true,
    "isNewArrival": false,
    "images": [
      "/images/saree-banarasi-gold.jpg",
      "/images/b2b-couture-showroom.jpg",
      "/images/atelier-zardozi-craft.jpg"
    ],
    "deliveryLeadDays": 3,
    "includes": [
      "Handwoven Banarasi Saree",
      "Custom-Fitted Blouse Option",
      "Silk Petticoat",
      "Muslin Preservation Wrap"
    ],
    "sizes": [
      {
        "size": "XS",
        "stockQty": 2,
        "chest": "32\"",
        "waist": "26\"",
        "length": "5.5m"
      },
      {
        "size": "S",
        "stockQty": 2,
        "chest": "34\"",
        "waist": "28\"",
        "length": "5.5m"
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "36\"",
        "waist": "30\"",
        "length": "5.5m"
      },
      {
        "size": "L",
        "stockQty": 2,
        "chest": "38\"",
        "waist": "32\"",
        "length": "5.5m"
      }
    ],
    "rating": 4.8,
    "reviewsCount": 34,
    "createdAt": "2026-10-15T10:00:00Z"
  },
  {
    "id": "prod-aria-gown",
    "slug": "aria-champagne-reception-gown",
    "sku": "AC-W-GN-004",
    "name": "Aria Champagne Couture Gown",
    "designer": "Maison Deva Studio",
    "gender": "WOMEN",
    "category": "Wedding Gowns",
    "collectionTag": "The Bride",
    "occasions": [
      "Reception",
      "Church Wedding",
      "Engagement",
      "Corporate Events"
    ],
    "description": "An architectural off-shoulder reception gown sculpted in luminous champagne silk satin and ivory Chantilly beadwork, cascading into a dramatic swept train designed for candlelit ballrooms.",
    "craftNotes": "Internal boned corset bodice ensures poise and effortless movement without heavy shoulder tension.",
    "fabric": "Silk Satin, Tulle & Hand-Sewn Glass Micro-Beads",
    "careInstructions": "Return unwashed in the hanging couture garment vault.",
    "color": "Champagne Ivory",
    "colorHex": "#D9CBBB",
    "rentalPrice3Day": 16500,
    "rentalPrice5Day": 21500,
    "rentalPrice7Day": 26000,
    "retailValue": 160000,
    "securityDeposit": 11000,
    "featured": true,
    "signature": true,
    "isNewArrival": true,
    "images": [
      "/images/gown-champagne-reception.jpg",
      "/images/hero-bride-twilight.jpg",
      "/images/b2b-couture-showroom.jpg"
    ],
    "deliveryLeadDays": 4,
    "includes": [
      "Couture Reception Gown",
      "Detachable Sheer Cathedral Veil",
      "Garment Hanger Vault"
    ],
    "sizes": [
      {
        "size": "XS",
        "stockQty": 1,
        "chest": "32\"",
        "waist": "25\"",
        "hip": "35\"",
        "length": "60\""
      },
      {
        "size": "S",
        "stockQty": 2,
        "chest": "34\"",
        "waist": "27\"",
        "hip": "37\"",
        "length": "60\""
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "36\"",
        "waist": "29\"",
        "hip": "39\"",
        "length": "61\""
      },
      {
        "size": "L",
        "stockQty": 1,
        "chest": "38\"",
        "waist": "31\"",
        "hip": "41\"",
        "length": "61\""
      }
    ],
    "rating": 5,
    "reviewsCount": 19,
    "createdAt": "2026-10-18T10:00:00Z"
  },
  {
    "id": "prod-emerald-anarkali",
    "slug": "meher-emerald-velvet-anarkali",
    "sku": "AC-W-AN-005",
    "name": "Meher Emerald Velvet Anarkali",
    "designer": "AmazeCloset Couture Atelier",
    "gender": "WOMEN",
    "category": "Anarkali Suits",
    "collectionTag": "The Celebration Edit",
    "occasions": [
      "Sangeet",
      "Mehendi",
      "Reception",
      "Special Celebrations"
    ],
    "description": "A 24-kali floor-sweeping emerald silk velvet Anarkali embroidered with vintage gota patti and antique dabka motifs around the hem and cuffs, softened by a luminous gold-edged organza odhani.",
    "craftNotes": "Rich jewel-toned sheen photographed under twilight lantern light with effortless flared movement.",
    "fabric": "Silk Velvet & Hand-Edged Tissue Organza",
    "careInstructions": "Professional care included; store flat inside the supplied archival cover.",
    "color": "Deep Emerald",
    "colorHex": "#1E3F35",
    "rentalPrice3Day": 11200,
    "rentalPrice5Day": 14800,
    "rentalPrice7Day": 17900,
    "retailValue": 96000,
    "securityDeposit": 7500,
    "featured": true,
    "signature": true,
    "isNewArrival": false,
    "images": [
      "/images/anarkali-emerald-velvet.jpg",
      "/images/atelier-zardozi-craft.jpg",
      "/images/b2b-couture-showroom.jpg"
    ],
    "deliveryLeadDays": 3,
    "includes": [
      "24-Kali Velvet Anarkali",
      "Silk Churidar",
      "Organza Embroidered Dupatta"
    ],
    "sizes": [
      {
        "size": "XS",
        "stockQty": 1,
        "chest": "32\"",
        "waist": "26\"",
        "length": "56\""
      },
      {
        "size": "S",
        "stockQty": 2,
        "chest": "34\"",
        "waist": "28\"",
        "length": "56\""
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "36\"",
        "waist": "30\"",
        "length": "57\""
      },
      {
        "size": "L",
        "stockQty": 2,
        "chest": "38\"",
        "waist": "32\"",
        "length": "57\""
      },
      {
        "size": "XL",
        "stockQty": 1,
        "chest": "40\"",
        "waist": "34\"",
        "length": "58\""
      }
    ],
    "rating": 4.9,
    "reviewsCount": 31,
    "createdAt": "2026-10-20T10:00:00Z"
  },
  {
    "id": "prod-midnight-tuxedo",
    "slug": "devraj-midnight-velvet-bandhgala-tuxedo",
    "sku": "AC-M-TX-006",
    "name": "Devraj Midnight Velvet Tuxedo",
    "designer": "Sartorial Noir Mumbai",
    "gender": "MEN",
    "category": "Tuxedos",
    "collectionTag": "The Groom",
    "occasions": [
      "Reception",
      "Corporate Events",
      "Birthday",
      "Special Celebrations"
    ],
    "description": "Razor-tailored in obsidian-black Italian cotton velvet featuring satin peak lapels, brushed antique brass buttons, and sharp tapered trousers for unforgettable black-tie receptions.",
    "craftNotes": "Half-canvas structured shoulders balanced with breathable Bemberg silk lining for all-night comfort.",
    "fabric": "Italian Cotton Velvet & Silk Satin Lapels",
    "careInstructions": "Specialist velvet steaming & brushing completed by our atelier.",
    "color": "Midnight Black",
    "colorHex": "#100D0D",
    "rentalPrice3Day": 9800,
    "rentalPrice5Day": 12900,
    "rentalPrice7Day": 15500,
    "retailValue": 82000,
    "securityDeposit": 7000,
    "featured": true,
    "signature": true,
    "isNewArrival": true,
    "images": [
      "/images/tuxedo-midnight-bandhgala.jpg",
      "/images/campaign-royal-couple.jpg",
      "/images/b2b-couture-showroom.jpg"
    ],
    "deliveryLeadDays": 3,
    "includes": [
      "Velvet Peak-Lapel Jacket",
      "Tailored Black Trousers",
      "Silk Pocket Square",
      "Dress Shirt Option"
    ],
    "sizes": [
      {
        "size": "S",
        "stockQty": 2,
        "chest": "38\"",
        "waist": "32\"",
        "length": "29\""
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "40\"",
        "waist": "34\"",
        "length": "30\""
      },
      {
        "size": "L",
        "stockQty": 2,
        "chest": "42\"",
        "waist": "36\"",
        "length": "30.5\""
      },
      {
        "size": "XL",
        "stockQty": 1,
        "chest": "44\"",
        "waist": "38\"",
        "length": "31\""
      }
    ],
    "rating": 4.9,
    "reviewsCount": 17,
    "createdAt": "2026-10-22T10:00:00Z"
  },
  {
    "id": "prod-burgundy-jodhpuri",
    "slug": "veer-burgundy-jodhpuri-bandhgala",
    "sku": "AC-M-JD-007",
    "name": "Veer Burgundy Jodhpuri Set",
    "designer": "House of Mewar Heritage",
    "gender": "MEN",
    "category": "Jodhpuri Sets",
    "collectionTag": "The Groom",
    "occasions": [
      "Sangeet",
      "Engagement",
      "Reception",
      "Wedding"
    ],
    "description": "A regal royal Jodhpuri bandhgala sculpted in deep wine velvet with hand-beaded antique gold collar zardozi, custom embossed brass buttons, and crisp ivory pocket styling.",
    "craftNotes": "Pairs seamlessly with burgundy bridal palettes for coordinated couple portraiture.",
    "fabric": "Pure Silk Velvet with Gabardine Trousers",
    "careInstructions": "Professional atelier steam restoration included.",
    "color": "Deep Burgundy",
    "colorHex": "#431A28",
    "rentalPrice3Day": 10500,
    "rentalPrice5Day": 13800,
    "rentalPrice7Day": 16500,
    "retailValue": 92000,
    "securityDeposit": 7000,
    "featured": true,
    "signature": false,
    "isNewArrival": true,
    "images": [
      "/images/jodhpuri-burgundy-royal.jpg",
      "/images/b2b-couture-showroom.jpg",
      "/images/atelier-zardozi-craft.jpg"
    ],
    "deliveryLeadDays": 3,
    "includes": [
      "Embroidered Jodhpuri Jacket",
      "Tailored Trousers",
      "Ivory Silk Pocket Square"
    ],
    "sizes": [
      {
        "size": "S",
        "stockQty": 1,
        "chest": "38\"",
        "waist": "32\"",
        "length": "29\""
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "40\"",
        "waist": "34\"",
        "length": "30\""
      },
      {
        "size": "L",
        "stockQty": 2,
        "chest": "42\"",
        "waist": "36\"",
        "length": "30.5\""
      },
      {
        "size": "XL",
        "stockQty": 1,
        "chest": "44\"",
        "waist": "38\"",
        "length": "31\""
      }
    ],
    "rating": 4.8,
    "reviewsCount": 15,
    "createdAt": "2026-10-25T10:00:00Z"
  },
  {
    "id": "prod-ivory-twilight-lehenga",
    "slug": "alisha-ivory-champagne-lehenga",
    "sku": "AC-W-BL-008",
    "name": "Alisha Ivory Champagne Lehenga",
    "designer": "AmazeCloset Couture Atelier",
    "gender": "WOMEN",
    "category": "Bridal Lehengas",
    "collectionTag": "The Bride",
    "occasions": [
      "Wedding",
      "Engagement",
      "Reception",
      "Church Wedding"
    ],
    "description": "Luminous warm ivory silk tulle kissed with fine antique gold kasab work and sheer hand-scalloped veil edges—tailored for twilight terrace vows and editorial palace ceremonies.",
    "craftNotes": "Lightweight layered drape designed for brides who value effortless movement alongside unmistakable grandeur.",
    "fabric": "Pure Tissue Silk & Hand-Embroidered Tulle",
    "careInstructions": "Specialist dry cleaning performed after return; handle beadwork with care.",
    "color": "Warm Ivory",
    "colorHex": "#F6F0E8",
    "rentalPrice3Day": 19500,
    "rentalPrice5Day": 25500,
    "rentalPrice7Day": 31000,
    "retailValue": 210000,
    "securityDeposit": 14000,
    "featured": true,
    "signature": false,
    "isNewArrival": true,
    "images": [
      "/images/hero-bride-twilight.jpg",
      "/images/campaign-royal-couple.jpg",
      "/images/atelier-zardozi-craft.jpg"
    ],
    "deliveryLeadDays": 4,
    "includes": [
      "Ivory Couture Lehenga",
      "Sculpted Blouse",
      "Sweeping Organza Dupatta",
      "Archival Box"
    ],
    "sizes": [
      {
        "size": "XS",
        "stockQty": 1,
        "chest": "32\"",
        "waist": "26\"",
        "hip": "36\"",
        "length": "42\""
      },
      {
        "size": "S",
        "stockQty": 2,
        "chest": "34\"",
        "waist": "28\"",
        "hip": "38\"",
        "length": "42\""
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "36\"",
        "waist": "30\"",
        "hip": "40\"",
        "length": "43\""
      }
    ],
    "rating": 5,
    "reviewsCount": 14,
    "createdAt": "2026-11-01T10:00:00Z"
  },
  {
    "id": "prod-royal-velvet-reception-dress",
    "slug": "ira-champagne-draped-indowestern",
    "sku": "AC-W-IW-009",
    "name": "Ira Champagne Indo-Western Edit",
    "designer": "Maison Deva Studio",
    "gender": "WOMEN",
    "category": "Indo-Western Wear",
    "collectionTag": "The Celebration Edit",
    "occasions": [
      "Sangeet",
      "Reception",
      "Birthday",
      "Special Celebrations"
    ],
    "description": "Fluid contemporary couture blending structured corset tailoring with a liquid champagne drape inspired by classic Indian silhouette heritage.",
    "craftNotes": "Effortlessly transitions from rooftop cocktail sangeets to black-tie evening celebrations.",
    "fabric": "Crushed Silk Satin & Metallic Hand-Embroidery",
    "careInstructions": "Return on padded hanger inside breathable garment cover.",
    "color": "Soft Beige",
    "colorHex": "#D9CBBB",
    "rentalPrice3Day": 9200,
    "rentalPrice5Day": 12000,
    "rentalPrice7Day": 14600,
    "retailValue": 78000,
    "securityDeposit": 6000,
    "featured": false,
    "signature": false,
    "isNewArrival": true,
    "images": [
      "/images/gown-champagne-reception.jpg",
      "/images/saree-banarasi-gold.jpg"
    ],
    "deliveryLeadDays": 3,
    "includes": [
      "Draped Couture Ensemble",
      "Structured Belt",
      "Garment Cover"
    ],
    "sizes": [
      {
        "size": "XS",
        "stockQty": 1,
        "chest": "32\"",
        "waist": "25\"",
        "length": "58\""
      },
      {
        "size": "S",
        "stockQty": 2,
        "chest": "34\"",
        "waist": "27\"",
        "length": "58\""
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "36\"",
        "waist": "29\"",
        "length": "59\""
      },
      {
        "size": "L",
        "stockQty": 1,
        "chest": "38\"",
        "waist": "31\"",
        "length": "59\""
      }
    ],
    "rating": 4.8,
    "reviewsCount": 11,
    "createdAt": "2026-11-04T10:00:00Z"
  },
  {
    "id": "prod-obsidian-couple-sherwani",
    "slug": "kabir-midnight-velvet-sherwani",
    "sku": "AC-M-SH-010",
    "name": "Kabir Midnight Velvet Sherwani",
    "designer": "Sartorial Noir Mumbai",
    "gender": "MEN",
    "category": "Indo-Western Outfits",
    "collectionTag": "The Groom",
    "occasions": [
      "Reception",
      "Sangeet",
      "Wedding",
      "Nikah"
    ],
    "description": "Deep midnight-black velvet sherwani detailed with restrained antique gold cuff and collar filigree, tailored to pair dramatically beside ivory and gold bridal couture.",
    "craftNotes": "Designed for cinematic evening light and timeless monochrome reception portraiture.",
    "fabric": "Pure Mulberry Silk Velvet",
    "careInstructions": "Specialist dry cleaning included.",
    "color": "Midnight Black",
    "colorHex": "#242020",
    "rentalPrice3Day": 13200,
    "rentalPrice5Day": 17400,
    "rentalPrice7Day": 21000,
    "retailValue": 118000,
    "securityDeposit": 8500,
    "featured": false,
    "signature": false,
    "isNewArrival": false,
    "images": [
      "/images/campaign-royal-couple.jpg",
      "/images/tuxedo-midnight-bandhgala.jpg"
    ],
    "deliveryLeadDays": 3,
    "includes": [
      "Velvet Sherwani",
      "Fitted Trousers",
      "Silk Pocket Square"
    ],
    "sizes": [
      {
        "size": "S",
        "stockQty": 1,
        "chest": "38\"",
        "waist": "32\"",
        "length": "42\""
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "40\"",
        "waist": "34\"",
        "length": "43\""
      },
      {
        "size": "L",
        "stockQty": 2,
        "chest": "42\"",
        "waist": "36\"",
        "length": "44\""
      }
    ],
    "rating": 4.9,
    "reviewsCount": 16,
    "createdAt": "2026-11-06T10:00:00Z"
  },
  {
    "id": "prod-heritage-bridal-colonnade",
    "slug": "maharani-royal-red-bridal-lehenga",
    "sku": "AC-W-BL-011",
    "name": "Maharani Royal Zardozi Lehenga",
    "designer": "AmazeCloset Couture Atelier",
    "gender": "WOMEN",
    "category": "Reception Dresses",
    "collectionTag": "The Bride",
    "occasions": [
      "Wedding",
      "Reception",
      "Engagement"
    ],
    "description": "A monumental bridal statement crafted with layered heirloom arches embroidered in antique gold bullion over deep crimson-burgundy velvet, complete with double cathedral dupatta draping.",
    "craftNotes": "Signature campaign silhouette engineered for effortless grace through long ceremonies.",
    "fabric": "Heirloom Velvet & Double Organza Veil",
    "careInstructions": "Professional atelier restoration included.",
    "color": "Crimson Burgundy",
    "colorHex": "#5B1A26",
    "rentalPrice3Day": 21500,
    "rentalPrice5Day": 28000,
    "rentalPrice7Day": 34000,
    "retailValue": 240000,
    "securityDeposit": 15000,
    "featured": false,
    "signature": false,
    "isNewArrival": true,
    "images": [
      "/images/hero-bride-colonnade.jpg",
      "/images/bridal-burgundy-lehenga.jpg",
      "/images/atelier-zardozi-craft.jpg"
    ],
    "deliveryLeadDays": 4,
    "includes": [
      "Royal Velvet Lehenga",
      "Bridal Choli",
      "Two Matching Dupattas",
      "Archival Vault Box"
    ],
    "sizes": [
      {
        "size": "S",
        "stockQty": 1,
        "chest": "34\"",
        "waist": "28\"",
        "hip": "38\"",
        "length": "42\""
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "36\"",
        "waist": "30\"",
        "hip": "40\"",
        "length": "43\""
      },
      {
        "size": "L",
        "stockQty": 1,
        "chest": "38\"",
        "waist": "32\"",
        "hip": "42\"",
        "length": "43\""
      }
    ],
    "rating": 5,
    "reviewsCount": 12,
    "createdAt": "2026-11-08T10:00:00Z"
  },
  {
    "id": "prod-festive-kurta-ensemble",
    "slug": "aarav-royal-suit-kurta-edit",
    "sku": "AC-M-KS-012",
    "name": "Aarav Silk Suit & Kurta Edit",
    "designer": "House of Mewar Heritage",
    "gender": "MEN",
    "category": "Wedding Suits",
    "collectionTag": "The Wedding Guest",
    "occasions": [
      "Haldi",
      "Mehendi",
      "Corporate Events",
      "Special Celebrations"
    ],
    "description": "Tailored raw silk ceremonial tailoring offering effortless sophistication across daytime wedding rituals, cocktail evenings, and formal celebrations.",
    "craftNotes": "Clean architectural silhouette finished with understated metallic buttons and hand-tacked lapel rolls.",
    "fabric": "Pure Tussar & Mulberry Raw Silk",
    "careInstructions": "Professional dry clean handled on return.",
    "color": "Charcoal Ivory",
    "colorHex": "#242020",
    "rentalPrice3Day": 7800,
    "rentalPrice5Day": 10200,
    "rentalPrice7Day": 12400,
    "retailValue": 64000,
    "securityDeposit": 5000,
    "featured": false,
    "signature": false,
    "isNewArrival": false,
    "images": [
      "/images/jodhpuri-burgundy-royal.jpg",
      "/images/groom-ivory-sherwani.jpg"
    ],
    "deliveryLeadDays": 3,
    "includes": [
      "Tailored Silk Jacket",
      "Matching Trousers",
      "Pocket Square"
    ],
    "sizes": [
      {
        "size": "S",
        "stockQty": 2,
        "chest": "38\"",
        "waist": "32\"",
        "length": "29\""
      },
      {
        "size": "M",
        "stockQty": 2,
        "chest": "40\"",
        "waist": "34\"",
        "length": "30\""
      },
      {
        "size": "L",
        "stockQty": 2,
        "chest": "42\"",
        "waist": "36\"",
        "length": "30.5\""
      },
      {
        "size": "XL",
        "stockQty": 1,
        "chest": "44\"",
        "waist": "38\"",
        "length": "31\""
      }
    ],
    "rating": 4.8,
    "reviewsCount": 19,
    "createdAt": "2026-11-10T10:00:00Z"
  }
];


export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

/** Up to four other pieces of the same gender, in catalogue order, for the "Similar Ensembles" strip. */
export function similarTo(product: Product, count = 4): Product[] {
  return PRODUCTS.filter((p) => p.id !== product.id && p.gender === product.gender).slice(0, count);
}
