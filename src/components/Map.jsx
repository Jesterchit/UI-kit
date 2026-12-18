export default function Map() {
  return (
    <div className="map" id="map" aria-label="Демонстрационная карта">
      <div className="map-road road-one" />
      <div className="map-road road-two" />
      <div className="map-road road-three" />
      <div className="map-pin"><span>●</span></div>
      <div className="map-label">Место на карте</div>
    </div>
  );
}