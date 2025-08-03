import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useClerk } from '@clerk/nextjs';

const Callback = () => {
  const router = useRouter();
  const { handleRedirectCallback } = useClerk();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        await handleRedirectCallback();
        router.push('/'); // Redirect to the home page after successful login
      } catch (error) {
        console.error('Error handling callback:', error);
        // Optionally handle error (e.g., show a message to the user)
      }
    };

    handleCallback();
  }, [handleRedirectCallback, router]);

  return <div>Loading...</div>; // Show a loading state while processing the callback
};

export default Callback;