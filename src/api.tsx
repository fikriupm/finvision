import axios from 'axios';
import { CompanyIncomeStatement, CompanyKeyMetrics, CompanyProfile, CompanySearch } from "./company";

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
    const data = await axios.get<SearchResponse>(
      `https://financialmodelingprep.com/stable/search-name?query=${query}&limit=10&exchange=NASDAQ&apikey=${process.env.REACT_APP_API_KEY}`
    );
    return data;
  } catch (error) {
    if (isAxiosError(error)) {
      console.log("error message: ", error.message);
      return error.message;
    } else if (error instanceof Error) {
      console.log("unexpected error: ", error.message);
      return error.message;
    } else {
      console.log("unexpected error: ", error);
      return "An unexpected error has occurred.";
    }
  }
};

export const getCompanyProfile = async (query: string) => {
  try {
    const data = await axios.get<CompanyProfile[]>(
      `https://financialmodelingprep.com/stable/profile?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`

    )
    return data;
  } catch (error: any) {
    console.error("Error fetching company profile:", error.message);
  }
};

export const getKeyMetrics = async (query: string) => {
  try {
    const response = await axios.get<CompanyKeyMetrics[]>(
      ` https://financialmodelingprep.com/stable/key-metrics-ttm?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`,
      { validateStatus: () => true } // allow us to handle all status codes
    );
    if (response.status === 402 || response.status === 403) {
      // Subscription required
      return { subscriptionRequired: true, data: undefined };
    }
    if (response?.data && Array.isArray(response.data) && response.data.length > 0) {
      return { subscriptionRequired: false, data: response.data };
    } else {
      // No data, but not a subscription issue
      return { subscriptionRequired: false, data: undefined };
    }
  } catch (error: any) {
    console.error("Error Message:", error.message);
    // Treat errors as unknown/no data, not as subscription required
    return { subscriptionRequired: false, data: undefined };
  }
};

export const getIncomeStatement = async (query: string) => {
  try {
    const response = await axios.get<CompanyIncomeStatement[]>(
      `https://financialmodelingprep.com/stable/income-statement?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`,
      { validateStatus: () => true }
    );
    if (response.status === 402 || response.status === 403) {
      // Subscription required
      return { subscriptionRequired: true, data: undefined };
    }
    if (response?.data && Array.isArray(response.data) && response.data.length > 0) {
      return { subscriptionRequired: false, data: response.data };
    } else {
      // No data, but not a subscription issue
      return { subscriptionRequired: false, data: undefined };
    }
  } catch (error: any) {
    console.error("Error fetching company profile:", error.message);
    return { subscriptionRequired: false, data: undefined };
  }
};

