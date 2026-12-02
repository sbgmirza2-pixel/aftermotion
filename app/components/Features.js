import Link from "next/link";

const featuresList = [
  {
    title: "Keyframe Animation",
    titleHref: "/guides/how-to-use-keyframes-in-after-motion-z",
    description: (
      <>
        Keyframe Animation is used to describe how an element moves. You can
        change its position, size, angle, or other settings at different points.
        This helps in smooth transitions from one scene to the other. It is good
        for{" "}
        <Link
          href="/guides/smooth-zoom-effects-after-motion-z"
          className="text-[#057A55] font-semibold underline underline-offset-4 hover:text-[#042419] transition-colors"
        >
          zoom effects
        </Link>
        , moving text, and creative motion.
      </>
    ),
  },
  {
    title: "Multi Layer Editing",
    description:
      "Multi Layer Editing is used to place multiple items into a single project. You can combine videos, pictures, text, and other elements. Each layer can be moved, trimmed, or adjusted. This gives you more control over the final video. It also helps to make detailed edits.",
  },
  {
    title: "Visual Effects and Filters",
    description:
      "Visual Effects and Filters can change the look of your video clips. You can add effects to give scenes more color. Filters can also change the appearance of your video. Each effect can be adjusted according to the scene. These tools help you create a more advanced result.",
  },
  {
    title: "Audio Editing",
    description:
      "With Audio Editing, you can control the sound in your project. You can trim audio clips and adjust their volume. You can add music and sound effects to the timeline. Fade options help to make changes in sound more naturally.",
  },
  {
    title: "Easy Interface",
    description:
      "The app has a simple interface that is easy to understand. The main tools are arranged. You can find them easily. The timeline gives a clear perspective on your editing work. Simple controls for quick handling of common tasks. This can be very useful for new and regular video editors.",
  },
  {
    title: "High Quality Export",
    titleHref: "/guides/best-export-settings-after-motion-z",
    description:
      "High Quality Export will help you to save your project in a clear format. You can choose settings that suit your final video. The exported file will retain the details of your edited footage. It is helpful when you want to share videos on various platforms.",
  },
  {
    title: "Color Adjustment",
    description:
      "The color adjustment feature can change settings such as brightness and contrast. You can make colors softer, stronger, warmer, or cooler. Use these controls to match the look of different clips. You can edit the footage to fit your chosen style.",
  },
  {
    title: "Video Transition",
    titleHref: "/guides/create-smooth-transitions-after-motion-z",
    description:
      "Video Transition helps to merge two clips in a smooth way. There are different transitions to get from one scene to another and smooth out transitions between clips. Transitions are useful for short videos as well as for longer projects.",
  },
  {
    title: "Speed Control",
    description:
      "Speed Control helps you to adjust the speed of a video. You can slow down a part to highlight an important moment. Some scenes can be more energetic with a faster playback. You can apply different speed settings to different clips when shaping the timing of a video.",
  },
  {
    title: "Making and Blending",
    description:
      "Masking and Blending provide additional techniques for combining visuals. A mask can hide or reveal parts of a layer selectively. Blending is used to combine two layers into one visual effect. These are excellent for creative overlays and layered edits.",
  },
  {
    title: "Text Tools",
    description:
      "Text Tools directly add words and titles to your video. You can change the size, color, position, and style of the text. Text can be placed on videos, images, or other layers. It can also be used for titles, captions, labels, and short messages.",
  },
  {
    title: "Ratio Support",
    description:
      "Ratio Support makes it easy to prepare videos for different screen sizes. The layout can be chosen for different social platforms. Different ratios work for posts, stories, reels, and videos. This places important parts of the footage in the right place.",
  },
  {
    title: "Undo and Redo",
    description:
      "Undo and Redo help you to more easily control changes during editing. You can remove a recent action if it doesn't look right. You also have the redo option if you need to undo that change. With this feature, you can experiment with different editing ideas.",
  },
  {
    title: "Import Media",
    description:
      "Import Media brings your files into an editing project. You can add supported videos and images from your device. Imported files can be placed on the timeline. You can mix different types of media in the same project. This provides the basic material to start your media.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-[#F8FAFC] text-[#111827] py-12 lg:py-16 border-b border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#042419] leading-tight mb-3">
            Features of <span className="text-[#057A55]">After Motion Z</span> App
          </h2>
          <p className="text-[#374151] text-base leading-relaxed mb-2">
            After Motion Z APK has different features for both basic and advanced
            video editing.
          </p>
          <p className="text-[#4B5563] text-base leading-relaxed pl-4 border-l-2 border-[#057A55]">
            Below are some key features you should know:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuresList.map((feature, index) => (
            <article
              key={feature.title}
              className="bg-white border border-gray-200 border-t-2 border-t-[#057A55] rounded-none p-5"
            >
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-xs font-bold text-[#057A55]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-bold text-[#042419]">
                  {feature.titleHref ? (
                    <Link
                      href={feature.titleHref}
                      className="hover:text-[#057A55] underline underline-offset-4 transition-colors"
                    >
                      {feature.title}
                    </Link>
                  ) : (
                    feature.title
                  )}
                </h3>
              </div>
              <p className="text-sm text-[#374151] leading-relaxed">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}