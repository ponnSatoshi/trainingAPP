import { PrismaClient } from '@prisma/client'

export const prisma = new PrismaClient({
    datasources: {
        db: {
            url: 'file:c:/Users/s.ueno/Documents/trainingAPP/prisma/dev.db',
        },
    },
})
