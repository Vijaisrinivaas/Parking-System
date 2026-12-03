import React from 'react';
import { Link } from 'react-router-dom';

interface QuickActionCardProps {
  to: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const QuickActionCard: React.FC<QuickActionCardProps> = ({ to, icon, title, description }) => {
  return (
    <Link
      to={to}
      className="group bg-white rounded-2xl border border-gray-100 p-5 hover:border-blue-200 hover:shadow-md transition-all"
    >
      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="mt-3 font-semibold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-500 mt-0.5">{description}</p>
    </Link>
  );
};

export default QuickActionCard;