'use client';
import { useEffect, useState } from 'react';

export function DataFetcher({ prefix }: { prefix: string }) {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fire 8 concurrent API calls - this is the pattern that crashes Turbopack
    Promise.all(
      Array.from({ length: 8 }, (_, i) =>
        fetch(`/api/data/${i + 1}`).then(r => r.json())
      )
    ).then(data => {
      setResults(data);
      setLoading(false);
    });
  }, [prefix]);

  if (loading) return <div>Loading {prefix}...</div>;
  return (
    <div>
      <h2>{prefix} Data</h2>
      <ul>
        {results.map((r, i) => (
          <li key={i}>API {r.id}: {r.data} ({r.timestamp})</li>
        ))}
      </ul>
    </div>
  );
}
