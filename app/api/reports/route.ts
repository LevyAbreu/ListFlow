import { NextResponse } from 'next/server';
import { reportService } from '../../src/services/reportService';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const type = searchParams.get('type'); // 'evolution' ou 'top-items'

  if (!userId) {
    return NextResponse.json({ error: "User ID obrigatório" }, { status: 400 });
  }

  try {
    if (type === 'evolution') {
      const data = await reportService.getMonthlyEvolution(userId);
      return NextResponse.json(data);
    }

    if (type === 'top-items') {
      const data = await reportService.getTopSpendingItems(userId);
      return NextResponse.json(data);
    }

    return NextResponse.json({ error: "Tipo de relatório inválido" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Erro ao gerar relatório" }, { status: 500 });
  }
}