const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create demo user
  const passwordHash = await bcrypt.hash('demo123', 12)
  
  const user = await prisma.user.upsert({
    where: { email: 'demo@evitamenzi.ro' },
    update: {},
    create: {
      email: 'demo@evitamenzi.ro',
      passwordHash,
    },
  })

  console.log('✅ User created:', user.email)

  // Create demo vehicles
  const vehicles = await Promise.all([
    prisma.vehicle.upsert({
      where: { plateNumber: 'TM-99-ABC' },
      update: {},
      create: {
        plateNumber: 'TM-99-ABC',
        vin: '1HGBH41JXMN109186',
        userId: user.id,
      },
    }),
    prisma.vehicle.upsert({
      where: { plateNumber: 'B-123-ABC' },
      update: {},
      create: {
        plateNumber: 'B-123-ABC',
        vin: '2T1BURHE0JC123456',
        userId: user.id,
      },
    }),
  ])

  console.log('✅ Vehicles created:', vehicles.map(v => v.plateNumber))

  // Create demo documents
  const now = new Date()
  
  // First, delete any existing documents for these vehicles
  await prisma.document.deleteMany({
    where: {
      vehicleId: {
        in: vehicles.map(v => v.id)
      }
    }
  })
  
  const documents = await Promise.all([
    // RCA expiring soon
    prisma.document.create({
      data: {
        type: 'RCA',
        expiryDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000), // 10 days
        vehicleId: vehicles[0].id,
      },
    }),
    // ITP expiring in 30 days
    prisma.document.create({
      data: {
        type: 'ITP',
        expiryDate: new Date(now.getTime() + 25 * 24 * 60 * 60 * 1000), // 25 days
        vehicleId: vehicles[0].id,
      },
    }),
    // Rovinietă valid
    prisma.document.create({
      data: {
        type: 'ROVINIETA',
        expiryDate: new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000), // 60 days
        vehicleId: vehicles[0].id,
      },
    }),
    // Second vehicle - RCA expired
    prisma.document.create({
      data: {
        type: 'RCA',
        expiryDate: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        vehicleId: vehicles[1].id,
      },
    }),
  ])

  console.log('✅ Documents created:', documents.length, 'documents')

  console.log('\n🎉 Demo data created successfully!')
  console.log('\n📋 Demo credentials:')
  console.log('Email: demo@evitamenzi.ro')
  console.log('Password: demo123')
  console.log('\n🚗 Demo vehicles:')
  console.log('- TM-99-ABC (RCA expiring soon, ITP in 25 days, Rovinietă valid)')
  console.log('- B-123-ABC (RCA expired)')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
