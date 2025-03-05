import { webRoutes } from './web';
import { publisherRoutes } from './publisher';

const routes = [...webRoutes, ...publisherRoutes,];

export { routes };