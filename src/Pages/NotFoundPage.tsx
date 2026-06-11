
import React from "react";
import { useNavigate } from "react-router-dom";

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-6xl font-bold mb-4 text-teal-900">404</h1>
      <p className="text-xl mb-6 text-orange-500">Oops! Page not found.</p>
      <button
        className="px-6 py-2 border  border-teal-900 text-teal-900   hover:text-white hover:bg-teal-900 hover:scale-110 rounded hover:bg-blue-600"
        onClick={() => navigate("/")}
      >
        Go Home
      </button>
    </div>
  );
};

export default NotFoundPage;
