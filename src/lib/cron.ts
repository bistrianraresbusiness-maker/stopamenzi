import { checkExpiringDocuments } from './reminders'

// Funcție simplă pentru a rula verificarea zilnică
// În producție, ar trebui să folosești un serviciu de cron jobs (Vercel Cron, etc.)
export function startDailyReminderCheck() {
  console.log('🕐 Configurare verificare zilnică reminder-uri...')
  
  // Rulează verificarea la pornirea aplicației
  checkExpiringDocuments()
  
  // Rulează verificarea zilnic la 9:00 AM
  setInterval(() => {
    const now = new Date()
    if (now.getHours() === 9 && now.getMinutes() === 0) {
      console.log('⏰ Verificare zilnică reminder-uri...')
      checkExpiringDocuments()
    }
  }, 60000) // Verifică la fiecare minut
}

// Pentru Vercel Cron Jobs (deployment)
export async function cronHandler() {
  console.log('🕐 Cron job triggered - verificare reminder-uri...')
  await checkExpiringDocuments()
  return { success: true }
}
