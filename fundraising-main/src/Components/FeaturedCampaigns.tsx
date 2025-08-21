import React, { useEffect, useState } from "react";
import Campaigncard from "./Campaigncard";

const FeaturedCampaigns = () => {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/fundraisers")
      .then((res) => res.json())
      .then((data) => {
        const campaigns = Array.isArray(data)
          ? data.map((item) => ({
              _id: item._id,
              title: item.title,
              goal: Number(item.goal || 0),
              amountRaised: Number(item.raised || 0),
              image: item.image,
            }))
          : [];
        setCampaigns(campaigns);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch campaigns:", err);
        setCampaigns([]);
        setLoading(false);
      });
  }, []);

  return (
    <section className="pt-20 pb-30 px-30 bg-white">
      <h2 className="text-2xl font-bold text-blue-900 mb-8 px-20">
        Featured Campaigns
      </h2>
      <div className="pl-6">
        <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
          {loading ? (
            <div className="col-span-4 text-center text-gray-500">Loading...</div>
          ) : campaigns.length === 0 ? (
            <div className="col-span-4 text-center text-gray-500">
              No featured campaigns found.
            </div>
          ) : (
            campaigns.map((campaign, index) => (
              <Campaigncard key={campaign._id || index} {...campaign} />
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCampaigns;
