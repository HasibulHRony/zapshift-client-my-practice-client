import { createBrowserRouter } from "react-router";
import { RootLayout } from "../LayOuts/RootLayout";
import { Home } from "../Pages/Home/Home";
import { Coverage } from "../Pages/Coverage/Coverage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        loader: () => fetch('/serviceCenters.json').then(res => res.json()),
        path: '/coverage',
        Component: Coverage,
      }
    ]
  },
]);