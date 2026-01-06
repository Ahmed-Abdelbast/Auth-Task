import { Star } from "lucide-react";

const ratingData = [
  { stars: 5, percent: 70 },
  { stars: 4, percent: 20 },
  { stars: 3, percent: 5 },
  { stars: 2, percent: 3 },
  { stars: 1, percent: 2 },
];

const Progress = () => {
  return (
    <section className="max-w-7xl mx-auto px-4  py-10">
        <h2 className="text-2xl font-bold my-4">
            Raiting & Reviews
        </h2>
      <div className="grid md:grid-cols-3 gap-8 items-center">

        {/* Left - Average Rating */}
        <div className="text-center flex justify-center items-center">
          <h2 className="text-8xl font-bold">4.5</h2>
     
        </div>

        {/* Middle - Progress Bars */}
        <div className="space-y-3">
          {ratingData.map((item) => (
            <div key={item.stars} className="flex items-center gap-3">
              
              {/* Star Number */}
              <div className="flex items-center gap-1 w-12">
                <Star size={16} className="fill-[#BE968E] text-[#BE968E]" />
                <span className="text-sm font-medium">{item.stars}</span>
              </div>

              {/* Progress Bar */}
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#BE968E]"
                  style={{ width: `${item.percent}%` }}
                />
              </div>

              {/* Percentage */}
              <span className="text-sm text-gray-500 w-10">
                {item.percent}%
              </span>
            </div>
          ))}
        </div>

        {/* Right - Total Reviews & Add Comment */}
        <div className="text-center ">
            <p className="text-gray-500 mb-4">Total Reviews</p>
          <h3 className="text-5xl font-bold mb-4">3.0K</h3>
          

          <button className="bg-[#BE968E] text-white px-6 py-3 rounded-md hover:bg-gray-800 transition">
            Add Comment
          </button>
        </div>

      </div>
    </section>
  );
};

export default Progress;
