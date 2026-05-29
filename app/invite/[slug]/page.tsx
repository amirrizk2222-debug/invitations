'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useParams } from 'next/navigation'

export default function InvitePage() {
  const params = useParams()
  const slug = params?.slug as string
  const [invitation, setInvitation] = useState<any>(null)
  const [responded, setResponded] = useState(false)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const fetchInvitation = async () => {
      const { data } = await supabase
        .from('invitations')
        .select('*')
        .eq('slug', slug)
        .single()
      if (data) {
        setInvitation(data)
        if (data.responded_at) setResponded(true)
        await fetch('/api/track-open', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug })
        })
      }
      setLoading(false)
    }
    if (slug) fetchInvitation()
  }, [slug])

  useEffect(() => {
    const eventDate = new Date('2026-06-30T09:00:00')
    const timer = setInterval(() => {
      const now = new Date()
      const diff = eventDate.getTime() - now.getTime()
      if (diff <= 0) { clearInterval(timer); return }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000)
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const handleResponse = async (response: 'yes' | 'no') => {
    setSubmitting(true)
    const res = await fetch('/api/respond', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, response })
    })
    if (res.ok) {
      setResponded(true)
      setInvitation((prev: any) => ({ ...prev, response }))
    }
    setSubmitting(false)
  }

  if (loading) return (
    <div style={{minHeight:'100vh',background:'linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div style={{color:'#c9a84c',fontSize:'18px',letterSpacing:'2px'}}>Loading...</div>
    </div>
  )

  if (!invitation) return (
    <div style={{minHeight:'100vh',background:'linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div style={{color:'#e74c3c',fontSize:'18px'}}>Invitation not found</div>
    </div>
  )

  return (
    <div style={{minHeight:'100vh',background:'linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)',display:'flex',alignItems:'center',justifyContent:'center',padding:'20px',fontFamily:'Georgia, serif'}}>
      <audio autoPlay loop><source src="/music.mp3" type="audio/mpeg"/></audio>
      
      <div style={{maxWidth:'480px',width:'100%',textAlign:'center'}}>
        
        {/* Gold divider top */}
        <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'32px'}}>
          <div style={{flex:1,height:'1px',background:'linear-gradient(to right, transparent, #c9a84c)'}}/>
          <div style={{color:'#c9a84c',fontSize:'20px'}}>✦</div>
          <div style={{flex:1,height:'1px',background:'linear-gradient(to left, transparent, #c9a84c)'}}/>
        </div>

        {/* Invitation image */}
        <div style={{borderRadius:'16px',overflow:'hidden',marginBottom:'32px',boxShadow:'0 20px 60px rgba(0,0,0,0.5)',border:'1px solid rgba(201,168,76,0.3)'}}>
          <img src="/invitation.png" alt="Invitation" style={{width:'100%',display:'block'}}/>
        </div>

        {/* Main card */}
        <div style={{background:'rgba(255,255,255,0.05)',backdropFilter:'blur(20px)',borderRadius:'20px',padding:'36px 28px',border:'1px solid rgba(201,168,76,0.25)',boxShadow:'0 20px 60px rgba(0,0,0,0.4)'}}>
          
          <p style={{color:'#c9a84c',fontSize:'12px',letterSpacing:'4px',textTransform:'uppercase',marginBottom:'8px'}}>You are cordially invited</p>
          <h1 style={{color:'#ffffff',fontSize:'28px',fontWeight:'bold',marginBottom:'4px',margin:'0 0 8px'}}>{invitation.name}</h1>
          <p style={{color:'rgba(255,255,255,0.6)',fontSize:'14px',marginBottom:'28px'}}>to a Bible Study Seminar</p>

          {/* Countdown */}
          <div style={{background:'rgba(201,168,76,0.1)',borderRadius:'12px',padding:'20px',marginBottom:'24px',border:'1px solid rgba(201,168,76,0.2)'}}>
            <p style={{color:'#c9a84c',fontSize:'11px',letterSpacing:'3px',textTransform:'uppercase',marginBottom:'12px'}}>Event starts in</p>
            <div style={{display:'flex',justifyContent:'center',gap:'16px'}}>
              {[{v:timeLeft.days,l:'Days'},{v:timeLeft.hours,l:'Hours'},{v:timeLeft.minutes,l:'Min'},{v:timeLeft.seconds,l:'Sec'}].map(({v,l})=>(
                <div key={l} style={{textAlign:'center'}}>
                  <div style={{background:'rgba(201,168,76,0.15)',borderRadius:'8px',padding:'8px 12px',minWidth:'48px'}}>
                    <span style={{color:'#ffffff',fontSize:'22px',fontWeight:'bold',fontFamily:'monospace'}}>{String(v).padStart(2,'0')}</span>
                  </div>
                  <p style={{color:'rgba(255,255,255,0.5)',fontSize:'10px',marginTop:'4px',letterSpacing:'1px'}}>{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Event details */}
          <div style={{marginBottom:'28px',display:'flex',flexDirection:'column',gap:'8px'}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',color:'rgba(255,255,255,0.75)',fontSize:'14px'}}>
              <span>📅</span><span>June 30, 2026 — 9:00 AM</span>
            </div>
            <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',color:'rgba(255,255,255,0.75)',fontSize:'14px'}}>
              <span>📍</span><span>الكنيسة الإنجيلية عين شمس، شارع أحمد عصمت</span>
            </div>
          </div>

          {/* Gold divider */}
          <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'24px'}}>
            <div style={{flex:1,height:'1px',background:'rgba(201,168,76,0.3)'}}/>
            <div style={{color:'rgba(201,168,76,0.5)',fontSize:'12px'}}>✦</div>
            <div style={{flex:1,height:'1px',background:'rgba(201,168,76,0.3)'}}/>
          </div>

          {/* Response */}
          {responded ? (
            <div style={{borderRadius:'12px',padding:'20px',background: invitation.response==='yes' ? 'rgba(39,174,96,0.15)' : 'rgba(231,76,60,0.15)',border:`1px solid ${invitation.response==='yes' ? 'rgba(39,174,96,0.4)' : 'rgba(231,76,60,0.4)'}`}}>
              <p style={{fontSize:'24px',marginBottom:'8px'}}>{invitation.response==='yes' ? '🎉' : '😔'}</p>
              <p style={{color:'#ffffff',fontWeight:'bold',fontSize:'16px',margin:'0 0 4px'}}>
                {invitation.response==='yes' ? 'See you there!' : 'Sorry you cannot make it'}
              </p>
              <p style={{color:'rgba(255,255,255,0.5)',fontSize:'12px',margin:0}}>Your response has been recorded</p>
            </div>
          ) : (
            <div>
              <p style={{color:'rgba(255,255,255,0.8)',fontSize:'15px',marginBottom:'16px'}}>Will you be attending?</p>
              <div style={{display:'flex',gap:'12px'}}>
                <button onClick={()=>handleResponse('yes')} disabled={submitting}
                  style={{flex:1,background:'linear-gradient(135deg,#27ae60,#2ecc71)',color:'#fff',border:'none',borderRadius:'12px',padding:'14px',fontSize:'15px',fontWeight:'bold',cursor:'pointer',transition:'opacity 0.2s'}}>
                  ✅ Yes, I'll attend
                </button>
                <button onClick={()=>handleResponse('no')} disabled={submitting}
                  style={{flex:1,background:'linear-gradient(135deg,#c0392b,#e74c3c)',color:'#fff',border:'none',borderRadius:'12px',padding:'14px',fontSize:'15px',fontWeight:'bold',cursor:'pointer',transition:'opacity 0.2s'}}>
                  ❌ No, I can't
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Gold divider bottom */}
        <div style={{display:'flex',alignItems:'center',gap:'12px',marginTop:'32px'}}>
          <div style={{flex:1,height:'1px',background:'linear-gradient(to right, transparent, #c9a84c)'}}/>
          <div style={{color:'#c9a84c',fontSize:'20px'}}>✦</div>
          <div style={{flex:1,height:'1px',background:'linear-gradient(to left, transparent, #c9a84c)'}}/>
        </div>

      </div>
    </div>
  )
}