import { prisma } from './prisma'
import { differenceInDays } from 'date-fns'

export async function checkExpiringDocuments() {
  try {
    console.log('🔍 Verificare documente care expiră...')
    
    // Găsește toate documentele care expiră în următoarele 30 de zile
    const expiringDocuments = await prisma.document.findMany({
      where: {
        expiryDate: {
          gte: new Date(),
          lte: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 zile
        }
      },
      include: {
        vehicle: {
          include: {
            user: true
          }
        }
      },
      orderBy: {
        expiryDate: 'asc'
      }
    })

    if (expiringDocuments.length === 0) {
      console.log('✅ Nu sunt documente care expiră în următoarele 30 de zile.')
      return
    }

    console.log(`📋 Găsite ${expiringDocuments.length} documente care expiră:`)

    for (const document of expiringDocuments) {
      const daysUntilExpiry = differenceInDays(new Date(document.expiryDate), new Date())
      
      if (daysUntilExpiry < 0) {
        console.log(`❌ EXPIRAT: ${document.type} pentru ${document.vehicle.plateNumber} (${document.vehicle.user.email}) - a expirat acum ${Math.abs(daysUntilExpiry)} zile`)
      } else if (daysUntilExpiry <= 15) {
        console.log(`🚨 URGENT: ${document.type} pentru ${document.vehicle.plateNumber} (${document.vehicle.user.email}) - expiră în ${daysUntilExpiry} zile`)
      } else if (daysUntilExpiry <= 30) {
        console.log(`⚠️  ATENȚIE: ${document.type} pentru ${document.vehicle.plateNumber} (${document.vehicle.user.email}) - expiră în ${daysUntilExpiry} zile`)
      }
    }

    // Simulează trimiterea de email-uri (pentru MVP, doar log)
    for (const document of expiringDocuments) {
      const daysUntilExpiry = differenceInDays(new Date(document.expiryDate), new Date())
      
      if (daysUntilExpiry <= 15 && daysUntilExpiry >= 0) {
        console.log(`📧 Send email: ${document.type} pentru ${document.vehicle.plateNumber} expiră în ${daysUntilExpiry} zile.`)
        console.log(`   To: ${document.vehicle.user.email}`)
        console.log(`   Subject: Document ${document.type} expiră în curând`)
        console.log(`   Body: Bună! Documentul ${document.type} pentru vehiculul ${document.vehicle.plateNumber} expiră la ${document.expiryDate.toLocaleDateString('ro-RO')}. Te rugăm să îl reînnoiești.`)
        console.log('---')
      }
    }

  } catch (error) {
    console.error('❌ Eroare la verificarea documentelor:', error)
  }
}

// Funcție pentru a rula verificarea manual
export async function runReminderCheck() {
  console.log('🚀 Pornire verificare reminder-uri...')
  await checkExpiringDocuments()
  console.log('✅ Verificare reminder-uri completă.')
}
