import { db } from '@/lib/db'

const sampleComponents = [
  {
    sku: 'MOT-MRL-001',
    name: 'MRL Gearless Motor',
    description: 'High efficiency gearless motor for 8-15 floors',
    category: 'motor',
    price: 15000,
    supplier: 'ElevatorTech Inc.',
    technicalSpecs: JSON.stringify({
      power: '15 kW',
      speed: '1.6 m/s',
      efficiency: '95%',
      dimensions: '800x600x400mm',
      weight: '250kg'
    }),
    complianceInfo: JSON.stringify({
      asme: true,
      en81: true,
      localCode: true
    })
  },
  {
    sku: 'CTRL-SMART-001',
    name: 'Smart Controller X1',
    description: 'Advanced controller with IoT capabilities',
    category: 'controller',
    price: 8500,
    supplier: 'ControlSystems Ltd.',
    technicalSpecs: JSON.stringify({
      voltage: '400V',
      frequency: '50Hz',
      features: ['IoT connectivity', 'Predictive maintenance', 'Energy monitoring'],
      warranty: '5 years'
    }),
    complianceInfo: JSON.stringify({
      ce: true,
      ul: true,
      iso9001: true
    })
  },
  {
    sku: 'CABIN-SS-001',
    name: 'Stainless Steel Cabin',
    description: 'Standard stainless steel cabin with LED lighting',
    category: 'cabin',
    price: 12000,
    supplier: 'CabinWorks',
    technicalSpecs: JSON.stringify({
      material: '304 Stainless Steel',
      capacity: '1000kg',
      dimensions: '1100x2100x2400mm',
      features: ['LED lighting', 'Ventilation system', 'Emergency alarm']
    }),
    complianceInfo: JSON.stringify({
      fireRating: 'Class A',
      accessibility: 'ADA compliant',
      weightCapacity: '1000kg'
    })
  },
  {
    sku: 'DOOR-AUTO-001',
    name: 'Two-Speed Sliding Doors',
    description: 'Energy efficient automatic doors',
    category: 'doors',
    price: 6500,
    supplier: 'DoorTech Solutions',
    technicalSpecs: JSON.stringify({
      type: 'Two-speed sliding',
      openingWidth: '900mm',
      openingTime: '3 seconds',
      safetyFeatures: ['Infrared sensors', 'Emergency stop', 'Battery backup']
    }),
    complianceInfo: JSON.stringify({
      safetyStandard: 'EN 81-20',
      fireResistance: '2 hours',
      accessibility: 'Wheelchair accessible'
    })
  },
  {
    sku: 'ROPE-STEEL-001',
    name: 'Steel Ropes Set',
    description: 'High tensile steel ropes complete set',
    category: 'ropes',
    price: 2800,
    supplier: 'RopeMasters Inc.',
    technicalSpecs: JSON.stringify({
      material: 'High tensile steel',
      diameter: '12mm',
      breakingLoad: '150kN',
      quantity: '6 ropes per set',
      coating: 'Galvanized'
    }),
    complianceInfo: JSON.stringify({
      safetyFactor: '12:1',
      certification: 'ISO 4309',
      inspection: '6 months'
    })
  },
  {
    sku: 'MOT-GEAR-001',
    name: 'Geared Motor',
    description: 'Traditional geared motor for standard applications',
    category: 'motor',
    price: 12000,
    supplier: 'ElevatorTech Inc.',
    technicalSpecs: JSON.stringify({
      power: '18 kW',
      speed: '1.0 m/s',
      efficiency: '85%',
      dimensions: '1000x800x500mm',
      weight: '400kg'
    }),
    complianceInfo: JSON.stringify({
      asme: true,
      en81: true,
      localCode: true
    })
  },
  {
    sku: 'CABIN-LUX-001',
    name: 'Premium Granite Cabin',
    description: 'Luxury cabin with granite finish and premium features',
    category: 'cabin',
    price: 25000,
    supplier: 'LuxuryLift',
    technicalSpecs: JSON.stringify({
      material: 'Granite and stainless steel',
      capacity: '1600kg',
      dimensions: '1400x2100x2400mm',
      features: ['Marble flooring', 'LED mood lighting', 'Digital display', 'Music system']
    }),
    complianceInfo: JSON.stringify({
      fireRating: 'Class A',
      accessibility: 'ADA compliant',
      weightCapacity: '1600kg'
    })
  }
]

const sampleClients = [
  {
    name: 'John Smith',
    company: 'Sunrise Apartments',
    email: 'john@sunrise.com',
    phone: '+1 234 567 8900',
    address: '123 Main St, New York, NY 10001',
    userId: 'user-1' // This would be a real user ID in production
  },
  {
    name: 'Sarah Johnson',
    company: 'Tech Tower Office',
    email: 'sarah@techtower.com',
    phone: '+1 234 567 8901',
    address: '456 Tech Ave, San Francisco, CA 94105',
    userId: 'user-1'
  },
  {
    name: 'Dr. Michael Chen',
    company: 'City Hospital',
    email: 'm.chen@cityhospital.org',
    phone: '+1 234 567 8902',
    address: '789 Medical Blvd, Boston, MA 02115',
    userId: 'user-1'
  }
]

export async function seedDatabase() {
  try {
    console.log('Seeding database...')

    // Insert components
    for (const component of sampleComponents) {
      await db.component.upsert({
        where: { sku: component.sku },
        update: component,
        create: component
      })
    }
    console.log('Components seeded successfully')

    // Insert clients (in a real app, you'd have actual users)
    for (const client of sampleClients) {
      await db.client.create({
        data: client
      })
    }
    console.log('Clients seeded successfully')

    console.log('Database seeding completed!')
  } catch (error) {
    console.error('Error seeding database:', error)
    throw error
  }
}

// Run if called directly
if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1))
}