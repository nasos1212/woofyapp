export interface PerPetOfferPet {
  id: string;
  pet_name: string;
  pet_type: string | null;
  is_covered: boolean | null;
}

/** Per-pet offers apply only to pets currently included in the member's paid plan. */
export function eligiblePetsForPerPetOffer<T extends PerPetOfferPet>(
  pets: T[] | null | undefined,
  petType?: string | null,
): T[] {
  return (pets ?? []).filter(
    (pet) => pet.is_covered === true && (!petType || pet.pet_type === petType),
  );
}
