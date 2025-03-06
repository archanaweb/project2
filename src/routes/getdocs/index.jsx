import DocsLayout from '../../layouts/web/DocsLayout'
import NewDocsLayout from '../../layouts/web/NewDocsLayout';
import GetDocs from '../../pages/web/getdocs/GetDocs'
import NewDocs from '../../pages/web/newdocs/NewDocs';

export const docRoutes = [
  {
    path: "/developer-docs",
    element: <DocsLayout />,
    children: [{ index: true, path: "", element: <GetDocs /> }],
  },
  {
    path: "/new-developer-docs",
    element: <NewDocsLayout />,
    children: [{ index: true, path: "", element: <NewDocs /> }],
  },
];
