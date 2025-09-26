import 'dotenv/config'
import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, hasKey: !!process.env.OPENAI_API_KEY })
})

app.post('/api/ai-suggest', async (req, res) => {
  const { topic = 'currentFinancial', language = 'en', hint = '' } = req.body || {}
  const key = process.env.OPENAI_API_KEY //DON'T HAVE API KEY FOR NOW
  console.log('key:', key)

  if (!key) {
    const ar = language.startsWith('ar')
    const samples = ar ? {
      currentFinancial: 'أنا عاطل عن العمل وليس لديّ دخل. ساعدوني في وصف وضعي المالي.',
      employmentCircumstances: 'قد فقدت وظيفتي أثناء إعادة هيكلة الشركة، وأنا أبحث عن فرص عمل جديدة',
      reasonForApplying: 'أتقدم بطلب دعم مؤقت لتغطية الاحتياجات الأساسية.',
    } : {
      currentFinancial: 'I am unemployed with no income. Help me describe my financial hardship.',
      employmentCircumstances: 'I lost my job during company restructure, and I am looking for new opportunities',
      reasonForApplying: 'I am applying for temporary support to cover essential needs.',
    }
    return res.json({ suggestion: samples[topic] || samples.currentFinancial })
  }

  const label = {
    currentFinancial: language.startsWith('ar') ? 'الوضع المالي' : 'financial situation',
    employmentCircumstances: language.startsWith('ar') ? 'ظروف التوظيف' : 'employment circumstances',
    reasonForApplying: language.startsWith('ar') ? 'سبب التقديم' : 'reason for applying',
  }[topic] || 'topic'

  try {
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        temperature: 0.4,
        messages: [
          {
            role: 'user',
            content:
              language.startsWith('ar')
                ? `lang=ar; topic=${label}; length≈90words; includeHint=${hint ? 'yes' : 'no'}; hint="${hint}";`
                : `lang=en; topic=${label}; length≈90words; includeHint=${hint ? 'yes' : 'no'}; hint="${hint}";`,
          },
        ],
      }),
    })

    if (!resp.ok) {
      const text = await resp.text().catch(() => '')
      return res.status(502).json({ error: 'Upstream error', detail: text })
    }

    const data = await resp.json()
    const suggestion = data?.choices?.[0]?.message?.content?.trim() || ''
    res.json({ suggestion })
  } catch (err) {
    res.status(500).json({ error: 'Internal error' })
  }
})

app.listen(process.env.PORT || 8787, () => {
  console.log('API http://localhost:8787')
})
