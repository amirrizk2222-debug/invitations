import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const { slug, response } = await req.json()

  const { data } = await supabaseAdmin
    .from('invitations')
    .select('responded_at')
    .eq('slug', slug)
    .single()

  if (data?.responded_at) {
    return NextResponse.json({ error: 'already_responded' }, { status: 400 })
  }

  await supabaseAdmin
    .from('invitations')
    .update({ 
      response, 
      responded_at: new Date().toISOString() 
    })
    .eq('slug', slug)

  return NextResponse.json({ ok: true })
}