import impactIdlersImage from '../assets/impact-idlers.png'

export const company = {
  name: 'ORION TECHNOLOGIES',
  tagline: 'Excellent Transmission Solution',
  shortName: 'Orion',
  factory: '# 5/299, Vasantham Nagar, Begapalli, Hosur - 635 126',
  phones: ['87540 19904', '94435 57145'],
  email: 'oriontech48@gmail.com',
  website: 'www.oriontechnologies.net.in',
}

export const products = [
  {
    slug: 'impact-idlers',
    name: 'Impact Idlers',
    tag: 'Shock Absorbing',
    gradient: 'from-brand-700 to-brand-900',
    image: impactIdlersImage,
    description:
      'Rubber-disc impact idlers designed to absorb loading-point shock and protect the belt from damage at feed zones.',
  },
  {
    slug: 'nylon-carrying-idlers',
    name: 'Nylon Carrying Idlers',
    tag: 'Low Friction',
    gradient: 'from-ink-800 to-brand-900',
    description:
      'Smooth-running nylon carrying idlers that reduce rolling resistance and extend belt life on long carrying runs.',
  },
  {
    slug: 'garland-idlers',
    name: 'Garland Idlers',
    tag: 'Flexible Support',
    gradient: 'from-brand-800 to-ink-900',
    description:
      'Chain-linked garland idler sets that flex with the belt path, ideal for transfer points and curved sections.',
  },
  {
    slug: 'all-type-rollers',
    name: 'All Type Rollers',
    tag: 'Custom Built',
    gradient: 'from-accent-600 to-ink-900',
    description:
      'Carrying, return, and impact rollers manufactured to any belt width from 400 mm to 1200 mm.',
  },
  {
    slug: 'drum-tyre-gear-box',
    name: 'Drum Tyre Gear Box',
    tag: 'High Torque',
    gradient: 'from-brand-900 to-ink-950',
    description:
      'Geared drum-tyre drive units engineered for reliable, high-torque belt drive in continuous-duty operation.',
  },
  {
    slug: 'drum-pulleys',
    name: 'Drum Pulleys',
    tag: 'Precision Machined',
    gradient: 'from-ink-900 to-brand-800',
    description:
      'Head and tail drum pulleys with diamond-groove hot-process rubber lagging for maximum belt grip.',
  },
  {
    slug: 'chillargi-chemicals',
    name: 'Chillargi Chemical Supply',
    tag: 'All Types',
    gradient: 'from-brand-600 to-ink-900',
    description:
      'Supply of all types of chillargi chemicals used in conveyor belt vulcanizing and maintenance processes.',
  },
]

export const idlerSpecs = [
  { label: 'Pipe', value: 'Apollo, Jindal, Surya — 4 mm thick' },
  { label: 'Shaft', value: 'EN8 bright' },
  { label: 'Bearing tag', value: 'O&Kai, FAG, KG, NBC' },
  { label: 'Seal', value: 'Rubber seal' },
  { label: 'Rubber', value: 'Natural rubber' },
  { label: 'Belt width', value: '400 mm to 1200 mm' },
]

export const pulleySpecs = [
  { label: 'Pipe', value: '8 to 10 mm thick' },
  { label: 'Shaft', value: 'EN8' },
  { label: 'Rubber', value: 'Diamond groove, hot process' },
  { label: 'Welding', value: 'CO2 MIG' },
  { label: 'Frame', value: 'Liner frame & offset' },
  { label: 'Thickness', value: '5 to 6 mm angle' },
]

export const beltSizeTable = [
  { sl: 1, desc: '500 Belt Carry/Impact', pipeLength: 200, pipeOD: '89/114', rodLength: 230, rodOD: 20 },
  { sl: 2, desc: '500 Belt Return', pipeLength: 600, pipeOD: 76, rodLength: 640, rodOD: 20 },
  { sl: 3, desc: '600 Belt Carry/Impact', pipeLength: 230, pipeOD: '89/114', rodLength: 260, rodOD: 20 },
  { sl: 4, desc: '600 Belt Return', pipeLength: 700, pipeOD: 76, rodLength: 740, rodOD: 20 },
  { sl: 5, desc: '650 Belt Carry/Impact', pipeLength: 250, pipeOD: '89/114', rodLength: 280, rodOD: 20 },
  { sl: 6, desc: '650 Belt Return', pipeLength: 750, pipeOD: 76, rodLength: 790, rodOD: 20 },
  { sl: 7, desc: '800 Belt Carry/Impact', pipeLength: 315, pipeOD: 114, rodLength: 345, rodOD: 20 },
  { sl: 8, desc: '800 Belt Return', pipeLength: 950, pipeOD: 89, rodLength: 990, rodOD: 20 },
  { sl: 9, desc: '1000 Belt Carry/Impact', pipeLength: 380, pipeOD: 114, rodLength: 410, rodOD: 20 },
  { sl: 10, desc: '1000 Belt Return', pipeLength: 1150, pipeOD: 89, rodLength: 1190, rodOD: 20 },
  { sl: 11, desc: '1200 Belt Carry/Impact', pipeLength: 460, pipeOD: 114, rodLength: 495, rodOD: 25 },
  { sl: 12, desc: '1200 Belt Return', pipeLength: 1400, pipeOD: 89, rodLength: 1440, rodOD: 20 },
]

export const pulleyDiameters = {
  head: '323, 350, 400, 500 mm pipe outer diameter for head drum',
  tail: '275, 323 mm pipe outer diameter for tail drum, 10 mm thickness',
}

export const partnerBrands = [
  'Siemens',
  'ABB',
  'Bharat Bijlee',
  'Fenner',
  'Crompton Greaves',
  'Bonfiglioli',
  'TGPL',
  'Premium',
  'JK Fenner',
]

export const manufacturingScope = [
  'All Types of Conveyors and Rollers',
  'Impact Rollers',
  'Return Rollers',
  'Roller Stands',
  'Drum Pulleys',
]
