import assert from "node:assert/strict";
import { eligiblePetsForPerPetOffer } from "../supabase/functions/_shared/offerEligibility";

const pets = [
  { id: "bella", pet_name: "Bella", pet_type: "dog", is_covered: true },
  { id: "daisy", pet_name: "Daisy", pet_type: "dog", is_covered: false },
  { id: "luna", pet_name: "Luna", pet_type: "cat", is_covered: true },
  { id: "milo", pet_name: "Milo", pet_type: "cat", is_covered: null },
];

assert.deepEqual(eligiblePetsForPerPetOffer(pets, "dog").map((pet) => pet.id), ["bella"]);
assert.deepEqual(eligiblePetsForPerPetOffer(pets, "cat").map((pet) => pet.id), ["luna"]);
assert.deepEqual(eligiblePetsForPerPetOffer(pets, null).map((pet) => pet.id), ["bella", "luna"]);
assert.deepEqual(eligiblePetsForPerPetOffer(pets, "rabbit"), []);
assert.deepEqual(eligiblePetsForPerPetOffer(null, "dog"), []);
assert.deepEqual(eligiblePetsForPerPetOffer([], null), []);
console.log("Per-pet offers include only covered pets that match the offer pet type.");
