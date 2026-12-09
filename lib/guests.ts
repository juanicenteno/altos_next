// Reglas de huéspedes por habitación, tomadas de la configuración del motor de PxSol (verificado en diciembre 2026):
// - hasta 4 personas por habitación (MaxAdult 4); los bebés (0 a 2 años) NO cuentan en ese máximo
// - hasta 2 menores (MaxChild 2), de 0 a 15 años (MaxChildrensAge 15); de ellos, 1 bebé como máximo
// Mientras un niño no tiene edad elegida puede terminar siendo bebé o no: lo resolvemos buscando si existe alguna
// combinación válida (feasible). Así, con 4 adultos se puede sumar 1 niño, pero su edad solo puede ser de 0 a 2.
export const MAX_PAX = 4;
export const MAX_KIDS = 2;
export const MAX_BABIES = 1;
export const BABY_MAX_AGE = 2;
export const KID_MAX_AGE = 15;

export type Ages = (number | null)[];

const isBaby = (a: number | null) => a !== null && a <= BABY_MAX_AGE;

/** Personas que cuentan para el máximo de la habitación (adultos + niños de 3 años o más; los sin edad, como no bebés). */
export const countedPax = (adults: number, ages: Ages) => adults + ages.filter((a) => !isBaby(a)).length;

/** ¿Hay forma de completar las edades que faltan y respetar todas las reglas? */
export function feasible(adults: number, ages: Ages): boolean {
  if (adults < 1 || ages.length > MAX_KIDS) return false;
  const babies = ages.filter(isBaby).length;
  const unknown = ages.filter((a) => a === null).length;
  const known = adults + ages.filter((a) => a !== null && !isBaby(a)).length;
  // cuántos de los niños sin edad tendrían que ser bebés para no pasar de 4
  const mustBeBabies = Math.max(0, known + unknown - MAX_PAX);
  return mustBeBabies <= unknown && babies + mustBeBabies <= MAX_BABIES;
}

export const canAddAdult = (adults: number, ages: Ages) => feasible(adults + 1, ages);
export const canAddKid = (adults: number, ages: Ages) => ages.length < MAX_KIDS && feasible(adults, [...ages, null]);
/** ¿Se puede elegir esta edad para el niño i? */
export const ageAllowed = (adults: number, ages: Ages, i: number, age: number) =>
  feasible(adults, ages.map((a, j) => (j === i ? age : a)));
