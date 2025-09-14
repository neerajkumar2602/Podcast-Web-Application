import React from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';
import PodcastCard from '../components/PodcastCard/PodcastCard';

// const CategoriesPage = () => {
//     const { cat } = useParams();
//     const [Podcasts, setPodcasts] = useState([]);
//         useEffect(() => {
//           const fetch = async () =>{
//             const res = await axios.get(
//                 `http://localhost:1000/api/v1/category/${cat}`,
//                 {withCredentials: true}
//             );
//             setPodcasts(res.data.data || []);
//           };
//           fetch();
//         }, []);
    
//   return (
//     <div className='px-4 py-4 lg:px-12'>
//         <h1 className='text-xl font-semibold capitalize'>{cat}</h1>
//         <div className='w-full px-4 lg:px-12 py-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8'>
//             {Podcasts && 
//             Podcasts.map((items) => (
           
//                 <PodcastCard key={items._id} items={items}/>
//         ))}
//         </div>
//     </div>
//   )
// };

// export default CategoriesPage;

const CategoriesPage = () => {
  const { cat } = useParams();
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:1000/api/v1/category/${cat}`,
          { withCredentials: true }
        );
        setPodcasts(res.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load podcasts");
      } finally {
        setLoading(false);
      }
    };

    fetchPodcasts();
  }, [cat]);

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;
  // if (!podcasts.length) return <div className="p-4">No podcasts in {cat}</div>;

  return (
    // <div className="px-4 py-4 lg:px-12">
    //   <h1 className="text-xl font-semibold capitalize">{cat}</h1>
    //   <div className="w-full px-4 lg:px-12 py-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
    //     {podcasts && 
    //     podcasts.length >=0 &&
    //     podcasts.map((items, i) => (
    //       <div key={i}>
    //       <PodcastCard items={items} />{" "}
    //       </div>
    //     ))}
    //     {podcasts && podcasts.length===0 && 
    //     <div className='text-3xl font-bold h-screen text-zinc-700 flex items-center justify-center'>
    //       {" "}
    //       No Podcasts Right Now{" "}
    //     </div>}
    //   </div>
    // </div>

    <div className="px-4 py-4 lg:px-12">
  <h1 className="text-xl font-semibold capitalize">{cat}</h1>

  {podcasts && podcasts.length === 0 ? (
    <div className="w-full h-[70vh] flex items-center justify-center">
      <p className="text-3xl font-bold text-zinc-700">
        No Podcasts Right Now
      </p>
    </div>
  ) : (
    <div className="w-full px-4 lg:px-12 py-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {podcasts &&
        podcasts.map((items, i) => (
          <div key={i}>
            <PodcastCard items={items} />
          </div>
        ))}
    </div>
  )}
</div>

  );
};

export default CategoriesPage;