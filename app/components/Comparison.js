const comparisons = [
  {
    app: "Capcut",
    description:
      "CapCut is a popular editing app. It has a clean interface. It offers ready-made templates, transitions, filters, text styles, and effects. After Motion Z app takes a different approach. It focuses more on motion effects, animation, and creative video editing instead of focusing on quick edits and pre-made templates.",
  },
  {
    app: "Alight Motion",
    description:
      "Alight Motion is known for its animation and motion graphics features for mobile editors. It offers users more control on layers, effects, keyframes, and animations. Motion Z is also for those who like editing with motion, but it is not the same. Its interface, tools, and editing workflow are different.",
  },
  {
    app: "VN Video Editor",
    description:
      "VN Video Editor is a good choice for simple and organized editing. It provides the basic tools you need to cut clips, add music, text, transitions, filters, and other effects. VN is great for basic video editing, but After Motion Z is a better option if you want your videos to be more dynamic and animated.",
  },
  {
    app: "Inshot",
    description:
      "InShot is a popular editing app that is used for social media edits. It has a simple layout, which is easy to trim videos, add music, text, stickers, filters, and transitions. But After Motion Z takes creative editing to the next level. It is a more interesting option for creators who want to add a more dynamic look to their videos.",
  },
  {
    app: "KineMaster",
    description:
      "KineMaster is a popular mobile video editing app for simple editing and advanced tools. You can cut and join clips, add music and voice, use layers, add transitions, and apply different visual effects. KineMaster is more for basic and general video editing, while After Motion Z is a good choice for those who want more creative motion-based edits.",
  },
];

export default function Comparison() {
  return (
    <section
      id="comparison"
      className="bg-[#F8FAFC] text-[#111827] py-12 lg:py-16 border-b border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#042419] leading-tight mb-10">
          <span className="text-[#057A55]">After Motion Z</span> vs. Other
          Editing Apps
        </h2>

        <div className="max-w-4xl space-y-8">
          {comparisons.map((item) => (
            <div
              key={item.app}
              className="pl-5 border-l-2 border-[#057A55]"
            >
              <h3 className="text-lg font-bold text-[#042419] mb-2">
                {item.app}
              </h3>
              <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}