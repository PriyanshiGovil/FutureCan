import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import TipCard from '../components/TipCard';
// import { href } from 'react-router-dom';

// Static data for tips. This can be moved to Firestore later.
const tipsData = [
  {
    id: 1,
    type: 'video',
    title: 'A Guide to Recycling',
    description: 'Learn the basics of what can and cannot be recycled in this quick and informative video.',
    videoId: 'cNPEH0GOhRw?si=NnOSCLlnaNpf6Cik', 
  },
  {
    id: 2,
    type: 'video',
    title: 'How to Reduce Kitchen Waste',
    description: 'Discover simple yet effective strategies to minimize food and packaging waste in your kitchen.',
    videoId: 'WThVN1Ir4o0?si=fL4Po1S5g3elelTR',
  },
  {
    id: 3,
    type: 'video',
    title: 'Understanding Hazardous Waste',
    description: 'Properly disposing of items like batteries and electronics is crucial. Learn how to do it safely.',
    videoId: 'gcLlV79Vs14?si=BxRX8ktcHigYqL6D',
  },{
    id: 4,
    type: 'article',
    title: 'Waste Management Practices',
    description: 'An in-depth article on modern waste management practices and their environmental impact.',
    href:"https://www.google.com/aclk?sa=L&ai=DChsSEwjEzoTO68iPAxWXjbkFHReVLQcYACICCAEQABoCdG0&co=1&ase=2&gclid=CjwKCAjw_fnFBhB0EiwAH_MfZhryO0_fldyU_9xG9jDRy1PyRXDqwM9GdyonrrL5pXqR4poWE6bZvBoCjC8QAvD_BwE&cce=2&category=acrcp_v1_32&sig=AOD64_0l9DFPtZerX5KymX55uO5yk0ShYQ&q&nis=4&adurl&ved=2ahUKEwiZqPzN68iPAxW3j68BHVF9F6IQ0Qx6BAgWEAE",
    image: "https://solarimpulse.com/files/topics/definition_image/2024-09-18-160810/definition_image.jpg"
  },
  {
    id: 5,
    type: 'article',
    title: 'Composting at Home',
    description: 'A step-by-step guide to starting your own compost bin and reducing organic waste.',
    href: "https://www.epa.gov/recycle/composting-home",
    image: "https://www.epa.gov/system/files/styles/large/private/images/2023-11/gettyimages-1286154207.jpg?itok=KkmmGDos"
  },
  {
    id: 6,
    type: 'article',
    title: 'Plastic Bags: Problem to Solution',
    description: 'Explore the environmental impact of plastic bags and discover sustainable alternatives.',
    href: "https://www.plasticcollective.co/the-plastic-waste-problem-and-its-solutions/",
    image: "https://www.plasticcollective.co/wp-content/uploads/2023/03/trash-bag-850874_1280-1.jpg"
  }
  
];

const TipsPage = () => {
  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto">
        <Navbar />
        <main className="px-4 sm:px-6 lg:px-8 pb-24">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Tips & Guides</h2>
          <p className="text-gray-600 mb-8">Learn how to make a bigger impact with these helpful resources.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tipsData.map(tip => <TipCard key={tip.id} tip={tip} />)}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default TipsPage;