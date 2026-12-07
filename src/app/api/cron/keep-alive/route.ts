// Cron liviano: ping diario a Supabase para evitar que el proyecto free-tier
// se pause por inactividad. Supabase pausa proyectos con ~7 dias sin actividad;
// este endpoint hace un SELECT trivial cada dia para mantener el proyecto vivo.
//
// Contexto: en agosto 2026 y de nuevo en diciembre 2026, el proyecto Supabase
// se pauso rompiendo push + reveal. Este cron es la solucion permanente.
//
// Configurado en vercel.json: schedule "0 3 * * *" (3 AM UTC).

import { NextResponse } from 'next/server';
import { getServiceClient } from '@/lib/supabase';

export async function GET(req: Request) {
  const authHeader = req.headers.get('authorization');
  const expected = `Bearer ${process.env.CRON_SECRET}`;
  if (process.env.CRON_SECRET && authHeader !== expected) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const supabase = getServiceClient();
  if (!supabase) {
    return NextResponse.json({ ok: false, reason: 'no supabase' });
  }

  const { count, error } = await supabase
    .from('aportes')
    .select('id', { count: 'exact', head: true });

  if (error) {
    return NextResponse.json(
      { ok: false, error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    pinged_at: new Date().toISOString(),
    aportes_count: count ?? 0
  });
}
