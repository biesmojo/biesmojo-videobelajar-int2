import React from "react";
import { Link } from "react-router-dom";
import CourseImage from "../../assets/images/card.png";
import Avatar from "../../assets/images/avatar1.png";

export default function Card({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden h-full">
      <Link to="#">
        <img
          src={CourseImage}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
          <p className="text-gray-600 text-sm mb-4">
            Mulai transformasi dengan instruktur profesional, harga yang
            terjangkau, dan...
          </p>
          <div className="flex items-center mb-4">
            <img src={Avatar} alt="Instructor" className="w-10 h-10 mr-4" />
            <div>
              <p className="text-gray-900 font-medium">Jenna Ortega</p>
              <p className="text-gray-600 text-sm">
                Senior Accountant di Gojek
              </p>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div className="text-yellow-500">
              <span className="text-xl">★★★☆☆</span>
              <span className="text-gray-600">(86)</span>
            </div>
            <div className="text-green-500 font-bold">
              Rp {new Intl.NumberFormat("id-ID").format(product.price)}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
