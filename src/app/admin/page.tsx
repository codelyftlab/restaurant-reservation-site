"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export default function AdminDashboard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [session, setSession] = useState<any>(null);
  const [reservations, setReservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchReservations();
      else setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchReservations();
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchReservations = async () => {
    setLoading(true);
    // If we don't have real env vars, let's inject mock data for the UI
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      setReservations([
        { id: 1, name: "Demo User", email: "demo@example.com", phone: "555-0100", date: "2026-09-09", time: "5:30 PM", party_size: 2, status: "pending", requests: "No shellfish" },
        { id: 2, name: "Alice Smith", email: "alice@example.com", phone: "555-0101", date: "2026-09-10", time: "8:30 PM", party_size: 4, status: "confirmed", requests: "" }
      ]);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('reservations')
      .select('*')
      .order('date', { ascending: true });
      
    if (error) console.error(error);
    else setReservations(data || []);
    setLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    // Mock login if no Supabase credentials
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      setSession({ user: { email } });
      fetchReservations();
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
  };

  const handleSignOut = async () => {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      await supabase.auth.signOut();
    }
    setSession(null);
  };

  const updateStatus = async (id: number, status: string) => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      setReservations(reservations.map(r => r.id === id ? { ...r, status } : r));
      return;
    }

    const { error } = await supabase
      .from('reservations')
      .update({ status })
      .eq('id', id);
      
    if (!error) {
      fetchReservations();
    }
  };

  if (loading) {
    return <div className="flex-1 bg-brand-black min-h-screen flex items-center justify-center text-brand-brass font-serif text-2xl tracking-widest uppercase">Loading...</div>;
  }

  if (!session) {
    return (
      <div className="flex-1 bg-brand-black flex flex-col items-center justify-center min-h-screen px-6">
        <div className="w-full max-w-md border border-brand-brass/30 p-8 bg-brand-black">
          <h1 className="text-3xl font-serif text-brand-cream mb-8 text-center tracking-widest uppercase">Staff Login</h1>
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-brand-brass font-serif tracking-widest uppercase mb-2 text-sm">Email</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-transparent border-b border-brand-brass/30 text-brand-cream py-2 focus:outline-none focus:border-brand-brass transition-colors" />
            </div>
            <div>
              <label className="block text-brand-brass font-serif tracking-widest uppercase mb-2 text-sm">Password</label>
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-transparent border-b border-brand-brass/30 text-brand-cream py-2 focus:outline-none focus:border-brand-brass transition-colors" />
            </div>
            <button type="submit" className="w-full border border-brand-brass text-brand-brass py-4 tracking-widest uppercase hover:bg-brand-brass hover:text-brand-black transition-all duration-300 mt-4">
              Sign In
            </button>
          </form>
          {!process.env.NEXT_PUBLIC_SUPABASE_URL && (
            <p className="mt-6 text-brand-cream/60 text-xs text-center italic">Supabase keys not found. Any login will bypass authentication for demo purposes.</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-brand-black min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12 border-b border-brand-brass/30 pb-6">
          <h1 className="text-3xl font-serif text-brand-cream tracking-widest uppercase">Reservations</h1>
          <button onClick={handleSignOut} className="text-brand-brass text-sm tracking-widest uppercase hover:text-brand-cream transition-colors">Sign Out</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-brand-cream">
            <thead className="text-brand-brass font-serif tracking-widest uppercase text-sm border-b border-brand-brass/20">
              <tr>
                <th className="pb-4 pr-4">Date</th>
                <th className="pb-4 px-4">Time</th>
                <th className="pb-4 px-4">Name</th>
                <th className="pb-4 px-4">Party</th>
                <th className="pb-4 px-4">Contact</th>
                <th className="pb-4 px-4">Requests</th>
                <th className="pb-4 pl-4">Status</th>
              </tr>
            </thead>
            <tbody className="font-light text-sm">
              {reservations.map((res) => (
                <tr key={res.id} className="border-b border-brand-brass/10 hover:bg-brand-brass/5 transition-colors">
                  <td className="py-6 pr-4 whitespace-nowrap">{res.date}</td>
                  <td className="py-6 px-4 whitespace-nowrap">{res.time}</td>
                  <td className="py-6 px-4">{res.name}</td>
                  <td className="py-6 px-4">{res.party_size}</td>
                  <td className="py-6 px-4 text-brand-cream/70 text-xs">
                    <div>{res.email}</div>
                    <div>{res.phone}</div>
                  </td>
                  <td className="py-6 px-4 text-brand-cream/70 text-xs max-w-xs truncate">{res.requests || '-'}</td>
                  <td className="py-6 pl-4">
                    <select 
                      value={res.status}
                      onChange={(e) => updateStatus(res.id, e.target.value)}
                      className={`bg-transparent border border-brand-brass/30 py-1 px-2 focus:outline-none cursor-pointer uppercase tracking-wider text-xs ${
                        res.status === 'confirmed' ? 'text-green-500' : 
                        res.status === 'cancelled' ? 'text-red-500' : 'text-brand-brass'
                      }`}
                    >
                      <option value="pending" className="bg-brand-black text-brand-cream">Pending</option>
                      <option value="confirmed" className="bg-brand-black text-brand-cream">Confirmed</option>
                      <option value="cancelled" className="bg-brand-black text-brand-cream">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
              {reservations.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-brand-cream/60 italic font-serif">No reservations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
