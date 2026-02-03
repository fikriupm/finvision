import React, { useEffect, useState } from 'react'
import { CompanyKeyMetrics } from '../../company';
import { useOutletContext } from 'react-router-dom';
import { getKeyMetrics } from '../../api';
import RatioList from '../RatioList/RatioList';
import Spinner from '../Spinner/Spinner';
import { formatLargeNonMonetaryNumber, formatRatio } from '../../Helpers/NumberFormatting';

type Props = {}


const tableConfig = [
  {
    label: "Market Cap",
    render: (company: CompanyKeyMetrics) => formatLargeNonMonetaryNumber(company.marketCap ?? "N/A"),
    subTitle: "Total value of all a company's shares of stock",
  },
  {
    label: "Current Ratio",
    render: (company: CompanyKeyMetrics) => formatRatio(company.currentRatioTTM),
    subTitle:
      "Measures the companies ability to pay short term debt obligations",
  },
  {
    label: "Return On Equity",
    render: (company: CompanyKeyMetrics) => formatRatio(company.returnOnEquityTTM),
    subTitle:
      "Return on equity is the measure of a company's net income divided by its shareholder's equity",
  },
  {
    label: "Return On Assets",
    render: (company: CompanyKeyMetrics) =>  formatRatio(company.returnOnTangibleAssetsTTM),
    subTitle:
      "Return on assets is the measure of how effective a company is using its assets",
  },
  {
    label: "Free Cash Flow Yield",
    render: (company: CompanyKeyMetrics) =>  formatRatio(company.freeCashFlowYieldTTM),
    subTitle: "Free cash flow relative to market cap",
  },
  {
    label: "Tangible Asset Value",
    render: (c: CompanyKeyMetrics) => formatRatio(c.tangibleAssetValueTTM),
    subTitle:
      "Net tangible assets (assets excluding intangibles)",
  },
  {
    label: "PE Ratio",
    render: (company: CompanyKeyMetrics) =>
      company.earningsYieldTTM ? formatRatio(1 / company.earningsYieldTTM) : "N/A",
    subTitle: "Price paid per unit of earnings",
  },
  {
    label: "Capex to Revenue TTM",
    render: (c: CompanyKeyMetrics) =>
      formatRatio(c.capexToRevenueTTM),
    subTitle:
      "Capital expenditure as a percentage of revenue",
  },
  {
    label: "Graham Number",
    render: (company: CompanyKeyMetrics) =>  formatRatio(company.grahamNumberTTM),
    subTitle:
      "This is the upperbound of the price range that a defensive investor should pay for a stock",
  },
  {
    label: "Return On Invested Capital (ROIC)",
    render: (company: CompanyKeyMetrics) =>
      formatRatio(company.returnOnInvestedCapitalTTM),
    subTitle:
      "Efficiency of capital allocation",
  },
];

const CompanyProfile = (props: Props) => {
  const ticker = useOutletContext<string>();
  const [companyData, setCompanyData] = useState<CompanyKeyMetrics>();
  const [isSubscriptionRequired, setIsSubscriptionRequired] = useState(false);
  useEffect(() => {
    const getCompanyKeyRatios = async () => {
      const value = await getKeyMetrics(ticker);
      if (value.subscriptionRequired) {
        setIsSubscriptionRequired(true);
        setCompanyData(undefined);
      } else if (value.data && Array.isArray(value.data) && value.data.length > 0) {
        setIsSubscriptionRequired(false);
        setCompanyData(value.data[0]);
      } else {
        setIsSubscriptionRequired(false);
        setCompanyData(undefined);
      }
    };
    getCompanyKeyRatios();
  }, [ticker]);
  return (
    <>
      {isSubscriptionRequired ? (
        <div className="subscription-required-message">
        <span className="icon" role="img" aria-label="lock">🔒</span>
          <div>
            <div style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Premium Data Required</div>
            <div>This stock requires a paid API subscription to view key metrics.</div>
          </div>
        </div>
      ) : companyData ? (
        <>
          <RatioList config={tableConfig} data={companyData} />
        </>
      ) : (
        <Spinner />
      )}
    </>
  );
};


export default CompanyProfile