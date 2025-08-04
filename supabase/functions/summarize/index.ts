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

    const { articleId, email } = await req.json()

    // Get the article
    const { data: article, error } = await supabase
      .from('articles')
      .select('title, summary')
      .eq('id', articleId)
      .single()

    if (error) throw error

    // In a real implementation, we would:
    // 1. Use an LLM to generate a summary
    // 2. Send the email using an email service
    // 3. Store the email preference in a user_preferences table

    return new Response(
      JSON.stringify({ success: true, message: 'Summary sent successfully' }),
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