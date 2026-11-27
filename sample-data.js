/* Configurable demo content. Add categories here as the platform expands.
   Portfolio src values are local paths relative to index.html (for example,
   assets/portfolio/amara-lookbook.svg); keep demo images inside this project. */
window.MSB_DATA = {
  categories: [
    { id: 'photography', name: 'Photography', specialties: ['Fashion editorials', 'Product photography', 'Studio portraits', 'Campaigns'], assessmentLabel: 'Photography assessment' },
    { id: 'graphic-design', name: 'Graphic design', specialties: ['Brand identity', 'Digital design'], assessmentLabel: 'Design assessment' },
    { id: 'content-creation', name: 'Content creation', specialties: ['Social content', 'Copywriting'], assessmentLabel: 'Content assessment' }
  ],
  retailer: { name: 'Mirembe Studio', location: 'Kampala, Uganda', description: 'Independent fashion label creating thoughtful everyday pieces.' },
  businesses: [
    { name: 'Mirembe Studio', type: 'Independent fashion label', location: 'Kampala', need: 'Lookbooks · campaign photography', mark: 'MS', tone: 'green' },
    { name: 'Kintu Market', type: 'Fashion & accessories retailer', location: 'Kampala', need: 'Product photography · online catalogues', mark: 'KM', tone: 'amber' },
    { name: 'Nambi Collective', type: 'Contemporary clothing boutique', location: 'Entebbe', need: 'New arrivals · seasonal campaigns', mark: 'NC', tone: 'rose' }
  ],
  photographers: [
    { id: 'amara', name: 'Amara Nansubuga', location: 'Kampala', category: 'Photography', specialty: 'Fashion editorials · Product photography', intro: 'I create warm, confident images for independent fashion labels, with a focus on natural light and considered styling.', skill: '4.8', performance: null, history: 0, color: 'coral', initials: 'AN', experience: '3 years', availability: 'Open to select projects', photos: [
      { title: 'Soft Form', description: 'Linen editorial · Natural light', src: 'assets/portfolio/amara-lookbook.svg' },
      { title: 'Sunday Edit', description: 'Lookbook · Studio styling', src: 'assets/portfolio/amara-linen.svg' },
      { title: 'New Season', description: 'Campaign · Ready-to-wear', src: 'assets/portfolio/amara-campaign.svg' },
      { title: 'Quiet Texture', description: 'Product study · Fabric details', src: 'assets/portfolio/amara-texture.svg' }
    ] },
    { id: 'brian', name: 'Brian Kato', location: 'Entebbe', category: 'Photography', specialty: 'Studio portraits · Campaigns', intro: 'Portrait and campaign photographer helping emerging brands build a consistent visual story.', skill: '4.5', performance: '4.9', history: 12, color: 'blue', initials: 'BK', experience: '6 years', availability: 'Available from next month', photos: [
      { title: 'Blue Hour', description: 'Campaign portrait · Outdoor', src: 'assets/portfolio/brian-city.svg' },
      { title: 'Modern Muse', description: 'Studio portrait · Editorial', src: 'assets/portfolio/brian-portrait.svg' },
      { title: 'The Lookbook', description: 'Fashion story · Collection', src: 'assets/portfolio/brian-lookbook.svg' },
      { title: 'Studio Notes', description: 'Portrait series · Softbox', src: 'assets/portfolio/brian-studio.svg' }
    ] },
    { id: 'nina', name: 'Nina Achieng', location: 'Kampala', category: 'Photography', specialty: 'Product photography · E-commerce', intro: 'Clean, colour-true product images designed to make online collections feel tangible.', skill: '4.2', performance: '4.7', history: 6, color: 'lilac', initials: 'NA', experience: '4 years', availability: 'Available now', photos: [
      { title: 'Everyday Objects', description: 'Accessories · Clean backdrop', src: 'assets/portfolio/nina-accessories.svg' },
      { title: 'Soft Goods', description: 'Product set · Warm neutrals', src: 'assets/portfolio/nina-flatlay.svg' },
      { title: 'Form Study', description: 'Still life · Shape and light', src: 'assets/portfolio/nina-jewellery.svg' },
      { title: 'Colour Story', description: 'E-commerce · New arrivals', src: 'assets/portfolio/nina-colour-story.svg' }
    ] }
  ],
  projects: [
    { id: 'collection', title: 'New collection lookbook', business: 'Mirembe Studio', category: 'Photography', type: 'Fashion editorial', budget: 'UGX 450,000', deadline: 'Dec 12, 2026', status: 'Open', description: 'Create an expressive lookbook for our new collection of hand-finished linen pieces.', deliverables: '12 edited images · 2 short portrait crops', requirements: ['Fashion editorial experience', 'Natural light preferred', 'Usage for web and social'], applicants: ['amara', 'brian'] },
    { id: 'catalogue', title: 'Online store product set', business: 'Kintu Market', category: 'Photography', type: 'Product photography', budget: 'UGX 280,000', deadline: 'Dec 18, 2026', status: 'Open', description: 'Photograph 20 accessories on a clean neutral background for our online shop.', deliverables: '20 edited product images', requirements: ['Consistent clean backgrounds', 'Colour accurate edits', 'Web-ready exports'], applicants: ['nina'] },
    { id: 'campaign', title: 'Weekend campaign portraits', business: 'Mirembe Studio', category: 'Photography', type: 'Campaign', budget: 'UGX 600,000', deadline: 'Jan 8, 2027', status: 'Open', description: 'A small campaign shoot showing the collection in an everyday city setting.', deliverables: '8 campaign images · 4 social crops', requirements: ['On-location portrait work', 'Half-day shoot', 'Social media crops'], applicants: ['brian', 'amara'] },
    { id: 'accessories', title: 'Handcrafted accessories story', business: 'Kintu Market', category: 'Photography', type: 'Product photography', budget: 'UGX 320,000', deadline: 'Jan 14, 2027', status: 'Open', description: 'Build a fresh set of images for locally made bags and jewellery, with detail shots that show the materials.', deliverables: '15 edited images · 5 detail crops', requirements: ['Product styling', 'Texture and detail photography', 'White and lifestyle backgrounds'], applicants: ['nina', 'amara'] },
    { id: 'seasonal', title: 'Seasonal arrivals editorial', business: 'Nambi Collective', category: 'Photography', type: 'Fashion editorial', budget: 'UGX 520,000', deadline: 'Jan 22, 2027', status: 'Open', description: 'Photograph a compact seasonal edit for our boutique launch, featuring local models and Ugandan-made pieces.', deliverables: '10 edited editorial images', requirements: ['Fashion and portrait work', 'Half-day shoot in Entebbe', 'Web and social usage'], applicants: ['brian'] }
  ],
  samplePortfolioAdditions: [
    { title: 'Golden Hour Edit', description: 'Outdoor fashion portrait · Warm light', src: '' },
    { title: 'Details in Linen', description: 'Fabric study · Close-up product work', src: '' },
    { title: 'The New Classic', description: 'Editorial portrait · Contemporary styling', src: '' }
  ],
  assessments: [
    { title: 'Portfolio assessment', score: '4.8 / 5', note: 'Strong composition, consistent colour, and confident product styling.' },
    { title: 'Practical skills test', score: '4.7 / 5', note: 'Completed a timed product-lighting exercise with clear technical control.' },
    { title: 'Mentor review', score: '4.9 / 5', note: 'Demonstrates thoughtful preparation, creative judgement, and professional knowledge.' }
  ]
};
