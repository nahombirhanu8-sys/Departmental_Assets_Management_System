import React from "react";
import styles from "./faculty.module.css";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";

const RequestNewAsset = () => {
  return (
    <div className={styles.container}>
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center max-w-2xl mx-auto mt-10">
        <div className="bg-primary-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="text-primary-600" size={32} />
        </div>

        <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Process Updated</h3>
        <p className="text-slate-600 mb-6">
          To ensure availability, please browse the Store Inventory to find the item you need.
          You can request items directly from there.
        </p>

        <Link
          to="/student/assets"
          className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
        >
          Go to Store Inventory
          <ArrowRight className="ml-2" size={20} />
        </Link>
      </div>
    </div>
  );
};

export default RequestNewAsset;
