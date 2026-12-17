import prisma from "@/lib/prisma";

const eventInclude = {
    CategoriesOnEvents: {
        include: {
            Category: true,
        },
    },
    Location: true,
} as const;

export class EventService {
    static async getEvents() {
        return await prisma.event.findMany({
            relationLoadStrategy: "join",
            include: eventInclude,
        });
    }

    /**
     * Up to `count` events: upcoming ones soonest first, topped up with the
     * most recent past ones. Limits in the query instead of loading every row.
     */
    static async getFeaturedEvents(count = 3) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Both queries run at once; the past ones are only used to top up.
        const [upcoming, past] = await Promise.all([
            prisma.event.findMany({
                relationLoadStrategy: "join",
                where: { date: { gte: today } },
                orderBy: { date: "asc" },
                take: count,
                include: eventInclude,
            }),
            prisma.event.findMany({
                relationLoadStrategy: "join",
                where: { date: { lt: today } },
                orderBy: { date: "desc" },
                take: count,
                include: eventInclude,
            }),
        ]);
        return [...upcoming, ...past].slice(0, count);
    }
}
