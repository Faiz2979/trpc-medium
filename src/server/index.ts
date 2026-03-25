import { createHTTPServer } from '@trpc/server/adapters/standalone';
import { router } from './trpc';

export const appRouter = router({});

export const server = createHTTPServer({
  router: appRouter,
});

export type AppRouter = typeof appRouter;