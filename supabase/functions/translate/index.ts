import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'npm:@supabase/supabase-js'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    )

    const { text } = await req.json()

    // This is where we'd integrate with a translation API
    // For now, we'll use a simple Hindi mapping
    const hindiMapping: Record<string, string> = {
      'Quantum': 'क्वांटम',
      'Computing': 'कंप्यूटिंग',
      'Artificial': 'कृत्रिम',
      'Intelligence': 'बुद्धिमत्ता',
      // Add more mappings as needed
    }

    let translatedText = text
    Object.entries(hindiMapping).forEach(([english, hindi]) => {
      const regex = new RegExp(english, 'gi')
      translatedText = translatedText.replace(regex, hindi)
    })

    return new Response(
      JSON.stringify({ translatedText }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      },
    )
  }
})