import React, { useEffect, useState } from "react";
import { CompanyIncomeStatement } from "../../company";
import { useOutletContext } from "react-router-dom";
import { getIncomeStatement } from "../../api";
import Table from "../Table/Table";

type Props = {};
const configs = [
  {
    label: "Date",
    render: (company: CompanyIncomeStatement) => company.date,
  },
  {
    label: "Revenue",
    render: (company: CompanyIncomeStatement) => company.revenue,
  },
  {
    label: "Cost Of Revenue",
    render: (company: CompanyIncomeStatement) => company.costOfRevenue,
  },
  {
    label: "Depreciation",
    render: (company: CompanyIncomeStatement) =>
      company.depreciationAndAmortization,
  },
  {
    label: "Operating Income",
    render: (company: CompanyIncomeStatement) => company.operatingIncome,
  },
  {
    label: "Income Before Taxes",
    render: (company: CompanyIncomeStatement) => company.incomeBeforeTax,
  },
  {
    label: "Net Income",
    render: (company: CompanyIncomeStatement) => company.netIncome,
  },
  {
    label: "Net Income Ratio",
    render: (company: CompanyIncomeStatement) =>
      company.revenue
        ? ((company.netIncome / company.revenue) * 100).toFixed(2) + "%"
        : "N/A",
  },
  {
    label: "Earnings Per Share",
    render: (company: CompanyIncomeStatement) => company.eps,
  },
  {
    label: "Earnings Per Diluted",
    render: (company: CompanyIncomeStatement) => company.epsDiluted,
  },
  {
    label: "Gross Profit Ratio",
    render: (company: CompanyIncomeStatement) =>
      company.revenue
        ? ((company.grossProfit / company.revenue) * 100).toFixed(2) + "%"
        : "N/A",
  },
  {
    label: "Operating Income Ratio",
    render: (company: CompanyIncomeStatement) =>
      company.revenue
        ? ((company.operatingIncome / company.revenue) * 100).toFixed(2) + "%"
        : "N/A",
  },
  {
    label: "Income Before Taxes Ratio",
    render: (company: CompanyIncomeStatement) =>
      company.revenue
        ? ((company.incomeBeforeTax / company.revenue) * 100).toFixed(2) + "%"
        : "N/A",
  },
];

const IncomeStatement = (props: Props) => {
  const ticker = useOutletContext<string>();
  const [incomeStatement, setIncomeStatement] = useState<CompanyIncomeStatement[]>();
  const [isSubscriptionRequired, setIsSubscriptionRequired] = useState(false);
  useEffect(() => {
    const incomeStatementFetch = async () => {
      const result = await getIncomeStatement(ticker);
      if (result && result.subscriptionRequired) {
        setIsSubscriptionRequired(true);
        setIncomeStatement(undefined);
      } else if (result && result.data && Array.isArray(result.data) && result.data.length > 0) {
        setIsSubscriptionRequired(false);
        setIncomeStatement(result.data);
      } else {
        setIsSubscriptionRequired(false);
        setIncomeStatement(undefined);
      }
    };
    incomeStatementFetch();
  }, [ticker]);

  return (
    <>
      {isSubscriptionRequired ? (
        <div className="subscription-required-message">
          <span className="icon" role="img" aria-label="lock">🔒</span>
          <div>
            <div style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Premium Data Required</div>
            <div>This stock requires a paid API subscription to view the income statement.</div>
          </div>
        </div>
      ) : incomeStatement ? (
        <>
          <Table config={configs} data={incomeStatement} />
        </>
      ) : (
        <> Loading...</>
      )}
    </>
  );
};

export default IncomeStatement;
