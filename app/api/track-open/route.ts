import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const { slug } = await req.json()
  
  await supabaseAdmin
    .from('invitations')
    .update({ opened_at: new Date().toISOString() })
    .eq('slug', slug)
    .is('opened_at', null)

  return NextResponse.json({ ok: true })
}