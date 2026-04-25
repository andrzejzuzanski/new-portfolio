// ============================================================
//  PROJECT DATA
//  Change MEDIA_ROOT if you move the Media folder.
// ============================================================
const MEDIA_ROOT = '../../../Documents/Repos/MonikaPortfolio/MonikaPortfolio/Media/';

const PROJECTS = [
  {
    id: 1,
    title: 'dermaFlex',
    subtitle: 'Business Presentation Design',
    year: '2025',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/Dermaflex/derma_okladka.gif',
    featured: true,
    images: [
      MEDIA_ROOT + 'Projects/Dermaflex/dermatyt.webp',
      MEDIA_ROOT + 'Projects/Dermaflex/ilustrDerma.gif',
      MEDIA_ROOT + 'Projects/Dermaflex/derma_2.webp',
    ],
    description: `
      <h4>Client</h4>
      <p>Chemence Medical – a global medical company specialising in advanced wound closure products. Scope of work: development of a new layout and comprehensive design for business presentations dedicated to partners, sales representatives, and distributors.</p>
      <h4>Project description</h4>
      <p>The objective was to create a visually cohesive and engaging product presentation for DermaFlex – a surgical skin adhesive used by medical professionals. The previous presentation required restructuring and modernisation to better reflect the innovative nature of the product.</p>
      <h4>The design process included</h4>
      <ul>
        <li>Developing a new presentation layout that ensures consistency and clarity</li>
        <li>Using a colour scheme inspired by the DermaFlex product packaging</li>
        <li>Creating original medical illustrations that simplify complex processes</li>
        <li>Preparing realistic product visualisations to highlight key features</li>
        <li>Organising and structuring content in a logical, user-friendly way</li>
      </ul>
      <h4>The result</h4>
      <p>A modern, professional business presentation that is both visually appealing and highly informative. Chemence Medical gained a tool that supports effective product promotion and strengthens trust among partners.</p>
    `,
  },
  {
    id: 2,
    title: 'Liquid Skin',
    subtitle: 'Packaging Design',
    year: '2025',
    categories: ['packaging'],
    cover: MEDIA_ROOT + 'Projects/LiquidSkin/Liquid Skin.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/LiquidSkin/Liquid Skin_tytul.webp',
      MEDIA_ROOT + 'Projects/LiquidSkin/ikony-liquid.gif',
      MEDIA_ROOT + 'Projects/LiquidSkin/Liquid Skin_new old.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>Creation of a new packaging design for the launch of Liquid Skin, as well as redesign of the packaging for an existing product version.</p>
      <h4>Project description</h4>
      <p>The aim was to design a modern, eco-friendly, and visually consistent packaging system for Liquid Skin – a new product entering the medical market. The task also included refreshing the packaging of an already existing version, ensuring both designs aligned under one cohesive brand identity.</p>
      <h4>The design process included</h4>
      <ul>
        <li>Developing a new carton packaging concept, entirely paper-based and fully recyclable</li>
        <li>Applying a brand-inspired gradient to the graphic layout</li>
        <li>Designing a set of intuitive icons to clearly communicate key use cases</li>
        <li>Preparing three complete carton packaging proposals with full layouts</li>
        <li>Creating a refreshed graphic system for the plastic applicator version</li>
      </ul>
    `,
  },
  {
    id: 3,
    title: 'Chemence Medical',
    subtitle: 'DTP & Printed Materials',
    year: '2025',
    categories: ['printing'],
    cover: MEDIA_ROOT + 'Projects/DPD/chem-okl.gif',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/DPD/oldnew.gif',
    ],
    description: `
      <h4>Overview</h4>
      <p>Chemence Medical – an international medical company specialising in advanced wound closure solutions, rapidly expanding its presence on global markets. Scope of work: redesign and modernisation of visual materials for both print and digital use.</p>
      <h4>Project description</h4>
      <p>The goal was to refresh and unify the company's communication materials in line with its dynamic growth and global aspirations. The task was to introduce a modern, minimalist design system that would enhance clarity, ensure readability, and strengthen brand recognition across different channels.</p>
      <h4>The design process included</h4>
      <ul>
        <li>Analysing existing materials and identifying areas requiring modernisation</li>
        <li>Developing a new visual language based on simplicity, precision, and consistency</li>
        <li>Creating modular layouts adaptable for both print and digital use</li>
        <li>Implementing clear typography and a refined colour palette</li>
        <li>Preparing templates for brochures, product sheets, presentations, and online graphics</li>
      </ul>
    `,
  },
  {
    id: 4,
    title: 'Organic Ceramic',
    subtitle: 'Printed Materials & Photo Session Direction',
    year: '2025',
    categories: ['printing'],
    cover: MEDIA_ROOT + 'Projects/OrganicCeramic/b362f254-2125-4a6b-a8e4-dd344efa522a_rw_1920.gif',
    featured: true,
    images: [
      MEDIA_ROOT + 'Projects/OrganicCeramic/be81e9fe-7355-43a9-8572-c476c2c83139_rw_1920.webp',
    ],
    description: `
      <h4>Project Overview</h4>
      <p>Organic Ceramic is a private ceramics studio crafting 100% of its products in-house—each one handmade and imbued with authenticity. The brand sought a visual refresh that balanced raw organic textures with a modern aesthetic.</p>
      <h4>Scope of Work & Deliverables</h4>
      <p><b>Logo Refresh:</b> The existing logo was subtly refined to modernise its appearance while preserving its artisanal character.</p>
      <p><b>Printed Brand Collateral:</b> Business cards, envelopes, thank-you cards, and letterhead – all crafted with thoughtful minimalism, reinforcing the brand's identity through tactile and visual simplicity.</p>
      <p><b>Photo Session Direction & Styling:</b> Directed a photoshoot capturing the ceramics' raw textures and natural form, employing minimalistic, earthy styling and natural lighting.</p>
      <p><b>Post-Production & Promotional Materials:</b> Edited photographs for clarity, warmth, and consistency – then used them to design promotional materials ensuring visual identity carried across all touchpoints.</p>
    `,
  },
  {
    id: 5,
    title: 'Wild Essence',
    subtitle: 'Key Visual & Campaign Identity',
    year: '2025',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/Wild/74a8dc74-0637-4fcd-ab49-1b05088caf45_rw_1920.webp',
    featured: true,
    images: [
      MEDIA_ROOT + 'Projects/Wild/d69ce04b-a565-454f-8882-191d9de2355d_rw_1920.webp',
    ],
    description: `
      <h4>Project Overview</h4>
      <p>Wild Essence is a bold and forward-thinking skincare brand that celebrates innovation and authenticity. The brief called for a visual identity that honours the brand's essence – natural beauty, clean formulas, and sharpened aesthetics – while resonating with contemporary digital trends.</p>
      <h4>Design Concept & Creative Strategy</h4>
      <ul>
        <li><b>Human + AI Synergy:</b> The campaign's key visual was generated using AI tools under creative direction – creating an unexpected, eye-catching visual vocabulary that feels at once natural and forward-looking.</li>
        <li><b>Visual Storytelling with Duality:</b> The key visual merges natural beauty (soft botanical textures) with unexpected futuristic aesthetics (AI-generated abstract patterns).</li>
      </ul>
      <h4>Scope & Deliverables</h4>
      <ul>
        <li>Advertising banners for print and digital placements</li>
        <li>Product labels applying a softer, organic version of the key visual</li>
        <li>Product catalogue with a minimalistic, elegant layout</li>
        <li>Social media assets ensuring campaign consistency across platforms</li>
      </ul>
    `,
  },
  {
    id: 6,
    title: 'Modern Science',
    subtitle: 'Key Visual Identity & Campaign Assets',
    year: '2025',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/ModernScience/a73e9e3d-202d-440e-8a3c-ef6411e07de4_rw_1920.gif',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/ModernScience/c08e435a-297b-44ae-8ef2-27d33a273eba_rw_1920.webp',
    ],
    description: `
      <h4>Project Overview</h4>
      <p>Modern Science is an innovative collective dedicated to making science accessible and engaging for a modern audience. The objective was to create a new key visual serving as the central point of the brand's communication across digital and print channels.</p>
      <h4>Scope of Work & Deliverables</h4>
      <ul>
        <li>Developed the main graphic motif as the foundation for all brand communication</li>
        <li>Selected a colour palette, typography, and layout system reflecting the brand's values – innovation, credibility, and openness</li>
        <li>Email templates – clean, visually engaging designs optimised for readability</li>
        <li>Business cards incorporating key visual elements</li>
        <li>One-page website – modern, user-friendly design presenting the collective's mission</li>
        <li>Ad banners for online campaigns and printed advertising</li>
      </ul>
    `,
  },
  {
    id: 7,
    title: 'Kapek Candles',
    subtitle: 'Social Media Video Content Production',
    year: '2025',
    categories: ['social-media'],
    cover: MEDIA_ROOT + 'Projects/Kapek/93bb14ad-e616-4a20-bf2e-8be546999dc4_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Kapek/d4d046a3-7e28-42f1-8b74-bcc66be51cf9_rw_1920.webp',
    ],
    description: `
      <h4>Project Overview</h4>
      <p>End-to-end production of short-form video content for Kapek Candles across Instagram Reels and TikTok. The brand, known for 100% handmade soy candles, needed video content that could capture the sensory experience of their products.</p>
      <h4>Scope of Work & Deliverables</h4>
      <ul>
        <li>Creative concept development – researched trends in home décor and lifestyle niche</li>
        <li>Created moodboards and storyboards for each video series</li>
        <li>Scene styling & cinematography with eco-friendly, natural positioning</li>
        <li>Shot in vertical 9:16 format for Reels and TikTok</li>
        <li>Performed precise colour grading and applied subtle visual effects</li>
        <li>Synced visuals with carefully chosen background music</li>
      </ul>
    `,
  },
  {
    id: 8,
    title: 'Kapek Candles',
    subtitle: 'Photography & Visual Storytelling',
    year: '2025',
    categories: ['photography'],
    cover: MEDIA_ROOT + 'Projects/Kapek/4b5e7e91-ae7f-40d5-8025-1df3c93baec2_rw_1920.gif',
    featured: true,
    images: [
      MEDIA_ROOT + 'Projects/Kapek/6d050cd2-024a-442f-bbf5-b2b5e35a9542_rw_1920.webp',
      MEDIA_ROOT + 'Projects/Kapek/ba96a633-7564-458b-851c-4c44932eb59d_rw_1920.webp',
    ],
    description: `
      <h4>Project Overview</h4>
      <p>As part of an ongoing collaboration with Kapek Candles, I took charge of the product photography and post-production process for each new collection.</p>
      <h4>Scope of Work & Core Contributions</h4>
      <p><b>Concept & Visual Strategy:</b> For every collection, I crafted a bespoke concept aligned with the brand's aesthetic and seasonal mood.</p>
      <p><b>Styling & Set Design:</b> I fully managed the scene setup, using natural materials and daylight to underscore the eco-conscious nature of the products.</p>
      <p><b>Photography & Post-Production:</b> Handled the complete shoot process including lighting and editing to ensure each photo resonates with the brand's identity.</p>
    `,
  },
  {
    id: 9,
    title: 'Kapek Candles',
    subtitle: 'Brand Identity & Comprehensive Marketing Toolkit',
    year: '2025',
    categories: ['branding'],
    cover: MEDIA_ROOT + 'Projects/Kapek/991c0342-e4fe-4395-8657-a9dc6e3a0f51_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Kapek/e06900d0-046b-4810-9800-865cfaeb2734_rw_1920.webp',
    ],
    description: `
      <h4>Project Overview</h4>
      <p>Development of a complete brand identity and marketing ecosystem for Kapek Candles, a new company specialising in handcrafted, 100% natural soy candles.</p>
      <h4>Scope of Work & Key Deliverables</h4>
      <ul>
        <li><b>Logo Design:</b> A minimalist yet distinctive logo embodying the natural and handcrafted character of the brand</li>
        <li><b>Print Marketing Materials:</b> Business cards, thank-you cards, stickers, and a product catalogue</li>
        <li><b>Social Media Design Templates:</b> A suite of templates for showcasing products and brand inspiration</li>
        <li><b>Brand Strategy & Guidelines:</b> Mission, values, and tone of voice formulation</li>
      </ul>
    `,
  },
  {
    id: 10,
    title: 'Gyncentrum Academy',
    subtitle: 'Brand Identity & Marketing Toolkit',
    year: '2024',
    categories: ['branding', 'social-media'],
    cover: MEDIA_ROOT + 'Projects/Gyncentrum/7530072d-1d2f-4757-8000-c31a3e08dfb4_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Project Overview</h4>
      <p>Gyncentrum Academy is a specialised training centre for medical professionals. The goal was to create a cohesive and professional visual identity to emphasise the Academy's authority and prestige within the medical sector.</p>
      <h4>Scope of Work & Key Deliverables</h4>
      <ul>
        <li><b>Brand Identity Development:</b> Full visual identity including logo, colour palette, typography, and brand book</li>
        <li><b>Printed Materials:</b> Promotional leaflets, posters, brochures, and administrative materials</li>
        <li><b>Digital Graphics:</b> Banner ads, pop-up visuals, and social media post templates</li>
      </ul>
      <h4>Conclusion</h4>
      <p>A scalable, flexible, and instantly recognisable communication system that supports the Academy's activities in the medical education sector.</p>
    `,
  },
  {
    id: 11,
    title: 'Gyncentrum Social Media',
    subtitle: 'Taking Care of the Brand Image',
    year: '2024',
    categories: ['social-media'],
    cover: MEDIA_ROOT + 'Projects/Gyncentrum/2c83dc5e-d4e5-4682-91ec-c8b6c3e01288_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Gyncentrum/a0c72c94-2942-4ccb-b9da-97134d72d5cd_rw_1920.webp',
    ],
    description: `
      <h4>Project Overview</h4>
      <p>This initiative was dedicated to building, maintaining, and refining the online visual presence of a healthcare brand through targeted social media communication. The guiding principle was "design with purpose."</p>
      <h4>Scope of Work & Key Deliverables</h4>
      <ul>
        <li><b>Comprehensive Social Media Graphics:</b> Designed static and dynamic visuals for posts, carousels, and Stories</li>
        <li><b>Storytelling Through Design:</b> A narrative approach with thematic patterns reinforcing brand messaging</li>
        <li><b>Platform-Specific Optimisation:</b> Tailored visuals for Instagram, Facebook, and LinkedIn</li>
      </ul>
    `,
  },
  {
    id: 12,
    title: 'holsäCLINICAL',
    subtitle: 'Integrated Brand Toolkit & Cross-Channel Campaign',
    year: '2024',
    categories: ['printing', 'social-media'],
    cover: MEDIA_ROOT + 'Projects/Holsa/cbcb3915-0d31-467f-9316-c47f83795a44_rw_1920.webp',
    featured: true,
    images: [
      MEDIA_ROOT + 'Projects/Holsa/82ded7b2-0170-48a2-ab2a-2710a555cecd_rw_1920.webp',
    ],
    description: `
      <h4>Project Overview</h4>
      <p>holsäCLINICAL is a specialised clinical research centre. The project's goal was to build a complete, ready-to-use toolkit to help the centre maintain consistency in all marketing and operational channels.</p>
      <h4>Scope of Work & Key Deliverables</h4>
      <ul>
        <li><b>Print Collateral Suite:</b> Business cards, informational leaflets, and internal documentation forms</li>
        <li><b>Professional Photo Session:</b> To showcase the team and provide high-resolution imagery for campaigns</li>
        <li><b>Digital Graphics & Campaign Banners:</b> Social media templates, display banners, and email marketing assets</li>
      </ul>
      <h4>Conclusion</h4>
      <p>A strategic communication foundation ensuring every interaction communicates expertise, trust, innovation, and care.</p>
    `,
  },
  {
    id: 13,
    title: 'holsäMED',
    subtitle: 'Campaign Series',
    year: '2024',
    categories: ['branding', 'social-media'],
    cover: MEDIA_ROOT + 'Projects/Holsa/32afbf1e-c3a8-4dcb-9eb0-37ea32e9f8d7_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Overview</h4>
      <p>holsäMED is a multidisciplinary medical centre. This project entailed creating key visuals for advertising campaigns, updating the website, and designing digital and print collateral.</p>
      <h4>Scope of Work & Deliverables</h4>
      <ul>
        <li>Social media content creation – eye-catching graphics for social media posts</li>
        <li>Website content management – continuous updates to the website</li>
        <li>Key visual development – multiple campaign key visuals for different medical segments</li>
        <li>Print collateral – branded materials for both internal and patient-facing purposes</li>
      </ul>
    `,
  },
  {
    id: 14,
    title: 'Gyncentrum',
    subtitle: 'Website Redesign & Social Media Integration',
    year: '2024',
    categories: ['websites'],
    cover: MEDIA_ROOT + 'Projects/Gyncentrum/f84f6925-963e-4ec3-a6da-6e57be0d2d1c_rw_1920-2.webp',
    featured: true,
    images: [
      MEDIA_ROOT + 'Projects/Gyncentrum/8cf12435-9efd-4ac8-a81c-2ee2486c039c_rw_1920.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>A comprehensive digital transformation aimed at elevating Gyncentrum's online presence and improving user engagement, combining visual design, functional architecture improvements, content expansion, and social media integration.</p>
      <h4>Scope of Work & Key Deliverables</h4>
      <ul>
        <li><b>Homepage Redesign:</b> Complete overhaul of the layout for a cleaner, more intuitive navigation flow</li>
        <li><b>Subpage Development:</b> Dedicated subpages for each Gyncentrum clinic with location-specific services</li>
        <li><b>Ad Banner Design & Integration:</b> A cohesive banner set for promotional campaigns</li>
        <li><b>Social Media Integration:</b> Direct integration of the Instagram feed and social media icons</li>
      </ul>
    `,
  },
  {
    id: 15,
    title: 'Gyncentrum Poland Group',
    subtitle: 'Campaign Series – Key Visual',
    year: '2024',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/Gyncentrum/248ec3a0-ad77-4466-8f6e-4ad2045b45f1_rw_1920.gif',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Gyncentrum/9ff030b4-1e2b-4fcc-9032-47a1ac592c44_rw_1920.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>Creation of an extensive series of key visuals for Gyncentrum Poland Group to rejuvenate the brand's public image and highlight its current range of services.</p>
      <h4>Key Design Strategies</h4>
      <ul>
        <li><b>Brand Evolution Through Visual Diversity:</b> Each key visual was uniquely crafted while maintaining a consistent visual framework</li>
        <li><b>Clear, Compelling Visual Language:</b> Designs prioritised clarity and visual impact for large formats</li>
        <li><b>Strategic Slogan Integration:</b> Each visual incorporated a tailored slogan to encapsulate campaign messaging</li>
      </ul>
    `,
  },
  {
    id: 16,
    title: 'Gyncentrum Poland Group',
    subtitle: 'Print Collateral Design',
    year: '2024',
    categories: ['printing'],
    cover: MEDIA_ROOT + 'Projects/Gyncentrum/27dcb9ad-37e0-4444-9ccb-6797df41600e_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Gyncentrum/5a8af605-e806-4bf5-9ef0-6407cee5e3c0_rw_1920.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>End-to-end creation of branded printed materials for Gyncentrum Poland Group, reflecting the brand's professionalism, trustworthiness, and medical expertise.</p>
      <h4>Scope of Work</h4>
      <ul>
        <li>Conceived initial graphic concepts and visual system</li>
        <li>Managed production-ready file preparation with printing partners</li>
        <li>Deliverables included large-scale billboards, informational leaflets, business cards, and branded prescription pads</li>
      </ul>
    `,
  },
  {
    id: 17,
    title: 'Open Book Festival',
    subtitle: 'Event Key Visual Identity',
    year: '2023',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/OpenBook/58f21188-fdb6-4146-8031-e45b18a437d6_rw_1920.webp',
    featured: true,
    images: [
      MEDIA_ROOT + 'Projects/OpenBook/b8e7a43c-6782-482d-91c7-b3e3efe2306b_rw_1920.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>The Open Book Festival is an outdoor cultural event celebrating reading. The goal was to create a striking, memorable key visual representing the festival's values: accessibility, inclusivity, and the joy of reading.</p>
      <h4>Design Direction & Concept</h4>
      <ul>
        <li><b>Bold, Minimalist Composition:</b> The key visual relies on two contrasting colours for high visibility</li>
        <li><b>Expressive, Accessible Typography:</b> Strong, legible letterforms ensuring clarity in all formats</li>
        <li><b>Harmony with Nature:</b> The minimalist approach complements the natural outdoor setting</li>
      </ul>
      <h4>Conclusion</h4>
      <p>A visual embodiment of the festival's mission: to celebrate literature as a bridge between people, ideas, and the natural world.</p>
    `,
  },
  {
    id: 18,
    title: 'Poland Travel PP',
    subtitle: 'Campaign Refresh – Poland Incentive Travel Center',
    year: '2023',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/TravelPP/5893787a-4399-474e-ada3-e7582ac45ae7_rw_1920.gif',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/TravelPP/d4b5a25a-7e6b-41f0-8c33-3f0b184c6188_rw_1920.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>Refreshing the promotional campaign for Travel PP – the Incentive Travel Centre of TUI Poland. The goal was to present new travel offers in a more modern, engaging, and trend-aligned way.</p>
      <h4>Design Direction & Concept</h4>
      <ul>
        <li><b>Modern Visual Tone:</b> Updated with a fresh, dynamic aesthetic</li>
        <li><b>Engaging Promotional Assets:</b> Custom visuals to enhance the emotional appeal of each trip</li>
        <li><b>TUI Brand Consistency:</b> Full consistency with TUI's global branding guidelines</li>
      </ul>
    `,
  },
  {
    id: 19,
    title: 'Medicine Fashion Brand',
    subtitle: 'Collaborative Prints & Packaging',
    year: '2023',
    categories: ['printing'],
    cover: MEDIA_ROOT + 'Projects/Medicine/4f71bb3a-245c-43a6-a865-ba76edf9cfac_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Medicine/1fbb8395-5490-47ac-a8de-5885e4511570_rw_1920.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>A collaboration with Medicine, a Polish fashion label known for pushing creative boundaries. The contribution involved creation of custom illustrations for textile prints and packaging visuals.</p>
      <h4>Design Direction & Concept</h4>
      <ul>
        <li><b>Artist-Driven Collaboration:</b> Bespoke artistry resulting in visually striking and exclusive designs</li>
        <li><b>Hand-Drawn Illustrative Style:</b> Custom illustrations providing an authentic, artisanal quality</li>
      </ul>
      <h4>Strategic Value</h4>
      <p>By incorporating exclusive, artist-created designs, Medicine reinforces the appeal of limited-edition collections, redefining fashion as a form of art.</p>
    `,
  },
  {
    id: 20,
    title: 'Rioja Restaurant',
    subtitle: 'Rebranding',
    year: '2022',
    categories: ['branding'],
    cover: MEDIA_ROOT + 'Projects/Rioja/113dd3d6-d98c-4a3c-a530-b0433467dfbc_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Rioja/cb31819e-72a8-48bf-8268-e01f8eba1a78_rw_1920.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>Comprehensive rebranding of Rioja, a vegetarian restaurant built around strengthening human connections through food. The rebrand aligned every design element with the restaurant's values: hospitality, sustainability, and a celebration of nature.</p>
      <h4>Design Direction & Concept</h4>
      <ul>
        <li><b>Value-Driven Transformation:</b> Deep dive into Rioja's mission to nurture human connection</li>
        <li><b>Nature-Inspired Aesthetic:</b> Organic textures, earthy tones, and natural shapes</li>
        <li><b>Holistic Brand System:</b> Visual identity designed for seamless application across every guest touchpoint</li>
      </ul>
    `,
  },
  {
    id: 21,
    title: 'Publication & Illustrations',
    subtitle: 'Editorial Illustrations & Layout',
    year: '2022',
    categories: ['printing'],
    cover: MEDIA_ROOT + 'Projects/Publications-Ilustrations/c22e50b2-1fdc-41ae-9e31-d5ae333bcc82_rw_1920.gif',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Publications-Ilustrations/51dddfc4-694d-40e3-9de5-5e4567549439_rw_1920.webp',
      MEDIA_ROOT + 'Projects/Publications-Ilustrations/745e9afe-6752-4503-9d78-03d5b9e4fbaf_rw_1920.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>Complete design of a print layout and custom vector illustrations for the article <em>"How We View Free Time Is Making Us Less Happy."</em> The aim was to create a visual composition reinforcing the article's core message.</p>
      <h4>Design Direction & Concept</h4>
      <ul>
        <li>Subtle vector illustrations with a muted colour palette</li>
        <li>Geometric decorative elements bringing structure and rhythm to the layout</li>
        <li>Seamless image-text integration guiding the reader's eye naturally</li>
      </ul>
    `,
  },
  {
    id: 22,
    title: 'Plant Startup',
    subtitle: 'One-Page Website',
    year: '2022',
    categories: ['websites'],
    cover: MEDIA_ROOT + 'Projects/Plant/5205eb5f-e0d3-410f-8f54-0a0bbed3d5f5_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Plant/bd677f14-4633-44d6-b2a4-ab92ade9de30_rw_1920.webp',
      MEDIA_ROOT + 'Projects/Plant/a82eb918-4eba-4180-8f66-e864569628af_rw_1920.webp',
    ],
    description: `
      <h4>Objective & Context</h4>
      <p>Designing a compelling one-page website for a startup centred on plants and houseplant care, rooted in the eco-conscious message: "No waste."</p>
      <h4>Design Concept & Strategy</h4>
      <ul>
        <li>Streamlined one-page layout delivering key content through a smooth narrative flow</li>
        <li>Purpose-driven visual storytelling reinforcing the message of sustainable plant care</li>
        <li>Aimed at younger users, communicating with clarity and conviction</li>
      </ul>
    `,
  },
  {
    id: 23,
    title: 'White',
    subtitle: 'Key Visual & Brand System',
    year: '2022',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/White/8bec036c-2303-479a-993a-3dc3b004bf71_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/White/b9d08ac4-0ed9-4dd9-972a-4cac7c7907a6_rw_1920.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>Creating a new key visual for an evolving brand to support the launch of new products. The scope included packaging design, print promotional materials, and a cohesive set of graphic elements.</p>
      <h4>Design Direction & Concept</h4>
      <ul>
        <li><b>Logotype as the Core Identifier:</b> A distinctive elongated logotype for instant brand recognition</li>
        <li><b>Nature-Inspired Colour Palette:</b> Earthy, organic tones – deep browns, muted beiges, and soft whites</li>
      </ul>
    `,
  },
  {
    id: 24,
    title: 'Cakes',
    subtitle: 'Brand Design',
    year: '2022',
    categories: ['branding'],
    cover: MEDIA_ROOT + 'Projects/Cakes/cdf168dc-b90f-4b60-a476-ada2cf6f4f81_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Cakes/aeeb095b-5147-4dd5-bd35-14b9da52fde5_rw_1920.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>Developing a complete visual identity for a brand specialising in handcrafted cupcakes. The goal was to create a cohesive, minimalist yet striking design language.</p>
      <h4>Design Direction & Concept</h4>
      <ul>
        <li><b>Minimalist Aesthetic:</b> A clean design built on two contrasting colours for instant recognition</li>
        <li><b>Product Illustrations:</b> Stylised cupcake illustrations serving both decorative and communicative purposes</li>
      </ul>
    `,
  },
  {
    id: 25,
    title: 'Coffee Shop',
    subtitle: 'Brand Design',
    year: '2022',
    categories: ['branding'],
    cover: MEDIA_ROOT + 'Projects/Coffee/78ad35a6-3f92-4f95-9996-ff0339d99546_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Overview</h4>
      <p>Creating a refined visual identity for a coffee shop, emphasising minimalism and modernity. The identity balances strong typographic presence with a single illustrative element – the image of a cup.</p>
      <h4>Design Concept</h4>
      <ul>
        <li><b>Typographical Strength:</b> Extended, clean typography as the design foundation</li>
        <li><b>Iconic Accent:</b> A subtle vector illustration of a coffee cup complementing the typography</li>
      </ul>
    `,
  },
  {
    id: 26,
    title: 'White',
    subtitle: 'Exclusive Candle Brand Identity',
    year: '2022',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/White/f0b21b16-489c-43a0-83c3-3de173aea087_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Overview</h4>
      <p>A new brand specialising in exclusive candles for a young adult audience. The visual identity centres around a key visual concept titled "White", crafted to evoke elegance and natural mystique.</p>
      <h4>Visual Language</h4>
      <ul>
        <li><b>Extensive Logotype:</b> Stretched typography giving a modern, elegant appearance</li>
        <li><b>Earthy Colour Palette:</b> Colours chosen to evoke mystery and the richness of the earth</li>
      </ul>
    `,
  },
  {
    id: 27,
    title: 'Coco Cookies',
    subtitle: 'Brand Design & Eco Packaging',
    year: '2022',
    categories: ['branding'],
    cover: MEDIA_ROOT + 'Projects/Cookie/cbccda19-06d4-4af5-a702-cfeb6ef5050e_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Cookie/8a4b5506-3bd1-4df7-9b68-959b82562f9d_rw_1920.gif',
      MEDIA_ROOT + 'Projects/Cookie/7d9e06ee-1335-41d8-978a-26092ec59a66_rw_1920.webp',
    ],
    description: `
      <h4>Overview</h4>
      <p>Creating a distinctive visual identity for Coco Cookies, with an emphasis on eco-friendly packaging design. The goal was to combine minimalism with a unique decorative touch.</p>
      <h4>Design Direction</h4>
      <ul>
        <li><b>Minimalist Aesthetic:</b> Bold typography and a limited colour palette</li>
        <li><b>Vector Illustrations:</b> Clean, ornamental vector drawings of cookies on packaging</li>
        <li>All designs created for printing on sustainable, eco-conscious paper</li>
      </ul>
    `,
  },
  {
    id: 28,
    title: 'Fruit Preserves Brand',
    subtitle: 'Logo & Website Refresh',
    year: '2022',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/Fruit/fe86bd36-b995-40e8-a41f-eb2d69b18a72_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Fruit/c62dfca9-976f-4ecd-9510-fa508df5436a_rw_1920.webp',
      MEDIA_ROOT + 'Projects/Fruit/a5934766-6354-4385-a2ec-93771e7a28aa_rw_1920.webp',
    ],
    description: `
      <h4>Project Overview</h4>
      <p>Revitalising the visual identity and web presence for a brand specialising in high-quality fruit preserves, using bold, expressive colours and modern graphic elements.</p>
      <h4>Design Strategy & Creative Direction</h4>
      <ul>
        <li><b>Expressive Colour Palette:</b> Colours injecting energy and vibrancy into the brand</li>
        <li><b>Custom Vector Illustration Library:</b> A curated database of unique vector drawings enhancing the brand's aesthetic</li>
      </ul>
    `,
  },
  {
    id: 29,
    title: 'Fruitmark',
    subtitle: 'One-Page Website',
    year: '2022',
    categories: ['websites'],
    cover: MEDIA_ROOT + 'Projects/FruitMark/614b668e-c50d-443c-81e8-cac0607cb09f_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Context & Objective</h4>
      <p>Creating a one-page website for Fruitmark, one of the pioneering Polish companies offering online fruit sales and delivery.</p>
      <h4>Structure & Content Strategy</h4>
      <ul>
        <li>Unified one-page layout streamlining the user journey in a single, scrollable experience</li>
        <li>Brand storytelling including the origin story, mission, and familial heritage</li>
        <li>Incorporates original recipe suggestions to add value post-purchase</li>
      </ul>
    `,
  },
  {
    id: 30,
    title: 'Fruitmark',
    subtitle: 'Mobile Icon Pack',
    year: '2022',
    categories: ['websites'],
    cover: MEDIA_ROOT + 'Projects/FruitMark/ccd8d10f-5f37-4453-82ee-ff76b81a4535_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/FruitMark/53d3c24f-4956-4755-9b9a-c38361868e17_rw_1920.gif',
    ],
    description: `
      <h4>Context & Objective</h4>
      <p>Development of a mobile version of the Fruitmark homepage, requiring a thoughtful approach to simplify navigation and enhance user engagement.</p>
      <h4>Design Strategy & Creative Approach</h4>
      <ul>
        <li><b>Hand-drawn Iconography:</b> A custom set of hand-drawn icons visually representing key sections and actions</li>
        <li><b>Intuitive Navigation:</b> Icons designed to guide users seamlessly through the app with clear symbolism</li>
      </ul>
    `,
  },
  {
    id: 31,
    title: 'Wave',
    subtitle: 'One-Page Website – Handcrafted Lamps',
    year: '2022',
    categories: ['websites'],
    cover: MEDIA_ROOT + 'Projects/Wave/91e022f6-d0e5-4f6c-97a4-be559a6a0059_rw_1920.webp',
    featured: false,
    images: [
      MEDIA_ROOT + 'Projects/Wave/8ef74fed-5916-43e7-81d0-abe5210793f4_rw_1920.gif',
    ],
    description: `
      <h4>Purpose & Brand Essence</h4>
      <p>A streamlined, one-page website for a brand rooted in the philosophy "balance your body and mind." The brand offers a limited collection of handcrafted lamps in a minimalist boho aesthetic.</p>
      <h4>Design Strategy & Structure</h4>
      <ul>
        <li>One-page format ensuring uninterrupted storytelling and effortless navigation</li>
        <li>Minimalist boho styling prioritising airiness, natural textures, and relaxed sophistication</li>
        <li>Every section reinforces the brand philosophy and product craftsmanship</li>
      </ul>
    `,
  },
  {
    id: 32,
    title: 'Interior Illustrations',
    subtitle: 'Wallcoverings & Posters – Rollerinhand',
    year: '2022',
    categories: ['printing'],
    cover: MEDIA_ROOT + 'Projects/Tapety/7c7a5288-9a20-4d9a-9da0-18c8de2b6614_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Project Overview</h4>
      <p>Creation of bespoke interior illustrations – designed to adorn walls as wallpapers and framed posters – under the title Rollerinhand. The intention is to infuse interiors with a sense of modernity and warmth.</p>
      <h4>Inspiration & Creative Approach</h4>
      <p>The illustrations draw inspiration from the delicacy and organic beauty of flowers, translating these natural forms into refined graphic motifs designed to evoke serenity and elegance.</p>
    `,
  },
  {
    id: 33,
    title: 'Chocolatier',
    subtitle: 'Mobile Website Design',
    year: '2022',
    categories: ['websites'],
    cover: MEDIA_ROOT + 'Projects/MobileCH/0ff5c3f0-e852-448a-9ae1-0adb40a82d33_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Overview</h4>
      <p>Developing a dedicated mobile version of the Chocolatier website, ensuring the brand's artisanal and premium image is preserved while delivering an optimal browsing experience on smartphones and tablets.</p>
      <h4>Design Approach</h4>
      <ul>
        <li>Clean, uncluttered layout highlighting the brand's confectionery offering</li>
        <li>Enhanced legibility with carefully chosen typography, spacing, and contrast</li>
        <li>Streamlined navigation for quick browsing and ordering</li>
      </ul>
    `,
  },
  {
    id: 34,
    title: 'Chocolatier',
    subtitle: 'Brand Identity Refresh',
    year: '2022',
    categories: ['websites'],
    cover: MEDIA_ROOT + 'Projects/Chocolatier/62e7ec60-f898-4e4e-9fca-51c15a3b1c84_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Context and Objective</h4>
      <p>Revitalising the brand identity for Chocolatier, a confectionery business in Poland. The initiative aimed at delivering a cohesive and updated logo along with a refreshed website reflecting the brand's artisanal heritage.</p>
      <h4>Scope of Work</h4>
      <ul>
        <li><b>Logo Redesign:</b> A new logotype communicating warmth, craftsmanship, and indulgence</li>
        <li><b>Website Refresh:</b> A modern, user-friendly, and mobile-optimised design</li>
      </ul>
    `,
  },
  {
    id: 35,
    title: 'Isolette Wine Tasting',
    subtitle: 'Event Visual Identity',
    year: '2021',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/Isolette/c39db519-637b-4652-a734-9977e7a9aa01_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Context and Purpose</h4>
      <p>Creating a refined visual identity for a series of wine-tasting events under the Isolette brand, organised at premium venues. The goal was to design cohesive graphic materials complementing the event's upscale character.</p>
      <h4>Design Scope and Key Elements</h4>
      <ul>
        <li>Branded print materials supporting the tasting sessions</li>
        <li>Event signage and decorative accents</li>
        <li>Certificates of participation for attendees</li>
      </ul>
    `,
  },
  {
    id: 36,
    title: 'Sokółka Zielenisz, Na Stoku',
    subtitle: 'Key Visual – Real Estate Campaign',
    year: '2021',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/Sokolka/7c2e95c3-8d78-4a7c-b36f-4ad4eab3a74a_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Context and Purpose</h4>
      <p>A key visual created for a property development company launching a new residential investment in Gdynia, Poland. The main goal was to design a compelling key visual for the marketing campaign.</p>
      <h4>Communication Role</h4>
      <ul>
        <li>Visual identity for the investment</li>
        <li>Brand value and emotional appeal</li>
        <li>Consistent communication across all marketing materials</li>
      </ul>
    `,
  },
  {
    id: 37,
    title: 'Eco Farm',
    subtitle: 'Brand Design',
    year: '2021',
    categories: ['branding'],
    cover: MEDIA_ROOT + 'Projects/EcoFarm/37775eed-0fcf-4a28-a6ab-5cb9110a8f69_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Client / Project Context</h4>
      <p>Eco Farm is a brand offering natural products sourced directly from a family-run local farm, including fresh bread, yogurt, and homemade jams.</p>
      <h4>Scope of Work</h4>
      <p>Creation of a complete visual identity reflecting the brand's authenticity, eco-friendly nature, and homemade origins.</p>
      <h4>Key Deliverables & Visual Elements</h4>
      <ul>
        <li>Logo & graphic elements stylised to reflect natural origin</li>
        <li>Colour palette with muted, nature-inspired tones</li>
        <li>Practical materials like packaging and labels</li>
      </ul>
    `,
  },
  {
    id: 38,
    title: 'Vege City Restaurant',
    subtitle: 'Visual Identification',
    year: '2021',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/Vege/b3e7d81d-2420-4110-a6e1-13a0fbf2ec0d_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Client / Project Context</h4>
      <p>Vege City is a newly opened vegetarian restaurant. The aim was to create a visual identity reflecting the restaurant's friendly, fresh, and modern character.</p>
      <h4>Scope of Work</h4>
      <p>Development of a complete visual identity, including logo design, menu, business cards, packaging, and marketing materials.</p>
      <h4>Key Visual Elements</h4>
      <ul>
        <li><b>Logo:</b> Clean and well-balanced, evoking naturalness</li>
        <li><b>Menu & plates:</b> Consistent aesthetic emphasising freshness</li>
        <li><b>Packaging & gift cards:</b> Aligned with the overall brand image</li>
      </ul>
    `,
  },
  {
    id: 39,
    title: 'Laguna Restaurant',
    subtitle: 'Visual Identification',
    year: '2021',
    categories: ['key-visual'],
    cover: MEDIA_ROOT + 'Projects/Laguna/fd33caad-0e3a-4ca0-b3b7-8c3011b4bbba_rw_1920-kopia.webp',
    featured: false,
    images: [],
    description: `
      <h4>Client / Project Context</h4>
      <p>Laguna Restaurant is a family-owned dining venue with over two decades of history. The project aimed to refresh its image while preserving its heritage.</p>
      <h4>Scope of Work</h4>
      <p>The comprehensive redesign included a new logo, menu design, business cards, a promotional website, and marketing materials.</p>
      <h4>Final Outcome</h4>
      <p>The new visual identity blends tradition with modernity – elegant, functional, and visually cohesive, enabling the restaurant to stand out both offline and online.</p>
    `,
  },
  {
    id: 40,
    title: 'Muscadet Wine',
    subtitle: 'Brand Design',
    year: '2021',
    categories: ['branding'],
    cover: MEDIA_ROOT + 'Projects/Wine/1dc84785-6559-428a-95ae-582ecd91f02d_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Client / Project Context</h4>
      <p>Muscadet is a boutique wine brand from the Sèvre-et-Maine region in France. The goal was to develop an elegant brand presence conveying regional authenticity and artisanal quality.</p>
      <h4>Scope of Work</h4>
      <p>Creation of a comprehensive visual identity package, including logo, bottle labels, business cards, packaging, gift cards, and social media graphics.</p>
      <h4>Design Outcome</h4>
      <p>A seamless blend of tradition and modernity. The cohesive visual language strengthens brand recognition and enhances the overall customer experience.</p>
    `,
  },
  {
    id: 41,
    title: 'Personal Art Series',
    subtitle: 'Handmade Linocut Prints',
    year: '2021',
    categories: ['photography'],
    cover: MEDIA_ROOT + 'Projects/Linocut/f58b3708-6a46-4027-9bc1-9b25360e3d13_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Project Overview</h4>
      <p>A personal artistic endeavour creating handmade linocut prints, a traditional graphic technique. These original prints are unique and tactile, serving as standalone works of art.</p>
      <h4>Artistic Process and Technique</h4>
      <p>The project begins with original sketching directly onto linoleum blocks, followed by meticulous carving. Each print is individually hand-pressed onto paper, creating slight variations and a one-of-a-kind character.</p>
      <h4>Conceptual Essence</h4>
      <p>This project represents the intersection of graphic design sensibilities and fine art craftsmanship, imbuing each piece with warmth, authenticity, and a tangible presence.</p>
    `,
  },
  {
    id: 42,
    title: 'Coffee Desk Café',
    subtitle: 'Brand Design',
    year: '2021',
    categories: ['branding'],
    cover: MEDIA_ROOT + 'Projects/CoffeeDesk/78aa01fc-8203-4fe7-8a4d-4354e68613f7_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Client / Project Context</h4>
      <p>Coffee Desk is a café based in Warsaw, Poland, that required a complete brand refresh to revitalise its visual identity and customer engagement.</p>
      <h4>Scope of Work</h4>
      <p>Development of a cohesive and modern visual identity including logo design, branding elements, and targeted marketing support.</p>
      <h4>Results & Impact</h4>
      <p>The renewed visual identity offers a seamless blend of design and marketing: an inviting aesthetic that reflects the café's character and fosters a strong emotional connection with customers.</p>
    `,
  },
  {
    id: 43,
    title: 'Magazine Feature',
    subtitle: 'Interview with Artist Jacek Staniszewski',
    year: '2020',
    categories: ['printing'],
    cover: MEDIA_ROOT + 'Projects/Staniszewski/54861acd-40dc-4a72-8839-e7fd951f318d_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Client / Context</h4>
      <p>Magazine assignment featuring a visual and editorial interview with contemporary Polish artist Professor Jacek Staniszewski.</p>
      <h4>Project Description</h4>
      <p>This magazine project centred around an in-depth interview with Jacek Staniszewski, a renowned contemporary artist known for addressing heavy and often controversial themes in his work. The design approach needed to reflect the seriousness and artistic depth of the subject.</p>
      <h4>Design Outcome</h4>
      <p>A thoughtful and respectful visual framework for the dialogue, elevating the editorial material into a memorable magazine feature that honours the artist's integrity.</p>
    `,
  },
  {
    id: 44,
    title: '"Tam-Tam" at the Palm House',
    subtitle: 'Photography Publication – Frankfurt am Main',
    year: '2019',
    categories: ['photography'],
    cover: MEDIA_ROOT + 'Projects/TamTam/59dc1e22-57e6-4506-ba67-dc62f6fc12b3_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Project Overview</h4>
      <p>A personal photographic publication presenting a visual essay created at the Palm House in Frankfurt am Main, Germany. The series captures the unique atmosphere of the location, blending architectural precision with the untamed beauty of exotic plant life.</p>
      <h4>Concept and Artistic Direction</h4>
      <p>The central idea was to explore the relationship between structure and nature. Through careful composition and use of light, the photographs evoke feelings of mystery, contemplation, and discovery.</p>
      <h4>Outcome</h4>
      <p>A cohesive artistic statement reflecting the coexistence of the man-made and the natural, presented through a refined, contemplative lens.</p>
    `,
  },
  {
    id: 45,
    title: 'Szkatułka Florist Store',
    subtitle: 'Visual Identity',
    year: '2019',
    categories: ['branding'],
    cover: MEDIA_ROOT + 'Projects/Szkatulka/ae52c849-8a35-4f17-be4b-dd576531d820_rw_1920.webp',
    featured: false,
    images: [],
    description: `
      <h4>Client</h4>
      <p>Szkatułka – a multi-generational florist shop based in Katowice, operating for over 30 years.</p>
      <h4>Scope of work</h4>
      <p>Comprehensive visual identity design, including logo, colour palette, typography, promotional materials, and implementation of a cohesive aesthetic across all customer touchpoints.</p>
      <h4>Design process included</h4>
      <ul>
        <li>Analysing the brand's history and core values</li>
        <li>Creating a new logo inspired by the elegance and delicacy of flowers</li>
        <li>Designing printed materials (business cards, letterheads, labels, packaging)</li>
        <li>Preparing brand guidelines for consistent visual communication</li>
      </ul>
      <p>The result is a modern, aesthetically refined, yet warm visual identity that preserves the brand's traditional spirit while appealing to a younger audience.</p>
    `,
  },
  {
    id: 46,
    title: 'Glasses of Jewish Blood',
    subtitle: 'Publishing Series Design',
    year: '2019',
    categories: ['printing'],
    cover: MEDIA_ROOT + 'Projects/Glasses of Jeewish Blood/gojb.webp',
    featured: false,
    images: [],
    description: `
      <p><b>Book author:</b> Dariusz Filar</p>
      <p><b>Scope of work:</b> Cover design, visual concept for the series, print preparation</p>
      <p>This project involved creating a cohesive visual identity for a publishing series. The main goal was to develop an aesthetic that reflects the seriousness of the subject matter while remaining clear, elegant, and visually engaging.</p>
      <h4>The design process included</h4>
      <ul>
        <li>Analysing the book's content and message</li>
        <li>Selecting a colour palette and typography harmonising with the theme</li>
        <li>Designing the main cover along with a template for future volumes</li>
        <li>Preparing print-ready files (prepress)</li>
      </ul>
      <p>The result is a minimalist yet striking design, built on strong contrast and a restrained colour palette, ensuring the books stand out on the shelf while maintaining consistent recognition across the entire series.</p>
    `,
  },
];
