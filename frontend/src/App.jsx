import { Credits } from "./site";
import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Home from "./Home/RealEstateSection";
import O_nas from "./O_nas/RealEstateListingView";
import New from "./New/RealEstateListingView";
import { lazy, Suspense } from "react";
const Registration = lazy(() => import("./Registration"));
import Login from "./Login";
import Filter from "./Filter/RentalPropertySection";
import Object from "./Object/FeatureSectionWithJoinUs";
import Bid from "./Bid/RentalRequestSection";
import Contract from "./Contract/PaymentConfirmationLayout";
import Profile from "./Profile/DashboardLayout";

import { useLocation, Navigate } from "react-router-dom";
import { useLayoutEffect } from "react";
function Pages() {
  const loc = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [loc]);
  return (
    <>
      <Navbar />
      <Suspense fallback={<p role="status">Загрузка…</p>}>
        <Routes key={loc.pathname + loc.search}>
          <Route path="/Credits" element={<Credits />} />
          <Route path="*" element={<Navigate replace to="/" />} />
          <Route path="/" element={<Home />}></Route>
          <Route path="/O_nas" element={<O_nas />}></Route>
          <Route path="/New" element={<New />}></Route>
          <Route path="/Registration" element={<Registration />}></Route>
          <Route path="/Login" element={<Login />}></Route>
          <Route path="/Filter" element={<Filter />}></Route>
          <Route path="/Object" element={<Object />}></Route>
          <Route path="/Bid" element={<Bid />}></Route>
          <Route path="/Contract" element={<Contract />}></Route>
          <Route path="/Profile" element={<Profile />}></Route>
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

function App() {
  return (
    <HashRouter>
      <Pages />
    </HashRouter>
  );
}
export default App;
