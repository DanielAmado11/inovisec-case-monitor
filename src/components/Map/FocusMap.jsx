import { useEffect } from "react";
import { useMap } from "react-leaflet";

const FocusMap = ({ selectedCase }) => {
  const map = useMap();
  useEffect(() => {
    if (selectedCase) {
      map.flyTo([selectedCase.latitude, selectedCase.longitude], 16, {
        animate: true,
        duration: 1.5,
      });
    }
  }, [selectedCase, map]);

  return null;
};

export default FocusMap;
