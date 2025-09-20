import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import MarketingForm from './MarketingForm'; // move the form UI to a component
import { isAuthenticated } from '@/lib/auth';
import Navbar from '@/components/Navbar';

export default async function MarketingPage() {
  const cookieStore = cookies();
  const auth = await isAuthenticated(cookieStore);

  if (!auth) {
    // Redirect unauthorized users to login
    redirect('/login');
  }

  // Only authorized users see the form
  return <><Navbar /><MarketingForm /></>;
}
