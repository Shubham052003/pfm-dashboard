import { useEffect, useState } from 'react';
import { usePlaidLink } from 'react-plaid-link';
import { createLinkToken, exchangePublicToken } from '../api/plaid';

export const usePlaid = () => {
  const [linkToken, setLinkToken] = useState(null);

  // 1️⃣ Get link token
  useEffect(() => {
    const fetchToken = async () => {
      try {
        const data = await createLinkToken();
        setLinkToken(data.link_token);
      } catch (err) {
        console.error('Error getting link token', err);
      }
    };

    fetchToken();
  }, []);

  // 2️⃣ Handle success
  const onSuccess = async (public_token, metadata) => {
    try {
      await exchangePublicToken(public_token);
      console.log('Bank connected successfully');
    } catch (err) {
      console.error('Token exchange failed', err);
    }
  };

  // 3️⃣ Initialize Plaid
  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess,
  });

  return {
    open,
    ready,
  };
};