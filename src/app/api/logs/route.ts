import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { exercise, weight, reps } = body;

        const log = await prisma.trainingLog.create({
            data: {
                exercise,
                weight: parseFloat(weight),
                reps: parseInt(reps),
            },
        });

        return NextResponse.json(log);
    } catch (error) {
        console.error('API Error (POST):', error);
        return NextResponse.json({ error: 'Failed to create log', details: String(error) }, { status: 500 });
    }
}

export async function GET() {
    try {
        const logs = await prisma.trainingLog.findMany({
            orderBy: {
                createdAt: 'desc',
            },
            take: 10,
        });
        return NextResponse.json(logs);
    } catch (error) {
        console.error('API Error (GET):', error);
        return NextResponse.json({ error: 'Failed to fetch logs', details: String(error) }, { status: 500 });
    }
}
