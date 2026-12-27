import { useParams } from "../../site";
import { useState } from "react";
import UserDashboard from "../UserDashboard";
import MyListingsWidget from "../MyListingsWidget";
import FavoriteSelectionView from "../FavoriteSelectionView";
import ReservationBlockRenderer from "../ReservationBlockRenderer";
import CombinedRentalRequests from "../CombinedRentalRequests";
import "./style.css";

function DashboardLayout() {
  const [selectedPage, setSelectedPage] = useState(
    useParams().get("tab") || "my_ads",
  );

  return (
    <div className="user-profile-container-9">
      <UserDashboard
        selectedPage={selectedPage}
        onSelectPage={setSelectedPage}
      />

      {selectedPage === "my_ads" && <MyListingsWidget />}

      {selectedPage === "favorites" && <FavoriteSelectionView />}

      {selectedPage === "bookings" && <ReservationBlockRenderer />}

      {selectedPage === "rental_requests" && <CombinedRentalRequests />}
    </div>
  );
}

export default DashboardLayout;
