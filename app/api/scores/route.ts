import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/server';
import { canAddScoreToday, isScoreValid, processNewScore } from '@/lib/scoring/rollingScores';
import { Score } from '@/types/score';

export async function POST(req: Request) {
  try {
    const { userId, score, datePlayed } = await req.json();

    if (!userId || score === undefined || !datePlayed) {
      return new NextResponse('Missing required fields', { status: 400 });
    }

    if (!isScoreValid(score)) {
      return new NextResponse('Score must be between 1 and 45', { status: 400 });
    }

    const { data: existingData, error } = await supabaseAdmin
      .from('scores')
      .select('*')
      .eq('user_id', userId)
      .order('date_played', { ascending: false });

    if (error) throw error;
    
    const existingScores: Score[] = (existingData || []).map(row => ({
      id: row.id,
      userId: row.user_id,
      score: row.score,
      datePlayed: row.date_played,
      createdAt: row.created_at
    }));

    if (!canAddScoreToday(existingScores, datePlayed)) {
      return new NextResponse('Only one score allowed per day', { status: 400 });
    }

    await supabaseAdmin.from('scores').insert({
      user_id: userId,
      score,
      date_played: datePlayed
    });

    if (existingScores.length >= 5) {
      const oldestId = existingScores[existingScores.length - 1].id;
      await supabaseAdmin.from('scores').delete().eq('id', oldestId);
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return new NextResponse('Internal Error: ' + err.message, { status: 500 });
  }
}
