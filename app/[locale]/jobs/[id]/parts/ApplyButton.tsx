"use client";
import {useState} from 'react';

export default function ApplyButton({locale, jobId}:{locale:string; jobId:string}) {
  const [loading, setLoading] = useState(false);
  const [applied, setApplied] = useState(false);
  const onApply = async () => {
    setLoading(true);
    try {
      await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId })
      });
      setApplied(true);
    } finally {
      setLoading(false);
    }
  };
  return (
    <button className="btn btn-primary w-full" disabled={loading || applied} onClick={onApply}>
      {applied ? 'Applied' : loading ? 'Applying…' : 'Apply'}
    </button>
  );
}

