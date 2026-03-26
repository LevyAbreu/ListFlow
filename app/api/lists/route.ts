import { NextResponse } from 'next/server';
import { listService } from '../../src/services/listService';

export async function POST(request: Request) {
  try {
    const { userId, name } = await request.json();
    
    if (!userId || !name) {
      return NextResponse.json({ error: "Dados insuficientes" }, { status: 400 });
    }

    const listId = await listService.createList(userId, name);
    return NextResponse.json({ id: listId }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Erro ao criar lista" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  if (!userId) {
    return NextResponse.json({ error: "User ID obrigatório" }, { status: 400 });
  }

  const lists = await listService.getUserLists(userId);
  return NextResponse.json(lists);
}