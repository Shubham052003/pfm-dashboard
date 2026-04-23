import axios from 'axios';

const API = 'http://localhost:5000/api/plaid';

const getAuthHeader = () => {
  const token = localStorage.getItem('pfm_token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Create Link Token
export const createLinkToken = async () => {
    const res = await axios.post('http://localhost:5000/api/plaid/create-link-token'); 
    return res.data;
};

//  Exchange Public Token
export const exchangePublicToken = async (public_token) => {
  const res = await axios.post(
    `${API}/exchange-public-token`,
    { public_token },
    getAuthHeader()
  );
  return res.data;
};

//  Get Accounts
export const getAccounts = async () => {
  const res = await axios.get("http://localhost:5000/api/plaid/accounts");
  return res.data;
};

//  Get Transactions
export const getTransactions = async () => {
  const res = await axios.post("http://localhost:5000/api/plaid/transactions");
  return res.data;
};