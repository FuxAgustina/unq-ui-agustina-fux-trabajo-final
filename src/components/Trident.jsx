const PIXELS = [
  "0,0", "5,0", "10,0", "0,1", "5,1", "10,1", "0,2", "5,2", "10,2",
  "0,3", "1,3", "5,3", "9,3", "10,3", "1,4", "5,4", "9,4", "2,5", "5,5", "8,5",
  "3,6", "4,6", "5,6", "6,6", "7,6", "5,7", "5,8", "5,9", "5,10", "5,11",
  "5,12", "5,13", "5,14", "5,15",
];

function Trident({ size = 48 }) {
  return (
    <svg
      className="trident"
      width={size}
      height={(size * 16) / 11}
      viewBox="0 0 11 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {PIXELS.map((pixel) => {
        const [x, y] = pixel.split(",");
        return <rect key={pixel} x={x} y={y} width="1" height="1" />;
      })}
    </svg>
  );
}

export default Trident;
