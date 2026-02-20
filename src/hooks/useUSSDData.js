import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

export const useUSSDData = () => {
  const [ussdCodes, setUssdCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCodes = async () => {
      try {
        setLoading(true);
        // In a real production app, this URL could be your backend server
        const response = await axios.get('/ussd_data.json');
        setUssdCodes(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching USSD codes:", err);
        setError("Failed to load USSD codes. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCodes();
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = new Set(ussdCodes.map(code => code.category));
    return ['All', ...Array.from(uniqueCategories)];
  }, [ussdCodes]);

  const countries = useMemo(() => {
    const uniqueCountries = new Set(ussdCodes.map(code => code.country));
    return ['All', ...Array.from(uniqueCountries)];
  }, [ussdCodes]);

  const providers = useMemo(() => {
    const uniqueProviders = new Set(ussdCodes.map(code => code.provider));
    return Array.from(uniqueProviders);
  }, [ussdCodes]);

  return { ussdCodes, loading, error, categories, countries, providers };
};
