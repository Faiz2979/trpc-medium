import { publicProcedure, router } from '../../trpc';
import { helloWorldAction } from './hello-world.actions';

export const helloWorldRouter = router({
        hello: publicProcedure.query(helloWorldAction),
});
