
import  { useState , useEffect } from 'react';
import './PropertyFilter.css'; 


interface Property {
  id: number;
  type: 'Residential' | 'Commercial' | 'Agriculture' | 'Industrial';
  image: string;
  
}


const properties: Property[] = [
  {
    id: 1,
    type: 'Residential',
    image: "/Task-4-Adv/assets/filter1.jpg",
    
  },
  {
    id: 2,
    type: 'Residential',
    image: "/Task-4-Adv/assets/filter2.png", 
    
  },
  {
    id: 3,
    type: 'Residential',
    image: "/Task-4-Adv/assets/filter3.png", 
    
  },
  {
    id: 4,
    type: 'Commercial',
    image: '/Task-4-Adv/assets/property1.png',
  },
  {
    id: 5,
    type: 'Commercial',
    image: '/Task-4-Adv/assets/property2.png',
  },
  {
    id: 6,
    type: 'Commercial',
    image: '/Task-4-Adv/assets/property3.png',
  },


  {
    id: 7,
    type: 'Agriculture',
    image: '/Task-4-Adv/assets/property4.png',
  },
  {
    id: 8,
    type: 'Agriculture',
    image: '/Task-4-Adv/assets/property2.png',
  },
  {
    id: 9,
    type: 'Agriculture',
    image: '/Task-4-Adv/assets/property5.png',
  },
  {
    id: 10,
    type: 'Industrial',
    image: '/Task-4-Adv/assets/filter2.png',
  },
  {
    id: 11,
    type: 'Industrial',
    image: '/Task-4-Adv/assets/filter3.png',
  },
  {
    id: 12,
    type: 'Industrial',
    image: '/Task-4-Adv/assets/filter1.jpg',
  },
];

const PropertyFilter= () => {
    const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  const [activeFilter, setActiveFilter] = useState<Property['type']>('Residential');


  const filteredItems = properties.filter(
    (item) => item.type === activeFilter
  );

  return (
    <div className="pr-filter-container container">
      <nav className="pr-filter-nav">
        {['Residential', 'Commercial', 'Agriculture', 'Industrial'].map((type) => (
          <button
            key={type}
            className={`pr-filter-nav-btn ${activeFilter === type ? 'active' : ''}`}
            onClick={() => setActiveFilter(type as Property['type'])}
          >
            {type} Property
          </button>
        ))}
      </nav>

      <div className="pr-grid">
        {filteredItems.map((item) => (
            <div key={item.id} className={`pr-card ${animated ? 'animate' : ''}`}>
            <div className="pr-image-container">
              <img src={item.image} alt={`${item.type} Property`} className="pr-image" />
              <div className="pr-badges">
              <span className="badge-featured">Featured</span>
                <span className="badge-3d">3D</span>
              </div>
            </div>
         
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropertyFilter;