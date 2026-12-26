import { lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';

const pick = <T extends Record<string, unknown>>(load: () => Promise<T>, k: keyof T) => lazy(async () => ({ default: (await load())[k] as () => React.JSX.Element }));
const A = () => import('./pages/Pages');
const B = () => import('./pages/More');
const routes = {
  about: pick(A, 'About'), academics: pick(A, 'Academics'), admissions: pick(A, 'Admissions'), 'our-school': pick(A, 'OurSchool'),
  food: pick(A, 'FoodPage'), transport: pick(A, 'TransportPage'), careers: pick(B, 'Careers'), calendar: pick(B, 'CalendarPage'),
  gallery: pick(B, 'Gallery'), 'mandatory-disclosures': pick(B, 'Disclosures'), contact: pick(B, 'Contact'), privacy: pick(B, 'Privacy'), '*': pick(B, 'NotFound'),
};
const router = createBrowserRouter([{
  element: <Layout />,
  children: [{ index: true, element: <Home /> }, ...Object.entries(routes).map(([path, C]) => ({ path, element: <C /> }))],
}]);
export default function App() { return <RouterProvider router={router} />; }
