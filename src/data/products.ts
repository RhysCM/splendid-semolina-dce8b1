export interface FlavorNote {
  nose: string
  palate: string
  finish: string
}

export interface Product {
  id: number
  name: string
  slug: string
  season: 'Spring/Summer' | 'Summer' | 'Fall/Winter'
  profile: string
  shortDescription: string
  description: string
  notes: FlavorNote
  origin: string
  ingredients: string[]
  price: number
  bottlesPerBatch: number
  batchNumber: string
  bottlesRemaining: number
  cardGradient: string
  accent: string
  accentDim: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Elderflower Lemon',
    slug: 'elderflower-lemon',
    season: 'Spring/Summer',
    profile: 'Floral & Citrusy',
    shortDescription:
      'Light and crisp with a bright, delicate nose and clean mineral finish. Spring in a bottle.',
    description:
      'We pick the elderflower at dawn, when the blossoms are closed and the fragrance is still locked in. The window is three weeks. Miss it and you wait another year. This batch came from a single acre on the north slope of the Catskills, where the soil runs a little cooler and the flowers hold their structure longer. Paired with cold-pressed lemon from a family grove in California.',
    notes: {
      nose: 'Bright white blossom and fresh lemon zest, with a whisper of honeydew.',
      palate:
        'Crisp acidity up front, softening into a rounded floral sweetness. Light effervescence.',
      finish: 'Clean mineral finish with a lingering citrus note.',
    },
    origin:
      'Elderflower from Catskills, NY · Lemon from Citrus Cove Farm, Ojai CA',
    ingredients: [
      'Sparkling water',
      'Raw cane sugar',
      'Elderflower extract',
      'Cold-pressed lemon juice',
      'Citric acid',
      'Wildflower honey',
    ],
    price: 8,
    bottlesPerBatch: 500,
    batchNumber: 'Batch 031',
    bottlesRemaining: 214,
    cardGradient: 'linear-gradient(135deg, #1a2a1c 0%, #2d4a2e 60%, #1e3520 100%)',
    accent: '#d4c96a',
    accentDim: '#8a7e38',
  },
  {
    id: 2,
    name: 'Cucumber Shiso',
    slug: 'cucumber-shiso',
    season: 'Summer',
    profile: 'Green & Herbal',
    shortDescription:
      'Cool and mineral with a distinctive herbal edge and high acidity. The drink for dinner tables.',
    description:
      'Shiso is the herb that wine people reach for when they run out of words. It is simultaneously basil, mint, anise, and something else entirely. We source it from a Japanese-American farm in the Hudson Valley that grows it the old way — in raised beds, under partial shade. The cucumber is pressed whole, skin and all, which gives it a green, almost grassy depth. This is the bottle we bring to summer dinners.',
    notes: {
      nose: 'Freshly sliced cucumber and torn shiso leaf, with a faint anise whisper.',
      palate:
        'Bright and mineral. High acidity, cooling, with the herbal note expanding mid-palate.',
      finish: 'Clean and dry, with a delicate bitterness that invites another sip.',
    },
    origin: 'Shiso from Tanaka Family Farm, Hudson Valley NY · Cucumber, local',
    ingredients: [
      'Sparkling water',
      'Whole-pressed cucumber juice',
      'Shiso extract',
      'Raw cane sugar',
      'Citric acid',
      'Sea salt',
    ],
    price: 8,
    bottlesPerBatch: 500,
    batchNumber: 'Batch 028',
    bottlesRemaining: 87,
    cardGradient: 'linear-gradient(135deg, #0f2018 0%, #1a3828 60%, #152820 100%)',
    accent: '#6abf8a',
    accentDim: '#3a7a50',
  },
  {
    id: 3,
    name: 'Smoked Cherry Cardamom',
    slug: 'smoked-cherry-cardamom',
    season: 'Fall/Winter',
    profile: 'Rich & Spiced',
    shortDescription:
      'Deep, warm, and complex with a velvety depth and tannic structure. Our most requested return.',
    description:
      'The cherries are Montmorency, picked tart, then cold-smoked for eight hours over applewood before pressing. The smoke is a whisper, not a shout — it rounds out the acidity without masking it. The cardamom is ground by hand in-house, which sounds obsessive until you taste the difference. This is the bottle that disappears fastest. Every Fall, we get the same emails: how many cases are left. The answer is always the same: not enough.',
    notes: {
      nose: 'Tart cherry and a faint applewood smoke. A warm cardamom bloom underneath.',
      palate:
        'Rich and complex. The tannins arrive early and linger, with stone fruit sweetness in the mid-palate.',
      finish: 'Long and warming. A dry, spiced tail that asks for the next sip.',
    },
    origin:
      'Montmorency Cherries from Orchard Hill Farm, Traverse City MI · Cardamom, ground in-house',
    ingredients: [
      'Sparkling water',
      'Cold-smoked Montmorency cherry juice',
      'Hand-ground cardamom',
      'Raw cane sugar',
      'Wildflower honey',
      'Citric acid',
    ],
    price: 9,
    bottlesPerBatch: 500,
    batchNumber: 'Batch 024',
    bottlesRemaining: 19,
    cardGradient: 'linear-gradient(135deg, #200f18 0%, #3d1428 60%, #280c1c 100%)',
    accent: '#d46080',
    accentDim: '#8a3048',
  },
  {
    id: 4,
    name: 'Ginger Turmeric',
    slug: 'ginger-turmeric',
    season: 'Fall/Winter',
    profile: 'Bold & Zesty',
    shortDescription:
      "A warming, spicy kick with an earthy golden depth. Ginger beer's more interesting cousin.",
    description:
      'We use three ginger varieties in this batch: young Peruvian for brightness, mature Hawaiian for heat, and candied Okinawan for depth. The turmeric comes whole-root from a biodynamic farm in Tennessee. It is grated the morning of production, which means every bottle carries a little volatility. No two batches of this one taste identical. That is not a flaw. That is the point.',
    notes: {
      nose: 'Sharp fresh ginger and warm earth. A faint sweetness from the turmeric.',
      palate:
        'Immediate heat that builds slowly. Earthy and golden mid-palate with a grounding, rooty depth.',
      finish: 'Long, warming, with a dry spice tail and a faint citrus lift.',
    },
    origin:
      'Three-variety ginger blend · Turmeric from Sunroot Farm, Nashville TN',
    ingredients: [
      'Sparkling water',
      'Fresh-pressed ginger (three varieties)',
      'Whole-root turmeric juice',
      'Raw cane sugar',
      'Lemon juice',
      'Black pepper extract',
    ],
    price: 8,
    bottlesPerBatch: 500,
    batchNumber: 'Batch 033',
    bottlesRemaining: 341,
    cardGradient: 'linear-gradient(135deg, #201008 0%, #3a2010 60%, #281508 100%)',
    accent: '#d49040',
    accentDim: '#8a5820',
  },
]

export default products
