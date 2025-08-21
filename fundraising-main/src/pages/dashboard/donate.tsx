import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const DonatePage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [fundraiser, setFundraiser] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [commentInput, setCommentInput] = useState("");
  const [commentName, setCommentName] = useState("");
  const [loadingComments, setLoadingComments] = useState(true);
  const [currency, setCurrency] = useState("INR"); // Add this state at the top

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/fundraisers/${id}`)
        .then(res => res.json())
        .then(data => setFundraiser(data));
      // Fetch comments for this fundraiser
      fetch(`http://localhost:5000/api/fundraisers/${id}/comments`)
        .then(res => res.json())
        .then(data => {
          // Ensure comments is always an array
          setComments(Array.isArray(data) ? data : []);
          setLoadingComments(false);
        });
    }
  }, [id]);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (commentInput.trim() === "" || commentName.trim() === "") return;
    const newComment = { name: commentName, comment: commentInput };
    // POST the new comment
    const res = await fetch(`http://localhost:5000/api/fundraisers/${id}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newComment),
    });
    if (res.ok) {
      const savedComment = await res.json();
      setComments([savedComment, ...comments]);
      setCommentInput("");
      setCommentName("");
    }
  };

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you can collect form data if needed
    // For example, you can redirect to a payment gateway URL:
    window.open("https://your-payment-gateway-url.com", "_blank");
    // Or, if you want to integrate with Razorpay, Stripe, etc., you can trigger their SDK here
  };

  if (!fundraiser)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-200 to-white">
        <div className="text-xl font-semibold text-gray-700 animate-pulse">Loading fundraiser...</div>
      </div>
    );

  const percentageRaised = Math.min((Number(fundraiser.raised || 0) / Number(fundraiser.goal || 1)) * 100, 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-white flex flex-col items-center justify-center py-10">
      {/* Main Card */}
      <div className="w-full md:w-4/5 max-w-6xl min-h-[850px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row justify-center">
        {/* Fundraiser Details - Orange Side */}
        <div className="md:w-2/3 pt-20 pr-20 pb-20 pl-20 flex flex-col justify-center bg-gradient-to-br from-orange-300 to-orange-100">
          <img
            src={fundraiser.imageUrl ? `http://localhost:5000${fundraiser.imageUrl}` : "/images/default.jpg"}
            alt={fundraiser.title}
            className="w-full h-150 object-cover rounded-xl shadow-lg mb-6"
          />
          <h2 className="text-2xl font-bold text-orange-900 mb-2">{fundraiser.title}</h2>
          <span className="inline-block bg-orange-500 text-white text-xs px-3 py-1 rounded-full mb-2">{fundraiser.category}</span>
          <p className="text-gray-700 mb-4">{fundraiser.description}</p>
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Rs {Number(fundraiser.raised || 0).toLocaleString()} raised</span>
              <span>Rs {Number(fundraiser.goal || 0).toLocaleString()} goal</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-orange-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${percentageRaised}%` }}
              />
            </div>
            <span className="text-xs text-gray-500 mt-1 block">{percentageRaised.toFixed(1)}% funded</span>
          </div>
        </div>
        {/* Donation Form - White Side */}
        <div className="md:w-1/3 p-5 flex flex-col justify-start bg-white mt-8">
          <h3 className="text-xl font-semibold text-orange-700 mb-4">Make a Donation</h3>
          <form className="space-y-5" onSubmit={handleDonationSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                placeholder="Name"
                className="w-full border border-orange-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 text-black"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Email</label>
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-orange-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 text-black"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Donation Amount</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder={`Amount (${currency})`}
                  className="w-full border border-orange-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 text-black"
                  required
                  min="1"
                />
                <select
                  value={currency}
                  onChange={e => setCurrency(e.target.value)}
                  className="border border-orange-300 rounded-lg px-2 py-2 text-black focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  {/* Add more currencies as needed */}
                </select>
              </div>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-orange-500 to-orange-400 text-white py-2 rounded-lg font-bold shadow hover:scale-105 transition-transform">
              Donate Now
            </button>
          </form>
          <div className="mt-6 text-xs text-gray-500 text-center">
            100% of your donation goes directly to this cause.
          </div>
        </div>
      </div>
      {/* Comments Section BELOW main card */}
      <div className="mx-auto w-full md:w-4/5 max-w-6xl bg-white rounded-b-2xl shadow-2xl mt-6 border-t border-gray-200">
        <div className="p-8 md:p-10">
          <h3 className="text-2xl font-bold text-orange-900 mb-6 flex items-center gap-2">
            <span className="material-icons text-orange-500">Comments</span>
            Section
          </h3>
          <form onSubmit={handleCommentSubmit} className="flex flex-col md:flex-row items-start md:items-end gap-4 mb-8">
            {/* <input
              type="text"
              placeholder="Your Name"
              className="border border-orange-300 rounded-lg px-4 py-2 w-full md:w-48 focus:outline-none focus:ring-2 focus:ring-orange-200"
              value={commentName}
              onChange={e => setCommentName(e.target.value)}
              required
            /> */}
            <textarea
              placeholder="Write a thoughtful comment..."
              className="border border-gray-300 rounded-lg px-4 py-2 w-full resize-none focus:outline-none focus:ring-2 focus:ring-orange-200 text-black"
              rows={2}
              value={commentInput}
              onChange={e => setCommentInput(e.target.value)}
              required
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-orange-500 to-orange-400 text-white font-bold py-2 px-5 rounded-lg shadow hover:scale-105 transition-transform"
            >
              Post
            </button>
          </form>
          {loadingComments ? (
            <div className="flex items-center gap-3 text-gray-500">
              <span className="animate-spin material-icons">refresh</span> Loading comments...
            </div>
          ) : Array.isArray(comments) && comments.length === 0 ? (
            <div className="text-gray-500 text-sm">No comments yet. Be the first to share your thoughts!</div>
          ) : (
            <div className="flex flex-col gap-5">
              {Array.isArray(comments) &&
                comments.map((c, idx) => (
                  <div
                    key={idx}
                    className="bg-orange-50 rounded-lg p-4 shadow-sm flex items-start gap-4 border border-orange-100"
                  >
                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-orange-400 text-white font-bold text-lg shadow inner-shadow">
                      {c.name?.charAt(0).toUpperCase() || "?"}
                    </div>
                    <div>
                      <div className="font-semibold text-orange-800">{c.name}</div>
                      <div className="text-gray-700">{c.comment}</div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DonatePage;
