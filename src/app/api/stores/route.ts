import { NextResponse } from 'next/server';
import { getStores } from '@/lib/api';

// Route Handler: /api/stores 주소로 요청하면 가게 목록을 JSON으로 돌려줍니다.
// 브라우저에서 http://localhost:3000/api/stores 로 직접 열어 결과를 확인해 보세요.
export async function GET() {
  const stores = await getStores();
  return NextResponse.json(stores);
}
