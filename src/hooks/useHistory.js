import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHistory } from "@/features/authActions";
import {selectUserHistory, selectUpcomingOrganized, selectUpcomingSubs, selectPastSubs, selectPastOrganized} from "@/app/selector/authSelector";
import { clearError } from "@/app/slices/authSlice";


const useHistory = () => {
  const dispatch = useDispatch();
  const upcomingOrganizedEvents = useSelector(selectUpcomingOrganized)
  const {past}  = useSelector(selectPastOrganized)
  const upcomingSubsEvents = useSelector(selectUpcomingSubs);
  const pastSubsEvents = useSelector(selectPastSubs);
  const {subscribed, organized} = useSelector(selectUserHistory)
  

  useEffect(() => {
      dispatch(fetchHistory());
  }, [dispatch]);

  return {
    organized,
    subscribed,
    upcomingOrganizedEvents,
    pastOrganizedEvents
  };
};

export default useHistory;
