import React, { useState, useEffect, useMemo } from "react";
import { collection, onSnapshot, query } from "firebase/firestore";
import { useAuthState } from 'react-firebase-hooks/auth'; // We'll need this for user state
import { auth, db } from "../firebase/config"; // Import from config
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Navbar from "../components/common/Navbar";
import { HandCoinsIcon, History, Home, Lightbulb, Settings, LogOut } from "lucide-react";
// import { signOut } from "firebase/auth";
// import { useNavigate } from "react-router-dom";
import { Biohazard, Leaf, Recycle } from "lucide-react"; // Add these imports at the top
import EnvironmentalImpact from "../components/EnvironmentalImpact"; // Import new component
import WasteStatistics from "../components/WasteStatistics"; // Import new component
import Footer from "../components/common/Footer";


// NOTE: You might need to move these helper components to their own files
// in the components/ folder for better organization
const Spinner = () => (
 <div className="flex justify-center items-center p-10">
  <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-green-500"></div>
 </div>
);

const WasteItem = ({ item }) => {
 const { primary_category, item_name, timestamp } = item;
 const categoryColor =
  {
   Organic: "bg-green-100 text-green-800",
   Recyclable: "bg-blue-100 text-blue-800",
   Hazardous: "bg-red-100 text-red-800",
  }[primary_category] || "bg-gray-100 text-gray-800";

 return (
  <li className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
   <div>
    <p className="font-bold text-gray-800">{item_name}</p>
    <p className="text-sm text-gray-500">
     {new Date(timestamp?.toDate()).toLocaleString()}
    </p>
   </div>
   <span
    className={`px-3 py-1 text-sm font-semibold rounded-full ${categoryColor}`}
   >
    {primary_category}
   </span>
  </li>
 );
};

const WasteOverviewChart = ({ data }) => {
  const COLORS = {
    Organic: "#10B981",
    Recyclable: "#3B82F6",
    Hazardous: "#F59E0B", // Changed to yellow/orange for better visibility
  };

  const ICONS = {
    Organic: <Leaf size={16} />,
    Recyclable: <Recycle size={16} />,
    Hazardous: <Biohazard size={16} />,
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center flex items-center justify-center h-full p-10 text-gray-500 bg-gray-50 rounded-2xl">
        Log some waste to see the chart.
      </div>
    );
  }

  const totalValue = data.reduce((sum, entry) => sum + entry.value, 0);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg lg:h-[24rem] h-fit w-full flex flex-col md:flex-row items-center">
      
      <div className="w-full md:w-1/2 h-52">
        <h3 className="text-lg font-semibold text-gray-700 text-center mb-2">Waste Overview</h3>

        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              innerRadius={60} // This creates the donut hole
              outerRadius={90}
              paddingAngle={1}
              dataKey="value"
              nameKey="name"
              cornerRadius={5}
            >
              {data.map((entry) => (
                <Cell key={`cell-${entry.name}`} fill={COLORS[entry.name]} className="focus:outline-none" />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="w-full md:w-1/2 mt-4 md:mt-0 md:pl-6 flex flex-col justify-center space-y-3">
        {data.map(entry => {
          const percentage = totalValue > 0 ? ((entry.value / totalValue) * 100).toFixed(0) : 0;
          return (
             <div key={entry.name} className="flex items-center">
                <div className="w-8 h-8 flex items-center justify-center rounded-full" style={{ backgroundColor: `${COLORS[entry.name]}20`, color: COLORS[entry.name] }}>
                  {ICONS[entry.name]}
                </div>
                <div className="ml-3">
                  <span className="font-semibold text-gray-700">{entry.name}</span>
                  <span className="text-sm text-gray-500 ml-2">{percentage}%</span>
                </div>
             </div>
          );
        })}
      </div>
    </div>
  );
};

const WasteHistory = ({ wasteHistory, isLoading }) => {
 if (isLoading) return <Spinner />;
 if (wasteHistory.length === 0) {
  return (
   <div className="text-center p-10 bg-gray-50 rounded-lg mt-6">
    <p className="text-gray-500">No waste has been logged yet.</p>
   </div>
  );
 }
 return (
  <div className="bg-white p-6 rounded-xl shadow-lg mt-6">
   <h3 className="text-lg font-semibold text-gray-700 mb-4">
    Recent Disposal
   </h3>
   <ul className="space-y-3 max-h-96 overflow-y-auto">
    {wasteHistory.map((item) => (
     <WasteItem key={item.id} item={item} />
    ))}
   </ul>
  </div>
 );
};


// To easily sign out, let's add this to the Navbar or a settings menu later.
// For now, we can add a temporary button on the homepage.

export default function HomePage() {
  const [wasteHistory, setWasteHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, loadingAuth] = useAuthState(auth);

 useEffect(() => {
    if (!user) return;
    
    // THIS IS THE IMPORTANT CHANGE
    const wasteLogsCollectionRef = collection(db, 'users', user.uid, 'waste_logs');

    const q = query(wasteLogsCollectionRef);
    const unsubscribe = onSnapshot(q, (snapshot) => {
        const history = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        history.sort((a, b) => b.timestamp?.toDate() - a.timestamp?.toDate());
        setWasteHistory(history);
        setIsLoading(false);
    }, (err) => {
        console.error("Firestore error:", err);
        setError("Failed to fetch waste history.");
        setIsLoading(false);
    });
    return () => unsubscribe();
  }, [user]);


  const { chartData, totalItems } = useMemo(() => {
    const counts = wasteHistory.reduce((acc, item) => {
      acc[item.primary_category] = (acc[item.primary_category] || 0) + 1;
      return acc;
    }, {});
    const data = Object.keys(counts).map((name) => ({
      name,
      value: counts[name],
    }));
    return { chartData: data, totalItems: wasteHistory.length };
  }, [wasteHistory]);

  if (loadingAuth) {
    return <Spinner />;
  }

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto"> {/* Increased max-width for a wider layout */}
        <Navbar />

        <main className="px-4 sm:px-6 lg:px-8 pb-24">
          {error && (
            <p className="text-red-500 bg-red-100 p-4 rounded-lg mb-4">{error}</p>
          )}

          {/* New Dashboard Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <WasteOverviewChart data={chartData} />
            </div>
            <div className="space-y-6">
               <WasteStatistics chartData={chartData} />
            </div>
          </div>

          <div className="mb-6">
            <EnvironmentalImpact totalItems={totalItems} />
          </div>

          

          <WasteHistory wasteHistory={wasteHistory} isLoading={isLoading} />
        </main>
    
        <Footer />

   </div>
  </div>
 );
}