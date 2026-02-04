type PointType = {
  x: number;
  y: number;
};

interface PointInterface {
  x: number;
  y: number;
}

function printPoint(point: PointType | PointInterface){
  console.log(point.x, point.y);
}



export default printPoint