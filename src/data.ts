import { Product, InspirationPhoto } from './types';

export const CATEGORIES = [
  { id: 'all', name: 'All Magic' },
  { id: 'kids', name: 'Gifts for Kids' },
  { id: 'teens', name: 'Gifts for Teens' },
  { id: 'adults', name: 'Gifts for Adults' },
  { id: 'elderly', name: 'Gifts for Elderly' },
  { id: 'bouquets', name: 'Crochet Bouquets' },
  { id: 'plushies', name: 'Cozy Plushies' },
  { id: 'decor', name: 'Home Accent Décor' },
  { id: 'customized', name: 'Custom Creations' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'lavender-garden',
    name: 'Korean Nude Pink & Blush Tulip Bouquet',
    tagline: 'An everlasting message of comfort and soft adoration.',
    description: 'Beautiful vintage-inspired hybrid crochet bouquet highlighting two statement blush nude-pink tulips, three warm beige/oatmeal stalks, and realistic sage foliage wraps in custom Korean nude and beige wax paper with a matching satin ribbon.',
    category: 'bouquets',
    price: 1499,
    rating: 4.9,
    reviewsCount: 124,
    image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=600&auto=format&fit=crop', // Elegant floral wrap blush/nude
    estimatedDeliveryDays: 4,
    handmadeStory: 'Each floral petal is soft crochet cotton stitch-crafted by expert craftswomen using a complex 5-loop cluster technique. Every stalk takes approximately 3.5 hours of dedicated labor, themed in soft cream and blush shades.',
    difficultyScale: 'Intermediate',
    materials: ['100% Organic Egyptian Cotton', 'Flexible Florist Iron Wire', 'Premium Kraft Wax Wrap', 'Premium Satin Ribbon'],
    dimensions: '35cm Height x 22cm Width',
    careInstructions: 'Gently blow away dust on a cool hairdryer setting. Spot clean wrap paper if necessary or wipe fabric gently with a water damp cloth.',
    occasions: ['birthday', 'anniversary', 'wedding', 'valentines', 'farewell'],
    relationships: ['girlfriend', 'boyfriend', 'parents', 'spouse', 'colleague'],
    ages: ['teens', 'adults', 'elderly'],
    colors: ['Blush Pink', 'Nude Sand', 'Warm Oatmeal', 'Sage Green'],
    customizable: true
  },
  {
    id: 'chubby-strawberry-dino',
    name: 'Strawberry Dino Plushie (Nude Sand)',
    tagline: 'Cheerful, pocket-sized companionship for playful souls.',
    description: 'Ultra-plush handcrafted dinosaur wearing a tiny embroidered strawberry hat, crafted in custom soft nude pink chenille yarn. Stuffed with premium cloud-soft hypo-allergenic cotton fiber, with dual-locked safe security glass eyes.',
    category: 'plushies',
    price: 899,
    rating: 5.0,
    reviewsCount: 86,
    image: 'https://images.unsplash.com/photo-1559251606-c623743a6d76?q=80&w=600&auto=format&fit=crop', // cute toy pastel
    estimatedDeliveryDays: 3,
    handmadeStory: 'Designed by local students, this dinosaur represents innocence and play. Stitched with chunky chenille yarn that mimics the soft touch of a real peach skin in soft strawberry nude tones.',
    difficultyScale: 'Easy',
    materials: ['Super-Soft Chenille Yarn', 'Cloud-Fill Hypoallergenic Fiber', 'Dual-Safety Backed Glass Eyes'],
    dimensions: '18cm Height x 12cm Width',
    careInstructions: 'Handwash only in cold water with mild detergent. Roll in a towel to extract water, then reshape and dry flat.',
    occasions: ['birthday', 'baby_shower', 'friendship_day'],
    relationships: ['friend', 'girlfriend', 'parents'],
    ages: ['kids', 'teens'],
    colors: ['Linen Beige', 'Strawberry Mud Pink', 'Warm Cream'],
    customizable: true
  },
  {
    id: 'daisy-coaster-set',
    name: 'Pinterest Sunshine Daisy Coaster Duo',
    tagline: 'Brightening work desks and afternoon tea rituals.',
    description: 'A set of two gorgeous minimalist vintage daisy flower coasters inspired by modern Korean cafe layouts. Thick, highly absorbent, and double-threaded to handle hot coffee mugs perfectly. Crafted in warm beige and ivory sand tones.',
    category: 'decor',
    price: 499,
    rating: 4.8,
    reviewsCount: 145,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop', // gorgeous crochet-style aesthetic cotton
    estimatedDeliveryDays: 2,
    handmadeStory: 'Crafted with premium Turkish zero-split cotton twine, using an old-school circular mandala stitch pattern that prevents curling or fraying over time.',
    difficultyScale: 'Easy',
    materials: ['Double-Thread Turkish Twine', 'Organic Cotton Fiber'],
    dimensions: '12cm Diameter each',
    careInstructions: 'Machine washable inside a lingerie laundry bag on delicate cold cycle. Lay flat to dry.',
    occasions: ['birthday', 'festival', 'farewell', 'any'],
    relationships: ['colleague', 'friend', 'parents', 'grandparents'],
    ages: ['teens', 'adults', 'elderly'],
    colors: ['Warm Beige', 'Snow White', 'Sand Oatmeal', 'Nude Pink'],
    customizable: true
  },
  {
    id: 'chunky-sleepy-bear-keychain',
    name: 'Sleepy Bear Chubby Keychain',
    tagline: 'Your loyal travel partner swinging with high spirits.',
    description: 'An incredibly detailed, plump teddy bear head clutching a tiny green clover leaf, handcrafted in soft oatmeal beige yarn. Hooked onto a robust vintage copper quick-release lobster clasp.',
    category: 'decor',
    price: 349,
    rating: 4.9,
    reviewsCount: 213,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop', // cute accessory closeup
    estimatedDeliveryDays: 2,
    handmadeStory: 'Created with Japanese amigurumi techniques, these bears are tightly bound to ensure no fluff escapes during active keyring usage.',
    difficultyScale: 'Intermediate',
    materials: ['Japanese Lace Premium Yarn', 'Reinforced Vintage Copper Clasp'],
    dimensions: '6cm Height x 6cm Width',
    careInstructions: 'Wipe with mild soapy water. Air dry entirely. Do not soak copper hardware.',
    occasions: ['birthday', 'friendship_day', 'any'],
    relationships: ['friend', 'boyfriend', 'girlfriend', 'colleague'],
    ages: ['kids', 'teens', 'adults'],
    colors: ['Warm Beige', 'Linen Ivory', 'Blush Rose'],
    customizable: false
  },
  {
    id: 'vintage-granny-square-tote',
    name: 'Cottagecore Warm Beige Granny Square Bag',
    tagline: 'Warm earth tones customized for modern book-hauling.',
    description: 'Charming vintage cottagecore tote bag handmade from twelve interlocking multi-colored granny squares in nude-pink, ivory, oatmeal, and terracotta shades. Styled with wide comfortable knit shoulder straps and inner premium canvas lining.',
    category: 'customized',
    price: 1899,
    rating: 4.9,
    reviewsCount: 92,
    image: 'https://images.unsplash.com/photo-1611079830811-b65d1a340033?q=80&w=600&auto=format&fit=crop', // bag / basket yarn craft
    estimatedDeliveryDays: 6,
    handmadeStory: 'Each square features a fully custom concentric solar medallion design. The pieces are hand-joined using a beautiful slip-stitch border, and lined with custom linen cloth.',
    difficultyScale: 'Complex',
    materials: ['Australian Premium Wool-Mix Thread', 'Linen Canvas Liner', 'Internal Metal Magnetic Snaps'],
    dimensions: '30cm Height (excluding strap) x 32cm Width',
    careInstructions: 'Dry clean recommended to preserve wool elasticity and prevent shrinkage.',
    occasions: ['birthday', 'anniversary', 'festival'],
    relationships: ['girlfriend', 'boyfriend', 'parents', 'spouse'],
    ages: ['teens', 'adults'],
    colors: ['Terracotta', 'Sage Green', 'Oatmeal Beige', 'Linen Cream', 'Blush Nude'],
    customizable: true
  },
  {
    id: 'pastel-baby-bunny-booties',
    name: 'Cozy Bunny Booties & Rattle Set',
    tagline: 'Welcome cute little feet in soft organic luxury.',
    description: 'An adorable set featuring premium warm pastel beige bunny-eared booties and an organic circular smooth beechwood ring rattle with a matching soft bunny head crochet accent in nude pink.',
    category: 'kids',
    price: 1299,
    rating: 5.0,
    reviewsCount: 74,
    image: 'https://images.unsplash.com/photo-1544030121-6d3b378af60b?q=80&w=600&auto=format&fit=crop', // handmade infant knits
    estimatedDeliveryDays: 4,
    handmadeStory: 'Stitched with zero-irritation organic soy-dyed baby bamboo fiber. Safe for teething gums and highly breathable for dynamic miniature toes.',
    difficultyScale: 'Intermediate',
    materials: ['Organic Baby Bamboo Yarn', 'Sanded Chemical-Free Beechwood Ring', 'Gentle Internal Metal Rattle Bell'],
    dimensions: '9cm Bootie Length (0-6 months fit)',
    careInstructions: 'Gently handwash booties in baby soap. Do not submerge beechwood ring in water; wipe wood with organic olive oil to sanitize.',
    occasions: ['baby_shower', 'birthday'],
    relationships: ['parents', 'spouse', 'friend'],
    ages: ['kids'],
    colors: ['Blush Pink', 'Soft Oatmeal', 'Peachy Blush'],
    customizable: true
  }
];

