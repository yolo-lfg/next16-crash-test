import { DataFetcher } from '../../components/DataFetcher';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <nav style={{ marginBottom: '2rem' }}>
        <Link href="/" style={{ marginRight: '1rem' }}>Home</Link>
        <Link href="/dashboard" style={{ marginRight: '1rem' }}>Dashboard</Link>
        <Link href="/settings" style={{ marginRight: '1rem' }}>Settings</Link>
        <Link href="/reports" style={{ marginRight: '1rem' }}>Reports</Link>
      </nav>
      <DataFetcher prefix="dashboard" />
    </main>
  );
}
