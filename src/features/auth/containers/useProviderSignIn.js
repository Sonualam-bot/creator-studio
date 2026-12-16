import { useState } from 'react';
import { useNavigate } from 'react-router';
import { getPostAuthRoute, useAuthActions } from '../state';

/** Social sign-in shared by the email and phone variants of frame 3a. */
export function useProviderSignIn() {
  const navigate = useNavigate();
  const { signInWithProvider } = useAuthActions();
  const [loadingProvider, setLoadingProvider] = useState(null);

  const signInWith = async (provider) => {
    setLoadingProvider(provider);
    const result = await signInWithProvider(provider);
    setLoadingProvider(null);
    if (result.ok) navigate(getPostAuthRoute(result.data), { replace: true });
  };

  return { loadingProvider, signInWith };
}
