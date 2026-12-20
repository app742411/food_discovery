import type { Metadata } from 'next';
import { AdminWorkspace } from '../../components/admin/AdminWorkspace';
import './admin.css';

export const metadata: Metadata = {
  title: 'Admin Console — Palate by Karan',
  robots: { index: false, follow: false }
};

export default function AdminRoutePage() {
  return <AdminWorkspace />;
}
