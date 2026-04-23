import { usePlaidLink } from "react-plaid-link";
import axios from "axios";
import { useEffect, useState } from "react";

export default function PlaidLinkButton() {
  const [linkToken, setLinkToken] = useState(null);

  useEffect(() => {
    const createLinkToken = async () => {
      const res = await axios.post(
        "http://localhost:5000/api/plaid/create-link-token"
      );
      setLinkToken(res.data.link_token);
    };

    createLinkToken();
  }, []);

  const onSuccess = async (public_token) => {
    await axios.post(
      "http://localhost:5000/api/plaid/exchange-public-token",
      { public_token }
    );

    alert("Bank connected successfully ✅");

    window.location.reload(); // refresh dashboard
  };

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess,
  });

  return (
    <button
      onClick={() => open()}
      disabled={!ready}
      className="bg-green-500 text-white px-4 py-2 rounded"
    >
      Connect Bank
    </button>
  );
}