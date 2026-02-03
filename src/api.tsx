import axios from 'axios';
import { CompanyBalanceSheet, CompanyCashFlow, CompanyCompData, CompanyEightK, CompanyIncomeStatement, CompanyKeyMetrics, CompanyProfile, CompanySearch } from "./company";

// Simple delay helper to throttle API requests
function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Custom type guard for AxiosError
function isAxiosError(error: unknown): error is { isAxiosError: boolean; message: string } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'isAxiosError' in error &&
    (error as any).isAxiosError === true
  );
}
export interface SearchResponse {
  data: CompanySearch[];
}

export const searchCompanies = async (query: string) => {
  try {
    await delay(350); // Throttle requests (adjust ms as needed)
    const response = await axios.get<SearchResponse>(
      `https://financialmodelingprep.com/stable/search-name?query=${query}&limit=10&exchange=NASDAQ&apikey=${process.env.REACT_APP_API_KEY}`,
      { validateStatus: () => true }
    );
    if (response.status === 429) {
      // Rate limit exceeded
      return { rateLimitExceeded: true, data: undefined };
    }
    if (response?.data && Array.isArray(response.data)) {
      return { rateLimitExceeded: false, data: response.data };
    } else {
      return { rateLimitExceeded: false, data: undefined };
    }
  } catch (error) {
    if (isAxiosError(error)) {
      console.log("error message: ", error.message);
      return { rateLimitExceeded: false, data: undefined };
    } else if (error instanceof Error) {
      console.log("unexpected error: ", error.message);
      return { rateLimitExceeded: false, data: undefined };
    } else {
      console.log("unexpected error: ", error);
      return { rateLimitExceeded: false, data: undefined };
    }
  }
};

export const getCompanyProfile = async (query: string) => {
  try {
    await delay(350);
    const response = await axios.get<CompanyProfile[]>(
      `https://financialmodelingprep.com/stable/profile?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`,
      { validateStatus: () => true }
    );
    if (response.status === 429) {
      return { rateLimitExceeded: true, data: undefined };
    }
    if (response?.data && Array.isArray(response.data) && response.data.length > 0) {
      return { rateLimitExceeded: false, data: response.data };
    } else {
      return { rateLimitExceeded: false, data: undefined };
    }
  } catch (error: any) {
    console.error("Error fetching company profile:", error.message);
    return { rateLimitExceeded: false, data: undefined };
  }
};

export const getKeyMetrics = async (query: string) => {
  try {
    await delay(350);
    const response = await axios.get<CompanyKeyMetrics[]>(
      ` https://financialmodelingprep.com/stable/key-metrics-ttm?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`,
      { validateStatus: () => true }
    );
    if (response.status === 429) {
      return { rateLimitExceeded: true, subscriptionRequired: false, data: undefined };
    }
    if (response.status === 402 || response.status === 403) {
      // Subscription required
      return { rateLimitExceeded: false, subscriptionRequired: true, data: undefined };
    }
    if (response?.data && Array.isArray(response.data) && response.data.length > 0) {
      return { rateLimitExceeded: false, subscriptionRequired: false, data: response.data };
    } else {
      // No data, but not a subscription issue
      return { rateLimitExceeded: false, subscriptionRequired: false, data: undefined };
    }
  } catch (error: any) {
    console.error("Error Message:", error.message);
    return { rateLimitExceeded: false, subscriptionRequired: false, data: undefined };
  }
};

export const getIncomeStatement = async (query: string) => {
  try {
    await delay(350);
    const response = await axios.get<CompanyIncomeStatement[]>(
      `https://financialmodelingprep.com/stable/income-statement?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`,
      { validateStatus: () => true }
    );
    if (response.status === 429) {
      return { rateLimitExceeded: true, subscriptionRequired: false, data: undefined };
    }
    if (response.status === 402 || response.status === 403) {
      // Subscription required
      return { rateLimitExceeded: false, subscriptionRequired: true, data: undefined };
    }
    if (response?.data && Array.isArray(response.data) && response.data.length > 0) {
      return { rateLimitExceeded: false, subscriptionRequired: false, data: response.data };
    } else {
      return { rateLimitExceeded: false, subscriptionRequired: false, data: undefined };
    }
  } catch (error: any) {
    console.error("Error fetching company profile:", error.message);
    return { rateLimitExceeded: false, subscriptionRequired: false, data: undefined };
  }
};

export const getBalanceSheet = async (query: string) => {
  try {
    await delay(350);
    const response = await axios.get<CompanyBalanceSheet[]>(
      `https://financialmodelingprep.com/stable/balance-sheet-statement?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`,
      { validateStatus: () => true }
    );
    if (response.status === 429) {
      return { rateLimitExceeded: true, subscriptionRequired: false, data: undefined };
    }
    if (response.status === 402 || response.status === 403) {
      // Subscription required
      return { rateLimitExceeded: false, subscriptionRequired: true, data: undefined };
    }
    if (response?.data && Array.isArray(response.data) && response.data.length > 0) {
      return { rateLimitExceeded: false, subscriptionRequired: false, data: response.data };
    } else {
      return { rateLimitExceeded: false, subscriptionRequired: false, data: undefined };
    }
  } catch (error: any) {
    console.error("Error fetching company profile:", error.message);
    return { rateLimitExceeded: false, subscriptionRequired: false, data: undefined };
  }
};

export const getCashFlow = async (query: string) => {
  try {
    await delay(350);
    const response = await axios.get<CompanyCashFlow[]>(
      `https://financialmodelingprep.com/stable/cash-flow-statement?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`,
      { validateStatus: () => true }
    );
    if (response.status === 429) {
      return { rateLimitExceeded: true, subscriptionRequired: false, data: undefined };
    }
    if (response.status === 402 || response.status === 403) {
      // Subscription required
      return { rateLimitExceeded: false, subscriptionRequired: true, data: undefined };
    }
    if (response?.data && Array.isArray(response.data) && response.data.length > 0) {
      return { rateLimitExceeded: false, subscriptionRequired: false, data: response.data };
    } else {
      return { rateLimitExceeded: false, subscriptionRequired: false, data: undefined };
    }
  } catch (error: any) {
    console.error("Error fetching company profile:", error.message);
    return { rateLimitExceeded: false, subscriptionRequired: false, data: undefined };
  }
};

export const getCompData = async (query: string) => {
  try {
    await delay(350);
    const data = await axios.get<CompanyCompData[]>(
      // `https://financialmodelingprep.com/api/v4/stock_peers?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`
      `https://financialmodelingprep.com/stable/stock-peers?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`
    );
    return data;
  } catch (error: any) {
    console.log("error message: ", error.message);
  }
};

export const getEightK = async (query: string) => {
  try {
    await delay(350);
    const data = await axios.get<CompanyEightK[]>(
      // `https://financialmodelingprep.com/api/v4/stock_peers?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`
      `https://financialmodelingprep.com/stable/sec-filings-8k?from=2024-01-01&to=2024-03-01&page=0&limit=100&apikey=${process.env.REACT_APP_API_KEY}`
    );
    return data;
  } catch (error: any) {
    console.log("error message: ", error.message);
  }
};