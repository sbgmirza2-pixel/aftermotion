import Link from "next/link";

const tipsList = [
  <span key="0">
    Play with{" "}
    <Link
      href="/guides/how-to-use-keyframes-in-after-motion-z"
      className="text-[#057A55] font-semibold underline underline-offset-4 hover:text-[#042419] transition-colors"
    >
      keyframes
    </Link>{" "}
    because keyframes are the magic points in your video that tell it when to
    change. Use them to make cool animations and{" "}
    <Link
      href="/guides/create-smooth-transitions-after-motion-z"
      className="text-[#057A55] font-semibold underline underline-offset-4 hover:text-[#042419] transition-colors"
    >
      transitions
    </Link>
    .
  </span>,
  "Use Layers Smartly. Layers are a method for working on different parts of your video. Use them to add effects, text, and music without ruining your main video.",
  "Test Other Effects. Don’t be afraid to experiment with different effects and filters. You may find your lovely new style.",
  "Save Your Work. You won’t lose any of your favourite creations.",
];

export default function Tips() {
  return (
    <section
      id="tips"
      className="bg-[#F8FAFC] text-[#111827] py-12 lg:py-16 border-b border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#042419] leading-tight">
            Tips for Using <span className="text-[#057A55]">After Motion Z</span>
          </h2>
        </div>

        <div className="max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-6">
          {tipsList.map((tip, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 border-t-2 border-t-[#057A55] rounded-none p-5"
            >
              <span className="inline-block text-xs font-extrabold text-[#057A55] mb-2">
                0{index + 1}
              </span>
              <p className="text-sm text-[#374151] leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}