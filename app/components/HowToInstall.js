const installSteps = [
  "Click the download button on this page.",
  "Wait for the downloader page to show the special button. Press the button.",
  "From the Security settings tab in the Settings app on your Android mobile phone or tablet, allow unknown sources.",
  "Open File Manager now and find the After Motion Z APK file.",
  "Tap the file and allow.",
  "Click on the ‘Next’ button. Wait for the installation to finish.",
];

export default function HowToInstall() {
  return (
    <section
      id="install"
      className="bg-white text-[#111827] py-12 lg:py-16 border-b border-gray-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#042419] leading-tight">
            How to Download and Install{" "}
            <span className="text-[#057A55]">After Motion Z</span>?
          </h2>
        </div>

        <ol className="max-w-3xl divide-y divide-gray-200 border border-gray-200 border-t-4 border-t-[#057A55] bg-[#F8FAFC] rounded-none">
          {installSteps.map((step, index) => (
            <li
              key={index}
              className="flex items-start gap-4 p-4 sm:p-5 bg-white"
            >
              <span className="w-7 h-7 shrink-0 inline-flex items-center justify-center bg-[#042419] text-[#00F090] text-xs font-extrabold rounded-none">
                {index + 1}
              </span>
              <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}