import { NextRequest, NextResponse } from 'next/server';
import { getPublishedNewVideoForTopic } from '@/app/src/video-core/serverLookup';

export async function GET(req: NextRequest) {
  const route = req.nextUrl.searchParams.get('route')?.trim() || '';
  if (!route || !route.startsWith('/')) {
    return NextResponse.json({ video: null });
  }
  const video = await getPublishedNewVideoForTopic(route);
  return NextResponse.json({ video });
}
