import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectProduct } from '../redux/selectedProducts';

function ListItem() {
  const dispatch = useDispatch();
  const proudcts = useSelector((state) => state.products.product);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4 text-blue-600">Products</h2>
      <ul className="flex flex-col gap-2">
        {proudcts.map((item, index) => (
          <li
            key={index}
            onClick={() => dispatch(selectProduct(item))}
            className="border border-blue-100 bg-blue-50 rounded-lg p-4 cursor-pointer hover:bg-blue-100 transition-colors"
          >
            <p className="font-medium text-gray-700">{item.name}</p>
            <p className="text-sm text-blue-400">${item.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListItem;
