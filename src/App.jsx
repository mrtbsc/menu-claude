import React, { useState } from 'react';

const MenuItem = ({ name, image, isSelected, onClick }) => (
  <div
    onClick={onClick}
    className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
      isSelected ? 'ring-4 ring-amber-500 scale-95' : 'hover:scale-105'
    }`}
  >
    <img
      src={image}
      alt={name}
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
    <div className="absolute inset-0 flex items-end p-4">
      <h3 className="text-white font-semibold text-lg leading-tight">{name}</h3>
    </div>
  </div>
);

const SectionHeading = ({ children }) => (
  <div className="flex items-center gap-4 my-8">
    <div className="flex-1 h-px bg-gray-300" />
    <h2 className="text-xl font-light tracking-wider uppercase text-gray-700">
      {children}
    </h2>
    <div className="flex-1 h-px bg-gray-300" />
  </div>
);

export default function App() {
  const [selected, setSelected] = useState({});

  const menuData = {
    appetizers: [
      { id: 'a1', name: 'Bruschetta', image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=500&h=500&fit=crop' },
      { id: 'a2', name: 'Caprese Salad', image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=500&h=500&fit=crop' },
      { id: 'a3', name: 'Spring Rolls', image: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=500&h=500&fit=crop' },
      { id: 'a4', name: 'Shrimp Cocktail', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&h=500&fit=crop' },
      { id: 'a5', name: 'Caesar Salad', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&h=500&fit=crop' },
      { id: 'a6', name: 'Chicken Wings', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&h=500&fit=crop' },
    ],
    mains: [
      { id: 'm1', name: 'Grilled Salmon', image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=500&h=500&fit=crop' },
      { id: 'm2', name: 'Ribeye Steak', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&h=500&fit=crop' },
      { id: 'm3', name: 'Pasta Carbonara', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&h=500&fit=crop' },
      { id: 'm4', name: 'Chicken Parmesan', image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=500&h=500&fit=crop' },
      { id: 'm5', name: 'Vegetable Curry', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&h=500&fit=crop' },
      { id: 'm6', name: 'Fish Tacos', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500&h=500&fit=crop' },
      { id: 'm7', name: 'Lamb Chops', image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=500&h=500&fit=crop' },
      { id: 'm8', name: 'Sushi Platter', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&h=500&fit=crop' },
    ],
    desserts: [
      { id: 'd1', name: 'Chocolate Cake', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop' },
      { id: 'd2', name: 'Tiramisu', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=500&fit=crop' },
      { id: 'd3', name: 'Crème Brûlée', image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=500&h=500&fit=crop' },
      { id: 'd4', name: 'Cheesecake', image: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=500&h=500&fit=crop' },
      { id: 'd5', name: 'Ice Cream Sundae', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&h=500&fit=crop' },
      { id: 'd6', name: 'Apple Pie', image: 'https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=500&h=500&fit=crop' },
      { id: 'd7', name: 'Panna Cotta', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&h=500&fit=crop' },
    ],
  };

  const toggleSelection = (id) => {
    setSelected(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSave = () => {
    const selectedItems = Object.keys(selected).filter(key => selected[key]);
    if (selectedItems.length === 0) {
      alert('Please select at least one item!');
    } else {
      alert(`You've selected ${selectedItems.length} item(s)! ✨`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl md:text-6xl lg:text-7xl text-center mb-12 text-gray-800" 
            style={{ fontFamily: 'Brush Script MT, cursive' }}>
          What do you wanna have?
        </h1>

        {/* Appetizers */}
        <section>
          <SectionHeading>Appetizers</SectionHeading>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {menuData.appetizers.map(item => (
              <MenuItem
                key={item.id}
                name={item.name}
                image={item.image}
                isSelected={selected[item.id]}
                onClick={() => toggleSelection(item.id)}
              />
            ))}
          </div>
        </section>

        {/* Mains */}
        <section>
          <SectionHeading>Mains</SectionHeading>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {menuData.mains.map(item => (
              <MenuItem
                key={item.id}
                name={item.name}
                image={item.image}
                isSelected={selected[item.id]}
                onClick={() => toggleSelection(item.id)}
              />
            ))}
          </div>
        </section>

        {/* Desserts */}
        <section>
          <SectionHeading>Desserts</SectionHeading>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {menuData.desserts.map(item => (
              <MenuItem
                key={item.id}
                name={item.name}
                image={item.image}
                isSelected={selected[item.id]}
                onClick={() => toggleSelection(item.id)}
              />
            ))}
          </div>
        </section>

        {/* Save Button */}
        <div className="flex justify-center mt-12">
          <button
            onClick={handleSave}
            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Save my selection!
          </button>
        </div>
      </div>
    </div>
  );
}