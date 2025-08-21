import React from "react";
import { useRouter } from "next/router";

type CampaignCardProps = {
  title: string;
  amountRaised: number;
  image: string;
  goal: number;
  id: string; // <-- Add id prop
};

const CampaignCard: React.FC<CampaignCardProps> = ({
  title,
  amountRaised,
  image,
  goal,
  id, // <-- Add id prop
}) => {
  const router = useRouter();
  const percentageRaised = Math.min((amountRaised / goal) * 100, 100);

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <img
        src={
          image
            ? image.startsWith("http")
              ? image
              : `http://localhost:5000${image}`
            : "/images/default.jpg"
        }
        alt={title}
        className="w-full h-40 object-cover rounded-md mb-4"
      />
      <h3 className="text-xl font-extrabold mb-2 text-black">{title}</h3>
      <p className="text-sm text-gray-600 mb-2">
        Raised: Rs {amountRaised.toLocaleString()} / Goal: Rs {goal.toLocaleString()}
      </p>

      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
        <div
          className="bg-blue-900 h-2.5 rounded-full"
          style={{ width: `${percentageRaised}%` }}
        />
      </div>

      <button
        className="w-full bg-orange-500 text-white py-2 rounded-md font-medium"
        onClick={() => router.push(`/dashboard/donate?id=${id}`)}
      >
        Donate
      </button>
    </div>
  );
};

export default CampaignCard;
