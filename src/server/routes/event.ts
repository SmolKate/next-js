import { CreateEventSchema, EditEventSchema, JoinEventSchema } from "@/shared/api";
import { prisma } from "../db";
import { isAuthError, isAuth, procedure, router } from "../trpc";
import { z } from "zod";

export const eventRouter = router({
  findMany: procedure.query(async ({ ctx: { user } }) => {
    const events = await prisma.event.findMany({
      include: {
        participations: true,
      },
    });

    return events.map(({ participations, ...event }) => ({
      ...event,
      isJoined: participations.some(({ userId }) => userId === user?.id),
    }));
  }),
  findUnique: procedure
    .input(
      z.object({
        id: z.number(),
      })
    )
    .use(isAuth)
    .query(({ input, ctx: { user } }) => {
      return prisma.event.findUnique({
        where: input,
        select: {
          title: true,
          description: true,
          date: true,
          authorId: true,
          participations: user ? {
            select: {
              user: {
                select: {
                  name: true,
                },
              },
            },
          } : false,
        },
      });
    }),
  create: procedure
    .input(CreateEventSchema)
    .use(isAuthError)
    .mutation(({ input, ctx: { user } }) => {
      return prisma.event.create({
        data: {
          authorId: user.id,
          ...input,
        },
      });
    }),
  join: procedure
    .input(JoinEventSchema)
    .use(isAuthError)
    .mutation(({ input, ctx: { user } }) => {
      return prisma.participation.create({
        data: {
          eventId: input.id,
          userId: user.id,
        },
      });
    }),
  cancel: procedure
    .input(JoinEventSchema)
    .use(isAuthError)
    .mutation(({ input, ctx: { user } }) => {
      return prisma.participation.deleteMany({
        where: {
          eventId: input.id,
          userId: user.id,
        },
      });
    }),
  update: procedure
    .input(EditEventSchema)
    .use(isAuthError)
    .mutation(({ input, ctx: { user } }) => {
      return prisma.event.updateMany({
        where: {
          id: input.id,
          authorId: user.id,
        },
        data: input,
      });
    }),
});
