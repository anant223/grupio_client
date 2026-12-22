import useEvents from "@/hooks/useEvents.js";
import GeoMap from "@/components/eventMap/EventsMap";
import useAuth from "@/hooks/useAuth";
import { useEffect } from "react";



const Events = () => {
  const { user } = useAuth();
  const { liveEvents, loading, liveEventsPreview } = useEvents();
  const {location} = user;
  const pageInfo = 1
  useEffect(() => {
    const coords = user?.location?.coordinates?.coordinates;
    // console.log(coords)
  
    const lat = coords?.[0];
    const lng = coords?.[1];
    // console.log(lat);
    // console.log(lng);
    if (lat && lng) {
      const x = liveEventsPreview({lat, lng});
      // console.log(x)  
    }
  }, [user]);

  return (
    <div className="w-full">
      <GeoMap
        events={liveEvents}
        eventPreview={liveEventsPreview}
        loading={loading}
        location={location}
        user={user}
        pageInfo={pageInfo}
      />
    </div>
  );

};
export default Events
