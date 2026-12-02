import Link from "next/link";

const problems = [
  {
    issue: "App Crashes or Freezes",
    issueHref: "/guides/fix-lagging-issues-after-motion-z",
    solution:
      "App crashes or freezes can be caused due to low RAM, limited storage, or many apps running in the background. Close unnecessary apps and restart the phone.",
  },
  {
    issue: "Video Export is Stuck",
    issueHref: "/guides/fix-export-failed-error-after-motion-z",
    solution: (
      <>
        Video export may be stuck because of low phone storage. Reduce the
        video resolution. Remove heavy effects and try a shorter section first.
      </>
    ),
  },
  {
    issue: "Low Video Quality",
    solution: (
      <>
        Use high-quality and original video. Export the video at the resolution
        required for the project. Avoid excessive{" "}
        <Link
          href="/guides/smooth-zoom-effects-after-motion-z"
          className="text-[#057A55] font-semibold underline underline-offset-4 hover:text-[#042419] transition-colors"
        >
          zooming
        </Link>{" "}
        and use a suitable bitrate.
      </>
    ),
  },
  {
    issue: "Effects are not working",
    solution:
      "Check that the effect is applied to the correct layer. The layer is not locked or hidden. Remove or reapply the effect. Heavy effects need more device resources.",
  },
  {
    issue: "Black screen or Visual Screen",
    solution:
      "Restart the app or device. Reduce preview quality. Re-import the affected media. Check that the original video plays correctly.",
  },
  {
    issue: "Keyframe Movement Problem",
    issueHref: "/guides/use-graph-editor-after-motion-z",
    solution: (
      <>
        This can happen when{" "}
        <Link
          href="/guides/how-to-use-keyframes-in-after-motion-z"
          className="text-[#057A55] font-semibold underline underline-offset-4 hover:text-[#042419] transition-colors"
        >
          keyframes
        </Link>{" "}
        are placed too close together, or the movement is not properly adjusted.
        Use fewer keyframes to increase the distance between them.
      </>
    ),
  },
  {
    issue: "Project Loss or Corruption",
    solution:
      "Users should save their projects and take a backup of important files. It is also better to avoid deleting application data before backing up.",
  },
];

export default function Troubleshooting() {
  return (
    <section
      id="troubleshooting"
      className="bg-white text-[#111827] py-12 lg:py-16 border-b border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#042419] leading-tight mb-3">
            Common Problems and{" "}
            <span className="text-[#057A55]">Their Solutions</span>
          </h2>
          <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
            Sometimes you face these problems when you are using the After Motion
            Z app. Here are their solutions:
          </p>
        </div>

        <div className="max-w-4xl border-t border-gray-200 divide-y divide-gray-200">
          {problems.map((item, index) => (
            <div
              key={item.issue}
              className="py-6 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8"
            >
              <div className="sm:w-64 shrink-0 flex items-baseline gap-2.5">
                <span className="text-xs font-bold text-[#057A55]">
                  0{index + 1}
                </span>
                <h3 className="text-base font-bold text-[#042419]">
                  {item.issueHref ? (
                    <Link
                      href={item.issueHref}
                      className="hover:text-[#057A55] underline underline-offset-4 transition-colors"
                    >
                      {item.issue}
                    </Link>
                  ) : (
                    item.issue
                  )}
                </h3>
              </div>
              <p className="text-sm text-[#374151] leading-relaxed flex-1">
                {item.solution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}