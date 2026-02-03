import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCompanyProfile } from "../../api";
import { CompanyProfile } from "../../company";
import Sidebar from "../../Components/Sidebar/Sidebar";
import CompanyDashboard from "../../Components/CompanyDashboard/CompanyDashboard";
import Tile from "../../Components/Tile/Tile";
import Spinner from "../../Components/Spinner/Spinner";
import CompFinder from "../../Components/CompFinder/CompFinder";
import EightKFinder from "../../Components/EightKFinder/EightFinder";

interface Props {}

const CompanyPage = (props: Props) => {
  let { ticker } = useParams();
  const [company, setCompany] = useState<CompanyProfile>();

  const [rateLimitExceeded, setRateLimitExceeded] = useState(false);
  useEffect(() => {
    const getProfileInit = async () => {
      const result = await getCompanyProfile(ticker!);
      if (result && result.rateLimitExceeded) {
        setRateLimitExceeded(true);
        setCompany(undefined);
      } else if (result && result.data && Array.isArray(result.data) && result.data.length > 0) {
        setRateLimitExceeded(false);
        setCompany(result.data[0]);
      } else {
        setRateLimitExceeded(false);
        setCompany(undefined);
      }
    };
    getProfileInit();
  }, [ticker]);
  return (
    <>
      {rateLimitExceeded ? (
        <div className="subscription-required-message">
          <span className="icon" role="img" aria-label="alert">⏳</span>
          <div>
            <div style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>API Rate Limit Exceeded</div>
            <div>You have made too many requests. Please wait and try again later.</div>
          </div>
        </div>
      ) : company ? (
        <div className="w-full relative flex ct-docs-disable-sidebar-content overflow-x-hidden">
          <Sidebar />
          <CompanyDashboard ticker={ticker!}>
            {/* You can pass children components here if needed */}
            <Tile
              title="Company Name"
              subTitle={company.companyName || "N/A"}
            />
            <Tile title="Price" subTitle={"$" + company.price.toString()} />
            {/* <Tile title="DCF" subTitle={company.dcf?.toString() || "N/A"} /> */}
            <Tile title="Market Cap" subTitle={"$" + company.marketCap.toString() || "N/A"} />
            <Tile title="Sector" subTitle={company.sector || "N/A"} />
            {/* <CompFinder ticker={company.symbol} /> */}
            {/* <EightKFinder ticker={company.symbol} /> */}
            <p className="bg-white shadow rounded text-medium font-medium text-gray-900 p-3 mt-1 m-4">
              {company.description}
            </p>
          </CompanyDashboard>
        </div>
      ) : (
        <Spinner />
      )}
    </>
  );
};

export default CompanyPage;
