import React from 'react';
import { useSelector } from 'react-redux';

function Details() {
  const proudct = useSelector((state) => state.selectedProdcut.product);
  if (!proudct) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-semibold mb-4 text-blue-600">Selected Product</h2>
        <p className="text-gray-400">Click a product to see its details</p>
      </div>
    );
  }
  console.log(proudct);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4 text-blue-600">Selected Product</h2>
      <div className="border border-green-100 bg-green-50 rounded-lg p-4">
        <p className="font-medium text-lg text-gray-700">{proudct.name}</p>
        <p className="text-green-500 mt-1">${proudct.price}</p>
      </div>
    </div>
  );
}

export default Details;
