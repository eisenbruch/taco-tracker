import type { TacoTruck } from "../data/tacoTrucks";

interface Props {
  truck: TacoTruck;
}

export default function TruckPopup({ truck }: Props) {
  return (
    <div className="truck-popup">
      <h3>{truck.name}</h3>
      <p className="popup-neighborhood">{truck.neighborhood}</p>
      <p className="popup-description">{truck.description}</p>
    </div>
  );
}
