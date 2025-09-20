import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Dashboard from '../../components/Dashboard';
import { isAuthenticated } from '@/lib/auth';

export default async function DashboardPage() {
  const cookieStore = cookies();
  const auth = await isAuthenticated(cookieStore);

  if (!auth) {
    // Redirect unauthorized users to login
    redirect('/login');
  }

  // Only authorized users see the dashboard
  return <Dashboard />;
}