export const INSPIRATION_PHOTOS: InspirationPhoto[] = [
  {
    id: 'insp-1',
    url: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop',
    title: 'Warm Beige Aesthetic Hanging Ornaments',
    category: 'decor',
    likes: 412,
    saved: false,
    creator: 'YarnAesthetic_Seoul'
  },
  {
    id: 'insp-2',
    url: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=600&auto=format&fit=crop',
    title: 'Korean Baby Rose and Bouquet Candle Arrangement',
    category: 'bouquets',
    likes: 689,
    saved: true,
    creator: 'CottageCozy_Studio'
  },
  {
    id: 'insp-3',
    url: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=600&auto=format&fit=crop',
    title: 'Chubby Amigurumi Pastel Bears Picnic',
    category: 'plushies',
    likes: 924,
    saved: false,
    creator: 'DinoYarns_Hongdae'
  },
  {
    id: 'insp-4',
    url: 'https://images.unsplash.com/photo-1629732047847-50b7ecf0cbf1?q=80&w=600&auto=format&fit=crop',
    title: 'Handmade Nude Pink and Soft Cream Wool Skeins',
    category: 'customized',
    likes: 512,
    saved: false,
    creator: 'GrannyStudio_Osaka'
  },
  {
    id: 'insp-5',
    url: 'https://images.unsplash.com/photo-1544030121-6d3b378af60b?q=80&w=600&auto=format&fit=crop',
    title: 'Organic Beige Baby Booties and Rattle Set',
    category: 'kids',
    likes: 720,
    saved: true,
    creator: 'LinenBaby_Cozy'
  }
];

export const CUSTOMER_REVIEWS = [
  {
    id: 'r-1',
    author: 'Aarushi Sharma',
    avatar: '🌸',
    rating: 5,
    text: 'Sent the Korean Lavender Wrap to my mother for her 50th birthday! The presentation was so elegant. She literally cried because she said it reminded her of her grandmother’s handmade quilts.',
    productName: 'Korean Lavender & Blush Tulip Bouquet',
    date: '3 days ago'
  },
  {
    id: 'r-2',
    author: 'Ji-Won Kim',
    avatar: '🧸',
    rating: 5,
    text: 'The Chenille Strawberry Dino is incredibly soft! Extremely clean stitching with zero loose ends. Reminds me of the boutique crochet shops in Hongdae.',
    productName: 'Strawberry Dino Plushie',
    date: '1 week ago'
  },
  {
    id: 'r-3',
    author: 'Devendra Mehta',
    avatar: '☕',
    rating: 5,
    text: 'Bought the Sunflower Daisy Coaster Duo for my work desk. They absorb cold brew condensation perfectly and look absolutely beautiful. 10/10 craftsmanship.',
    productName: 'Pinterest Sunshine Daisy Coaster Duo',
    date: '2 weeks ago'
  }
];
