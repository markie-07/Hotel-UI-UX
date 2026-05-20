import { Villa } from '../types';

export const ALL_VILLAS: Villa[] = [
  {
    id: 'grand-penthouse',
    name: 'Grand Penthouse',
    title: 'The Grand Penthouse Amalfi',
    location: 'Amalfi Coast, Italy',
    region: 'Amalfi Coast',
    country: 'Italy',
    pricePerNight: 2450,
    rating: 4.96,
    reviewCount: 124,
    capacityGuests: 4,
    bedrooms: 2,
    bathrooms: 2.5,
    squareFeet: 2400,
    isFeatured: true,
    featuredTag: 'Royal Selection',
    description: 'Perched high above the azure waters of the Amalfi Coast, the Grand Penthouse offers an unparalleled sanctuary of quiet luxury. This meticulously designed space blends minimalist architecture with warm, inviting textures.',
    detailedDescription: 'Wake up to panoramic views of the coastline from your king-sized bed, enjoy a morning espresso on the private terrace, or unwind in the marble soaking tub as the sun sets. Every detail, from the curated artwork to the bespoke furnishings, has been selected to ensure an unforgettable retreat. Experience Amalfi in true opulence, complete with your own private butler and custom wellness packages.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAB8m9NbsgDT0MF9idKumXrGFBmOm5Z1VIelgdWroQEOjKpeD4aFsDToMCoFFDcu10sdjep7TC42BdR7WaINXj9yDm_-B9mexGJRC3sPok3lhy36s7fz49UwDiRH_RSq-VNSCNiAL9VBWoVCrbq_AjgWfapZDY7M1-cCZdQ6qeisCI_dyLuE23pkrLwlUH96ht8U1P0_2o7PaujPDHYHuaW68Fjc1kZnHzGMxJRq88wHE8mWWFiGDrlpVNI2ZNDlwl6yANLb06dAEVm',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDcqSC-nMea0R8wJwfgXLeWLvO9mzKrCaWTxooccOX9VeuA0O3uSHmVU0qxaCJJAiaEs0gep2ICmluLmf2MhEQ6u4cKXmv5oEz068fvs9Bpwjk4nakL-btWLGIRhKlbRHuNbS_WyNv05gGG207-pvRlvMKaDWtdQ5mUQ6WifzIDiQYkAXSJNbi2leNvgiSmpjA4eLSOqwn4rVxLhJt-JtV09aSkYClIq4Tbk_wyP3-Xv1lxz4emSVMpq47D-uElMpKSmHqi3wR5j70n',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAw0OS7GSgexF_UXflFYttXfLGXD1-QS61c5u76gRqJGFmoUiwixYyozJ-LnnJLxVM9Hwp1NrNMpDlKxZ9FDU4mbLGvTV4WfqQ4uu5asHsmWS_RXA2DeiDyW8NVGPYT0zOsgPZ4UgB8xK5uSHmWbLKHE9fu2wA6UoUd5lV5ITarDjPhVt3xLQlw7pU7QjCGjhIJNeFEQYExpftifE-9rD89le2QV3jCZaw96trmu-A0uoTaNhlWWfVd7NF438VIcbGAXUYhGdb3u1AJ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCgQYNQUVGXKEPHNa7-_AiGeGs-ydt2fF5i3JMDOuj-qri8Oqkst-nLI42RsoDAWb3Qxi_xNzhXOfMjH7g2v4cvodSyKg2lp0E5KDD2Ng0NJo7rViAKDgU4XcM3SBiGfOUxweXLerekhvxtldrURtFOAJgH-SOKvsGnEA0KzsQ2p4Pp-UN583YEutj_jeZjKVLe6A71wun1t-T1U9gg3Ia7-9y1Ib1GAzFgVfr6iesDiMgbq_14PQskKBdZalboqRLEWHyGL_ZGelp8'
    ],
    amenities: [
      { id: 'pool', name: 'Private Plunge Pool', icon: 'Waves', description: 'A temperature-controlled infinity edge pool on your private terrace.', isFeatured: true },
      { id: 'butler', name: '24/7 Butler Service', icon: 'UserCheck', description: 'Dedicated staff available round-the-clock for personalized requests.', isFeatured: true },
      { id: 'spa', name: 'In-Room Spa Treatments', icon: 'Sparkles', description: 'Bespoke massages and wellness therapies in the privacy of your suite.', isFeatured: true },
      { id: 'minibar', name: 'Curated Mini Bar', icon: 'Wine', description: 'Complimentary premium spirits, local wines, and artisanal snacks.', isFeatured: true },
      { id: 'wifi', name: 'Premium High-Speed Wi-Fi', icon: 'Wifi', isFeatured: false },
      { id: 'ac', name: 'Climate Control A/C', icon: 'Snowflake', isFeatured: false },
      { id: 'bath', name: 'Marble Freestanding Tub', icon: 'ShowerHead', isFeatured: false }
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Sarah M.',
        avatar: 'SM',
        date: 'October 2025',
        rating: 5,
        content: 'Absolutely breathtaking. The photos do not do it justice. The attention to detail in the suite is impeccable, and the private pool overlooking the sea was the highlight of our trip. The concierge team anticipated our every need.'
      },
      {
        id: 'rev-2',
        author: 'James D.',
        avatar: 'JD',
        date: 'September 2025',
        rating: 5,
        content: 'A true oasis of calm. We spent most of our days just lounging on the terrace. The bed was incredibly comfortable, and the daily breakfast spread was phenomenal. Worth every penny for a special occasion.'
      },
      {
        id: 'rev-3',
        author: 'Elena R.',
        avatar: 'ER',
        date: 'August 2025',
        rating: 4.8,
        content: 'Unparalleled privacy and first-rate hospitality. Having a dedicated butler made scheduling Amalfi boating trips completely seamless. The design is spectacular.'
      }
    ]
  },
  {
    id: 'ocean-edge-pavilion',
    name: 'The Ocean Edge Pavilion',
    title: 'Ocean Edge Cliff Pavilion',
    location: 'Positano, Italy',
    region: 'Amalfi Coast',
    country: 'Italy',
    pricePerNight: 1250,
    rating: 4.91,
    reviewCount: 98,
    capacityGuests: 2,
    bedrooms: 1,
    bathrooms: 1.5,
    squareFeet: 1600,
    isFeatured: true,
    featuredTag: 'Cliffside Oasis',
    description: 'Perched on dramatic coastal cliffs, this expansive pavilion offers uninterrupted panoramic views of the sea, featuring a private infinity plunge pool and airy interior living spaces designed for profound relaxation.',
    detailedDescription: 'The Ocean Edge Pavilion combines classic Amalfi stone craftsmanship with modern glass facades. Step onto the open-air terraza framed by sweeping views of Positano’s sparkling blue waves. Includes private sunbeds, high-end audiovisual arrays, and direct trail access to hidden tidal beaches.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBITdyBYNSOC-4LL3CZRk0H40Fh4ufzDEJsea4nFjm-_p4hSb5IdeU_qbhBB8SRBb6VChlCTbK4bSpkwCPBLDVQvd0Zox_EnkBdsy_72TRqiJWkXcBAsjqvXaOT33SgO892aP3HzGx8Pu01NewNSiD-5WefytNrAifcVcwZQzmo8KwNp3BM6O0qAZppOddyREburgy1v42Sv6WykC-T96J_4xQGbTOaQRXmeDZUWxaY04H91clttYXATWrzy31uwL9fQ6v3z401V9g5',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBITdyBYNSOC-4LL3CZRk0H40Fh4ufzDEJsea4nFjm-_p4hSb5IdeU_qbhBB8SRBb6VChlCTbK4bSpkwCPBLDVQvd0Zox_EnkBdsy_72TRqiJWkXcBAsjqvXaOT33SgO892aP3HzGx8Pu01NewNSiD-5WefytNrAifcVcwZQzmo8KwNp3BM6O0qAZppOddyREburgy1v42Sv6WykC-T96J_4xQGbTOaQRXmeDZUWxaY04H91clttYXATWrzy31uwL9fQ6v3z401V9g5',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBGYu5kqmdWfAInXYBz1b2p5q7jn4z2sf0wVZguNlAssMxy4pG_NflYxAaXdL6OB39nP7N9XuyFXG5OuqmWhhP-fAyaOgq_JbqmNQbAxFRJpFJZc-9dQ7DhEWvAxRaUCWNQMIInGCGYsJzgmdLfTCGcRGwtanu7qa_5EEJxlqhIGM105TBBFiR_WzZ-EVbMHLhK2f7uDVYfZcRlgU9cvdbwMAsBJoVTymulBTAbAHqeWZkHoshmStLtHfhoRJhpybOBy1e4ncBeJAiX'
    ],
    amenities: [
      { id: 'pool', name: 'Private Pool', icon: 'Waves', isFeatured: true },
      { id: 'wifi', name: 'Wi-Fi Included', icon: 'Wifi', isFeatured: true },
      { id: 'ac', name: 'Air Conditioning', icon: 'Snowflake', isFeatured: true },
      { id: 'sea_view', name: '100% Sea View', icon: 'Compass', isFeatured: false }
    ],
    reviews: [
      {
        id: 'rev-4',
        author: 'Marcus Aurel',
        avatar: 'MA',
        date: 'July 2025',
        rating: 5,
        content: 'Watching the twilight swell from the edge pool was deeply meditative. Exceptional cleanliness.'
      }
    ]
  },
  {
    id: 'botanical-canopy-suite',
    name: 'Botanical Canopy Suite',
    title: 'Secluded Botanical Canopy Suite',
    location: 'Capri, Italy',
    region: 'Capri Island',
    country: 'Italy',
    pricePerNight: 850,
    rating: 5.0,
    reviewCount: 41,
    capacityGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 1100,
    isFeatured: false,
    description: 'Nestled amidst lush ancient estate gardens in Capri, offering secluded privacy, modern neutral stone decors, and an intimate romantic connection with Mediterranean flora.',
    detailedDescription: 'The Botanical Canopy Suite offers floor-to-ceiling windows shaded by olive branches. It includes complimentary gourmet daily breakfasts served on your private patio, private spa entry passes, and absolute quiet away from tourist harbors.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnjhL3194HPRyAIsNKRirpvBxCax3juEu86jj7_fJHrThKP7X6dR2jzRKPEYBXOP56GgHX3VxCwu3DtaFvFdkzM2DN7bG1CuwamvtxAVBRtaC1DSx3yi_9vi2PJEiHJY3XG47_PYeukc-Ao4W1pdDSO0_TJTOOBaDCZ_iYuUPev3242vN5nX5FX3Gmsu6PggGWu4TSa-aqwqEZa2CdhaxUhXdeeenZ86LSbOIsIbPf9aXnNyNYONx2Z5Md888t3Aktg0ZwZAZuHkaL',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCnjhL3194HPRyAIsNKRirpvBxCax3juEu86jj7_fJHrThKP7X6dR2jzRKPEYBXOP56GgHX3VxCwu3DtaFvFdkzM2DN7bG1CuwamvtxAVBRtaC1DSx3yi_9vi2PJEiHJY3XG47_PYeukc-Ao4W1pdDSO0_TJTOOBaDCZ_iYuUPev3242vN5nX5FX3Gmsu6PggGWu4TSa-aqwqEZa2CdhaxUhXdeeenZ86LSbOIsIbPf9aXnNyNYONx2Z5Md888t3Aktg0ZwZAZuHkaL',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCCOo2jIZk7i1Mi6FfU3kUOXC61c4gHmIJxMC0mSqyNIzI_fkf_zvUsBm--4VLMGNadr07ZLzGQRAmp39NGsIXqemhBu4wTdNa3HgzRaCgt1b1Ih_yY4fN8ZbkPU4Yyl1mzCzGGBhOTuFV5d9iZKy-xpb9Uqy-VmSZYScgJYdD2KLE08sG5t2UmyvIt_VNXe8vex7C7WnynRcAVD1E8HrlHQcaRLa-txHpXHV3MuVhVOTlK-n70zN-omTT_Eh7F1G_aiezbtcKKeiC_'
    ],
    amenities: [
      { id: 'bfast', name: 'Gourmet Breakfast', icon: 'Coffee', isFeatured: true },
      { id: 'spa', name: 'Spa Access Included', icon: 'Sparkles', isFeatured: true },
      { id: 'gardens', name: 'Private Estate Gardens', icon: 'Trees', isFeatured: false }
    ],
    reviews: [
      {
        id: 'rev-5',
        author: 'Lina Weiss',
        avatar: 'LW',
        date: 'September 2025',
        rating: 5,
        content: 'Truly magical gardens. It felt incredibly private, like we had the entire hillside to ourselves.'
      }
    ]
  },
  {
    id: 'heritage-loft',
    name: 'The Heritage Loft',
    title: 'The Heritage Modern Loft',
    location: 'Ravello, Italy',
    region: 'Amalfi Coast',
    country: 'Italy',
    pricePerNight: 620,
    rating: 4.88,
    reviewCount: 35,
    capacityGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 950,
    isFeatured: false,
    description: 'A masterclass in modern rustic architecture, featuring double-height exposed beams, local ceramic artisanal accents, and high-end freestanding baths looking onto wild lemon terraces.',
    detailedDescription: 'Step into historical charm reimagined for modern luxury. The Heritage Loft highlights historic vaulted brickwork flawlessly integrated with slick smart-home interfaces, a custom sound system, and organic local bath products.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQs-_EtEKoXT0yPGBHx6k09-FsEswIOL7FRqOJuNEhqFqEavL1uQCdYLkVDxE0LByITUeoQ_HCKZHHmPuX88DznttH4UPgX-BmWIGaYXieQ3ChOkBphZP5l2GHrPB5lHnpCt4r2MJepS3zNC-s0rKHgoeEHkiDQIehGSW20g9umtXmptOJXu5moOrWOlnvnOy_qKz9IvpTpXYjis-czpEHn-Uz0P9WdFMITLMi14hNdTzkbTJGT_VeAJr8gelcm0mhXVSzgvE3rwWL',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDQs-_EtEKoXT0yPGBHx6k09-FsEswIOL7FRqOJuNEhqFqEavL1uQCdYLkVDxE0LByITUeoQ_HCKZHHmPuX88DznttH4UPgX-BmWIGaYXieQ3ChOkBphZP5l2GHrPB5lHnpCt4r2MJepS3zNC-s0rKHgoeEHkiDQIehGSW20g9umtXmptOJXu5moOrWOlnvnOy_qKz9IvpTpXYjis-czpEHn-Uz0P9WdFMITLMi14hNdTzkbTJGT_VeAJr8gelcm0mhXVSzgvE3rwWL'
    ],
    amenities: [
      { id: 'wifi', name: 'Premium Wi-Fi', icon: 'Wifi', isFeatured: true },
      { id: 'bar', name: 'Open Minibar', icon: 'Wine', isFeatured: true },
      { id: 'tub', name: 'Freestanding Stone Tub', icon: 'ShowerHead', isFeatured: false }
    ],
    reviews: [
      {
        id: 'rev-6',
        author: 'Tom Claudius',
        avatar: 'TC',
        date: 'August 2025',
        rating: 4.80,
        content: 'Fascinating architecture. Deeply rustic yet extraordinarily comfortable. Exceptional views from the deep soaking tub!'
      }
    ]
  },
  {
    id: 'grand-atrium-villa',
    name: 'The Grand Atrium Villa',
    title: 'The Grand Atrium Ocean Villa',
    location: 'Capri, Italy',
    region: 'Capri Island',
    country: 'Italy',
    pricePerNight: 3500,
    rating: 4.98,
    reviewCount: 74,
    capacityGuests: 6,
    bedrooms: 3,
    bathrooms: 3.5,
    squareFeet: 4200,
    isFeatured: true,
    featuredTag: 'Flagship Villa',
    description: 'A sprawling architectural masterpiece boasting an interior olive atrium courtyard, private professional chef kitchen, and a wraparound sunset terrace redefining high hospitality.',
    detailedDescription: 'The Grand Atrium Villa is the crown jewel of our estate, housing 3 massive master wings. It boasts a professional kitchen for custom in-villa catering, discrete 24/7 dedicated butler quarters, and a magnificent cascading heated pool that sits over the cliff face.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyv9fDl-3GSknsmF3naR7KAjL4AUowYDrudvqJJz4anyu2wLqDElYvYxT1nH7xBlr4ASYbIY8gkT-jYFhqddAa_eLem1PdMHAQmOi_DqwC0lcG-cz4QqQjbsCrzP8ItPiz0hC-JFjQfYdnnsDTv9b9wsXjJlhKtAm003d-GcyXf33CV3Ok5MzG7Rj5wzib2yYiQFv_M3Vwi0LvtULcvkH7K1LSJIR8-PPGZPKPdXjVvLhQq7dGr2cSUr9Ulri2yyftKKNBiaiGDDbe',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAyv9fDl-3GSknsmF3naR7KAjL4AUowYDrudvqJJz4anyu2wLqDElYvYxT1nH7xBlr4ASYbIY8gkT-jYFhqddAa_eLem1PdMHAQmOi_DqwC0lcG-cz4QqQjbsCrzP8ItPiz0hC-JFjQfYdnnsDTv9b9wsXjJlhKtAm003d-GcyXf33CV3Ok5MzG7Rj5wzib2yYiQFv_M3Vwi0LvtULcvkH7K1LSJIR8-PPGZPKPdXjVvLhQq7dGr2cSUr9Ulri2yyftKKNBiaiGDDbe',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC54zCKx5yxIgn76X1-cAQac4-HP4Z6hQf-OS3DhVVJFM1lzaQAfpYqTeYRQKXzcZQdRkkOGFFb5bj94Jk9YCegBynVCoXuBJGoKi5DmW3fJT7oKN2sn1LSL0xlVlwD504bvhBpzKGdXKpRcmP0wjo3BDCLsWYCyRkfa00TjzJjZJiTatYP4CU_bhKAcWehDA2jsCQAHOVHkdJL6hfrFyUVBxSl83N6n2Uy8nXO_ymSE5FQ6naa0FQP-nnfUHBx2wy2_HMwctP7RZhW'
    ],
    amenities: [
      { id: 'chef', name: 'Chef Kitchen', icon: 'Utensils', isFeatured: true },
      { id: 'butler', name: 'Dedicated Butler', icon: 'UserCheck', isFeatured: true },
      { id: 'pool', name: 'Heated Cascading Pool', icon: 'Waves', isFeatured: true },
      { id: 'view', name: 'Panoramic Sea & Cliff view', icon: 'Compass', isFeatured: false }
    ],
    reviews: [
      {
        id: 'rev-7',
        author: 'Julian Sterling',
        avatar: 'JS',
        date: 'July 2025',
        rating: 5,
        content: 'Exceeded all definitions of luxury. Chef Giovanni prepared a custom 5-course sea tasting under the stars.'
      }
    ]
  },
  {
    id: 'horizon-suite',
    name: 'The Horizon Suite',
    title: 'The Horizon Panoramic Suite',
    location: 'Ravello, Italy',
    region: 'Amalfi Coast',
    country: 'Italy',
    pricePerNight: 850,
    rating: 4.90,
    reviewCount: 63,
    capacityGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 1200,
    isFeatured: false,
    description: 'A sprawling modern one-bedroom estate suite offering wide panoramic ocean vistas from a pristine teakwood sun deck.',
    detailedDescription: 'Designed in a modernist Scandinavian-Mediterranean dialect. Features floor-to-ceiling panoramic slide doors, double vanity marble bathrooms, pre-stocked vintage wine coolers, and custom scent aromatherapy selectors.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCOo2jIZk7i1Mi6FfU3kUOXC61c4gHmIJxMC0mSqyNIzI_fkf_zvUsBm--4VLMGNadr07ZLzGQRAmp39NGsIXqemhBu4wTdNa3HgzRaCgt1b1Ih_yY4fN8ZbkPU4Yyl1mzCzGGBhOTuFV5d9iZKy-xpb9Uqy-VmSZYScgJYdD2KLE08sG5t2UmyvIt_VNXe8vex7C7WnynRcAVD1E8HrlHQcaRLa-txHpXHV3MuVhVOTlK-n70zN-omTT_Eh7F1G_aiezbtcKKeiC_',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCCOo2jIZk7i1Mi6FfU3kUOXC61c4gHmIJxMC0mSqyNIzI_fkf_zvUsBm--4VLMGNadr07ZLzGQRAmp39NGsIXqemhBu4wTdNa3HgzRaCgt1b1Ih_yY4fN8ZbkPU4Yyl1mzCzGGBhOTuFV5d9iZKy-xpb9Uqy-VmSZYScgJYdD2KLE08sG5t2UmyvIt_VNXe8vex7C7WnynRcAVD1E8HrlHQcaRLa-txHpXHV3MuVhVOTlK-n70zN-omTT_Eh7F1G_aiezbtcKKeiC_'
    ],
    amenities: [
      { id: 'wifi', name: 'Premium Wi-Fi', icon: 'Wifi', isFeatured: true },
      { id: 'terrace', name: 'Coastal Teak Deck', icon: 'Compass', isFeatured: true },
      { id: 'ac', name: 'Smart Climate Control', icon: 'Snowflake', isFeatured: false }
    ],
    reviews: [
      {
        id: 'rev-8',
        author: 'Aris Thorne',
        avatar: 'AT',
        date: 'May 2025',
        rating: 4.90,
        content: 'Clean lines, wonderful smell, extremely comfortable bed. Ideal for winding down after long day-trips.'
      }
    ]
  },
  {
    id: 'oasis-pool-villa',
    name: 'Oasis Pool Villa',
    title: 'Secluded Oasis Pool Villa',
    location: 'Positano, Italy',
    region: 'Amalfi Coast',
    country: 'Italy',
    pricePerNight: 1400,
    rating: 5.0,
    reviewCount: 48,
    capacityGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1850,
    isFeatured: false,
    description: 'Complete absolute sanctuary privacy tucked deep into a dense mountain forest. Features a glorious outdoor temperature-controlled private pool.',
    detailedDescription: 'Escape modern speed in our Oasis. Bordered by stone-walled properties and citrus grooves, the Oasis Pool Villa integrates rich modern slate tiles, sleek matte fireplaces, full automated doors, and luxury outdoor showers.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYqqiHWWlKkOuXJvBn-KtMJKRpw50PKDF3McrAeuz4hKJF4UiddljDiDa_7way0wSaS7ragRPA6ahlfKEMv08s3htIoHYw8VDuj0QB5kTSrd-dafCjbtztjNH5SSRR3t6pJrzLCgDpkpYcJ0bIzF4IJsAEsQKUsrE_nYIGIJc5JAj5UzqSS-BZ75Mr3k1kMZgRX9W1Ya23gqC0UDZOLNWFU6jCvl3vmyi74iBVcLrcMdl8CIbWj1Kx5Xp-6VJWskAgILzdjdMp84NK',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBYqqiHWWlKkOuXJvBn-KtMJKRpw50PKDF3McrAeuz4hKJF4UiddljDiDa_7way0wSaS7ragRPA6ahlfKEMv08s3htIoHYw8VDuj0QB5kTSrd-dafCjbtztjNH5SSRR3t6pJrzLCgDpkpYcJ0bIzF4IJsAEsQKUsrE_nYIGIJc5JAj5UzqSS-BZ75Mr3k1kMZgRX9W1Ya23gqC0UDZOLNWFU6jCvl3vmyi74iBVcLrcMdl8CIbWj1Kx5Xp-6VJWskAgILzdjdMp84NK',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBnhCOdHB6NQEs5oM6PRSu4nFr_idtlc3M5uwEyOtlWcCsUEzaxO00t183n8YRqxjKOQF1A60pxD1PWZ_u8xfpBj5gRpADZFwUvG45P0XnobPaH5GfJgCJ1kyw3r4imCqSQAf5aRSnVAXpXUKn0a8jTbzfhpR9HVBF3LfrXl6V9i2fFOUY6JljYe809BT6rdk5yK3CQWtOB7nDYIS7-o8nUtghE3VElTgCkX-n8mh71b1vGZ9RCFVXiyY9rK6yaSgFm8XgDnmJr9a7r'
    ],
    amenities: [
      { id: 'pool', name: 'Plunge Pool', icon: 'Waves', isFeatured: true },
      { id: 'wifi', name: 'Smart High-Speed Wi-Fi', icon: 'Wifi', isFeatured: true },
      { id: 'fireplace', name: 'Outdoor Slate Fireplace', icon: 'Flame', isFeatured: false }
    ],
    reviews: [
      {
        id: 'rev-9',
        author: 'Daniel Craig',
        avatar: 'DC',
        date: 'June 2025',
        rating: 5.0,
        content: 'This was the most peaceful three days of our lives. Hidden away with birds chirping, yet minutes from the Amalfi ocean ports.'
      }
    ]
  }
];

export const ALL_LOCATIONS = [
  'All Destinations',
  'Amalfi Coast, Italy',
  'Positano, Italy',
  'Capri, Italy',
  'Ravello, Italy'
];

export const AMENITIES_LIST = [
  'Private Pool',
  'Wi-Fi Included',
  'Air Conditioning',
  'Butler Service',
  'Chef Kitchen',
  'Gourmet Breakfast',
  'Spa Access Included'
];
