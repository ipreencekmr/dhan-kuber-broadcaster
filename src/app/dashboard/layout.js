import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default function DashboardLayout({ children }) {
  const cookieStore = cookies();
  const token = cookieStore.get('auth_token');

  if (!token) redirect('/login'); // Redirect unauthorized users

  return (
    <div>
      {children}
    </div>
  );
}
