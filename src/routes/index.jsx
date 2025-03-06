import { docRoutes } from './getdocs';
import { webRoutes } from './web';
import { publisherRoutes } from './publisher';
import { adminRoutes } from './admin';

const routes = [...webRoutes, ...docRoutes, ...publisherRoutes, ...adminRoutes];

export { routes };