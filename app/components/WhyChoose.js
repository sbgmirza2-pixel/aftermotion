const reasonsList = [
  {
    title: "Keyframe Animation",
    description:
      "You can create smooth and professional animations. It's like making your own cartoon!",
  },
  {
    title: "Multi-layer Editing",
    description:
      "Easily add effects and edit in separate parts of your video.",
  },
  {
    title: "Pro Effects",
    description:
      "Choose various effects to make your videos look like they are shot by a professional videographer.",
  },
  {
    title: "User-Friendly Interface",
    description:
      "The app has a user -friendly interface, which is easy to use even if you have never edited a video before.",
  },
];

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="bg-white text-[#111827] py-12 lg:py-16 border-b border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#042419] leading-tight mb-3">
            Why Choose <span className="text-[#057A55]">After Motion Z</span>{" "}
            Editing App?
          </h2>
          <p className="text-[#374151] text-base leading-relaxed mb-2">
            There are a lot of video editing apps available, but the After Motion
            Z APK is different from other editing apps.
          </p>
          <p className="text-[#4B5563] text-base leading-relaxed pl-4 border-l-2 border-[#057A55]">
            Here are reasons you should consider this app:
          </p>
        </div>

        <div className="max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-6">
          {reasonsList.map((reason, index) => (
            <div
              key={reason.title}
              className="bg-[#F8FAFC] border border-gray-200 border-t-2 border-t-[#057A55] rounded-none p-5"
            >
              <span className="inline-block text-xs font-extrabold text-[#057A55] mb-1.5">
                0{index + 1}
              </span>
              <h3 className="text-base font-bold text-[#042419] mb-1.5">
                {reason.title}
              </h3>
              <p className="text-sm text-[#374151] leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}