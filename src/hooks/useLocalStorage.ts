import { useEffect } from 'react'
import type { FormData } from '../types'
const KEY = 'social_support_form_v1'

export function useFormData(formData: FormData, onLoad: (data: FormData) => void) {
  useEffect(() => {
    console.log('Checking for saved form data')
    const saved = localStorage.getItem(KEY)
    console.log('Saved data:', saved)
    if (saved) { 
      try { 
        onLoad(JSON.parse(saved)) 
      } catch(e) { 
        console.log('Error:', e)
      } 
    } else {
      console.log('No saved form data')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(formData));  }, [formData])
}
export function clearFormData() { localStorage.removeItem(KEY) }
