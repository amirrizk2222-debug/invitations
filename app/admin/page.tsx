'use client'
import { useEffect, useState } from 'react'
import { supabaseAdmin } from '@/lib/supabase'

export default function AdminPage() {
  const [invitations, setInvitations] = useState<any[]>([])

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabaseAdmin
        .from('invitations')
        .select('*')
        .order('created_at')
      if (data) setInvitations(data)
    }
    fetch()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 p-8" dir="ltr">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Guest List — Amir Test</h1>
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Opened</th>
              <th className="p-4 text-left">Response</th>
              <th className="p-4 text-left">Responded At</th>
            </tr>
          </thead>
          <tbody>
            {invitations.map((inv) => (
              <tr key={inv.id} className="border-t">
                <td className="p-4 font-medium">{inv.name}</td>
                <td className="p-4">
                  {inv.opened_at 
                    ? <span className="text-blue-600">✅ {new Date(inv.opened_at).toLocaleString()}</span>
                    : <span className="text-gray-400">Not opened</span>
                  }
                </td>
                <td className="p-4">
                  {inv.response === 'yes' 
                    ? <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold">Attending ✅</span>
                    : inv.response === 'no'
                    ? <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-bold">Not Attending ❌</span>
                    : <span className="text-gray-400">Pending...</span>
                  }
                </td>
                <td className="p-4 text-gray-500">
                  {inv.responded_at ? new Date(inv.responded_at).toLocaleString() : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}