import { Star } from "lucide-react";

const comments = [
  {
    name: "Ahmed Ali",
    rating: 5,
    time: "2 days ago",
    text: "Great quality! The material feels premium and fits perfectly. Definitely recommended. Good overall, but I expected the fabric to be thicker.Good overall, but I expected the fabric to be thicker.Good overall, but I expected the fabric to be thicker.Good overall, but I expected the fabric to be thicker.",
  },
  {
    name: "Sara Mohamed",
    rating: 4,
    time: "5 days ago",
    text: "Nice design and comfortable, but delivery was a bit slow. Good overall, but I expected the fabric to be thicker.Good overall, but I expected the fabric to be thicker.Good overall, but I expected the fabric to be thicker.Good overall, but I expected the fabric to be thicker.",
  },
  {
    name: "Omar Hassan",
    rating: 5,
    time: "1 week ago",
    text: "Amazing product! Same as the pictures and very good stitching.  Good overall, but I expected the fabric to be thicker.Good overall, but I expected the fabric to be thicker.Good overall, but I expected the fabric to be thicker.Good overall, but I expected the fabric to be thicker.",
  },
  {
    name: "Mona Adel",
    rating: 3,
    time: "2 weeks ago",
    text: "Good overall, but I expected the fabric to be thicker. Good overall, but I expected the fabric to be thicker. Good overall, but I expected the fabric to be thicker. Good overall, but I expected the fabric to be thicker. Good overall, but I expected the fabric to be thicker.",
  },
];

const Comments = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>

      <div className="space-y-6">
        {comments.map((comment, index) => (
          <div
            key={index}
            className="border-b border-gray-200 rounded-lg p-5"
          >
            {/* Top Row */}
            <div className="flex justify-between items-center mb-2">

              {/* Name + Rating */}
              <div className="flex justify-between items-center gap-6">
                <p className="font-semibold">{comment.name}</p>
                <div className="flex gap-1 mt-1">
                  {[...Array(comment.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-[#BE968E] text-[#BE968E]"
                    />
                  ))}
                </div>
              </div>

              {/* Time */}
              <span className="text-sm text-gray-500">
                {comment.time}
              </span>
            </div>

            {/* Comment Text */}
            <p className="text-gray-700 leading-relaxed">
              {comment.text}
            </p>
          </div>
        ))}
      </div>

      {/* View All */}
      <div className="text-center mt-8">
        <button className="border border-[#BE968E] text-[#BE968E] px-6 py-3 rounded-md hover:bg-[#BE968E] hover:text-white transition">
          View All Comments
        </button>
      </div>
    </section>
  );
};

export default Comments;
