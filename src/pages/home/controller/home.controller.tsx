import { useEffect, useState } from "react";
import HomeView from "../view/home.view"
import api from "@/services/api";

function HomeController() {

  const [ homeCardData, setHomeCardData ] = useState();
  const [ homeChartData, setHomeChartData ] = useState();
  const [ homeGraficTypeData, setHomeGraficTypeData ] = useState();
  const [ homeTransactionBackwardData, setHomeTransactionBackwardData ] = useState(); 

  const handleShowDashboard = async () => {
    
    const [responseHomeCard, responseHomeChart, responseHomeGraficType, responseHomeTransactionBackward] = await Promise.all([
      api.get(`/transaction/dashboard/home-card`),
      api.get(`/transaction/dashboard/home-chart`),
      api.get(`/transaction/dashboard/home-grafic-type`),
      api.get(`/transaction/dashboard/home-transaction-backward`)
    ]);
    setHomeCardData(responseHomeCard.data.data);
    setHomeChartData(responseHomeChart.data.data);
    setHomeGraficTypeData(responseHomeGraficType.data.data);
    setHomeTransactionBackwardData(responseHomeTransactionBackward.data.data);
  }

  useEffect(() => {
    handleShowDashboard();
  }, []);

  return (
      <HomeView
        homeCardData={homeCardData}
        homeChartData={homeChartData}
        homeGraficTypeData={homeGraficTypeData}
        homeTransactionBackwardData={homeTransactionBackwardData}
      />
  )
}

export default HomeController