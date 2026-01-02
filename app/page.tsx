import Link from "next/link";
import Image from "next/image";

function Logo() {
  return (
    <div className="flex items-center gap-2 font-semibold text-xl">
      <Image
        src="/logo-black.svg"
        alt="Logo"
        width={114}
        height={114}
        className="object-contain" // Adjusted for potential non-square logos, though size-8 enforces 2rem
      />
    </div>
  );
}


function GithubIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8 1C4.133 1 1 4.126 1 7.985a6.98 6.98 0 0 0 4.787 6.628c.35.06.48-.149.48-.332 0-.166-.009-.716-.009-1.3-1.758.321-2.213-.43-2.353-.822-.08-.201-.42-.822-.717-.987-.246-.131-.596-.455-.01-.463.552-.009.945.506 1.077.716.63 1.056 1.637.76 2.038.576.062-.454.245-.76.447-.934-1.558-.175-3.185-.777-3.185-3.449 0-.76.27-1.389.717-1.878-.07-.174-.315-.89.07-1.85 0 0 .586-.184 1.926.715a6.508 6.508 0 0 1 1.75-.235c.595 0 1.19.079 1.75.235 1.338-.908 1.925-.715 1.925-.715.385.96.14 1.676.07 1.85.445.49.717 1.11.717 1.878 0 2.68-1.636 3.274-3.193 3.449.253.218.472.638.472 1.292 0 .935-.009 1.686-.009 1.921 0 .184.132.402.482.332A6.996 6.996 0 0 0 15 7.985C15 4.126 11.867 1 8 1Z"
        fill="currentColor"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-black dark:bg-black dark:text-white font-sans">
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-black/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-5xl">
          <Link href="/">
            <Logo />
          </Link>
          <a
            href="https://next.open-store.io/app/parallax.pollux/"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
          >
            <span>Download</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 py-16 md:py-24 max-w-5xl">
          <div className="flex flex-col items-center text-center space-y-6 max-w-2xl mx-auto">
            <Image
              src="/logo.svg"
              alt="Parallax Logo"
              width={100}
              height={100}
              priority
            />
            <div className="text-sm font-semibold tracking-wider text-gray-500 uppercase">
              By Pollux Studio
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              App Trust & Transparency for Ubuntu Touch
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Parallax helps users understand the trustworthiness of apps on their device — calmly, transparently, and locally.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 items-center">
              <a
                href="https://next.open-store.io/app/parallax.pollux/"
                target="_blank"
                className="hover:opacity-90 transition-opacity"
              >
                <Image
                  src="https://next.open-store.io/badges/en_US.png"
                  alt="OpenStore"
                  width={150}
                  height={50}
                  className="h-11 w-auto rounded-lg" // Match height (44px) of py-3 text-sm button, add rounded corners
                />
              </a>
              <a
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100 rounded-lg font-medium text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                target="_blank"
                href="https://github.com/Pollux-Studio/parallax"
              >
                <GithubIcon />
                <span>Join as a contributor</span>
              </a>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 max-w-5xl border-t border-gray-100 dark:border-gray-800">
          <h2 className="text-2xl font-bold mb-8">Feature Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h4 className="text-lg font-semibold">System Trust Overview</h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                A single screen answering “How healthy is my app ecosystem?”. Shows total installed apps and risk levels (low, medium, high). No panic. Just clarity.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-lg font-semibold">App Trust Score</h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Each installed app receives a Trust Score (0–100) calculated locally using declared permissions, network access, update freshness, and confinement level.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-lg font-semibold">Human-Readable Explanations</h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Instead of logs or jargon, Parallax explains risky behavior clearly. Example: “This app accesses the network frequently and hasn’t been updated in 14 months.”
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-lg font-semibold">App-Level Detail View</h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                See detailed insights for each app: Trust score, Permission summary, Update history, and Risk explanation. No blocking. No judgement. Just insight.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-lg font-semibold">Privacy-First by Design</h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                100% on-device analysis. No internet access, no tracking, no analytics, and no background monitoring. Essential for community trust.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800 py-8 bg-gray-50 dark:bg-black/50">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-5xl">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            © 2026 Parallax — A Pollux Studio Open Source Project <br />
            Built for trust, transparency, and secure software ecosystems.
          </span>
          <a
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 dark:bg-black dark:border-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
            target="_blank"
            href="https://github.com/Pollux-Studio/parallax"
          >
            <span className="shrink-0">
              <GithubIcon />
            </span>
            <span>View on GitHub</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
