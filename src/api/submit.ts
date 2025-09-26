import type { FormData } from '../types'
export async function submitApplication(data: FormData) {
  await new Promise(r=>setTimeout(r, 900))
  console.log('Submitted payload:', data)// faking successmessage
  return { ok:true }
}
