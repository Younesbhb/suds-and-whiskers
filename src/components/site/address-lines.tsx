import { business } from "@/content/business";

export function AddressLines() {
  const { street, city, province, postalCode } = business.address;
  return (
    <>
      {street}
      <br />
      {city} ({province}) {postalCode}
    </>
  );
}
