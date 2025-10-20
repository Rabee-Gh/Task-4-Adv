
import "./PropertyList.css";

type Property = {
  id: number;
  imageUrl: string;
  price: string;
  title: string;
  location: string;
};

const properties: Property[] = [
  {
    id: 1,
    imageUrl: "/Task-4-Adv/assets/property1.png",
    price: "$300000",
    title: "Luxury Apartment in California",
    location: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
  },
  {
    id: 2,
    imageUrl: "/Task-4-Adv/assets/property2.png",
    price: "$300000",
    title: "Luxury Apartment in California",
    location: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
  },
  {
    id: 3,
    imageUrl: "/Task-4-Adv/assets/property3.png",
    price: "$300000",
    title: "Luxury Apartment in California",
    location: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
  },
  {
    id: 4,
    imageUrl: "/Task-4-Adv/assets/property4.png",
    price: "$300000",
    title: "Luxury Apartment in California",
    location: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
  },
  {
    id: 5,
    imageUrl: "/Task-4-Adv/assets/property5.png",
    price: "$300000",
    title: "Luxury Apartment in California",
    location: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
  },
  {
    id: 6,
    imageUrl: "/Task-4-Adv/assets/property6.png",
    price: "$300000",
    title: "Luxury Apartment in California",
    location: "1901 Thornridge Cir. Shiloh, Hawaii 81063",
  },
];

function PropertyList() {
  return (
    <div className="property-grid container">
      {properties.map((property) => (
        <div key={property.id} className="property-card">
          <img src={property.imageUrl} alt="Property" className="property-image" />
          <div className="property-info">
            <h3 className="property-price">{property.price}</h3>
            <h4 className="property-title">{property.title}</h4>
            <div className="property-location">
              <span className="location-icon"><img src="/Task-4-Adv/assets/location.svg" alt="" /></span>
              <span>{property.location}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PropertyList;
