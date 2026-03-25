import { createHTTPServer } from '@trpc/server/adapters/standalone';
import { helloWorldRouter } from './router/hello-world/router';
import { router } from './trpc';

export const appRouter = router({
    /*
    tambahkan ini untuk membuat procedures helloWorld 
    yang nanti bisa digunakan di frontend
    */
    helloWorld: helloWorldRouter
});

export const server = createHTTPServer({
    router: appRouter,
});

export type AppRouter = typeof appRouter;