"use client";
import {useRouter} from 'next/navigation';
import {useEffect} from 'react';
import SplashScreen from '@/components/SplashScreen';

export default function Page({params:{locale}}:{params:{locale:string}}) {
  const router = useRouter();
  useEffect(() => {
    // no-op; Splash handles navigation
  }, []);
  return (
    <SplashScreen onDone={() => router.replace(`/${locale}/auth`)} />
  );
}

