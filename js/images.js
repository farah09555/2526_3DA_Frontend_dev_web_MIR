export function getCarImageUrl(car) {
  const make = (car.make || car.brand || "").toLowerCase();
  const model = (car.model || "").toLowerCase();

  if (make.includes("ferrari") && model.includes("f40")) return "./images/ferrari_f40.jpg";
  if (make.includes("ferrari") && model.includes("250")) return "./images/ferrari_250_gto.jpg";

  if (make.includes("porsche") && model.includes("911")) return "./images/porsche_911.jpg";
  if (make.includes("chevrolet") && model.includes("camaro")) return "./images/camaro_1969.jpg";
  if (make.includes("ford") && model.includes("mustang")) return "./images/mustang_1967.jpg";
  if (make.includes("mercedes") && model.includes("300")) return "./images/mercedes_300sl.jpg";

  return "./images/placeholder.jpg";
}
