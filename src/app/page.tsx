import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Users,
  ArrowRight,
  Heart,
  ImageIcon,
  School,
  MapPin,
  Sparkles,
  BookOpen,
  Award,
  Camera,
  Mail,
  CheckCircle2,
} from "lucide-react";
import PhotoGallery from "@/components/PhotoGallery";

export default function HomePage() {
  const activities = [
    {
      icon: Users,
      title: "বন্ধুত্ব ও নেটওয়ার্কিং",
      desc: "সকল সহপাঠীদের সাথে সার্বক্ষণিক যোগাযোগ, পারস্পরিক সহযোগিতা এবং বিপদে-আপদে একে অপরের পাশে থাকা।",
    },
    {
      icon: Calendar,
      title: "বার্ষিক মিলনমেলা ও আড্ডা",
      desc: "ঈদ ও বিশেষ উৎসবগুলোতে সকল বন্ধুদের নিয়ে প্রিয় ক্যাম্পাসে আনন্দঘন পুনর্মিলনী ও আড্ডার আয়োজন।",
    },
    {
      icon: Heart,
      title: "সামাজিক ও মানবিক উদ্যোগ",
      desc: "রক্তদান, শীতার্তদের মাঝে বস্ত্র বিতরণ এবং সমাজের কল্যাণমূলক কাজে প্রগতি ২১-এর সম্মিলিত অংশগ্রহণ।",
    },
    {
      icon: Camera,
      title: "সোনালী স্মৃতি সংরক্ষণ",
      desc: "বিদ্যালয় জীবনের ছবি, গল্প এবং বন্ধুদের সাফল্য ও অর্জনগুলোকে এক প্ল্যাটফর্মে যত্ন করে ধরে রাখা।",
    },
  ];

  const batchFacts = [
    { label: "প্রতিষ্ঠান", value: "শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন" },
    { label: "ব্যাচের নাম", value: "প্রগতি ২১ (Progoti 21)" },
    { label: "এসএসসি ব্যাচ", value: "২০২১" },
    { label: "প্রতিষ্ঠা ও মূলমন্ত্র", value: "একতা • বন্ধুত্ব • প্রগতি" },
  ];

  return (
    <div className="flex flex-col bg-slate-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200 py-12 sm:py-20 px-4 sm:px-6 lg:px-8 text-center transition-colors">
        <div className="max-w-4xl mx-auto">
          {/* Logo & School Badge */}
          <div className="flex flex-col items-center justify-center mb-6">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-slate-200 bg-white p-2 shadow-sm mb-4">
              <Image
                src="/images/logo.jpg"
                alt="প্রগতি ২১ লোগো"
                fill
                className="object-contain p-1"
                priority
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/25">
              <School className="w-3.5 h-3.5 text-amber-600" />
              <span>শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন • এসএসসি ব্যাচ ২০২১</span>
            </div>
          </div>

          <p className="text-slate-500 font-medium text-xs sm:text-sm tracking-widest uppercase mb-2">
            প্রগতি ২১ • অফিসিয়াল ওয়েবসাইট
          </p>

          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
            বন্ধুত্বের অটুট বন্ধন, একসাথে এগিয়ে চলার প্রত্যয়!
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতনের এসএসসি ২০২১ ব্যাচ &lsquo;প্রগতি ২১&rsquo;-এর অফিসিয়াল প্ল্যাটফর্মে স্বাগতম।
            আমাদের সোনালী স্মৃতি, সামাজিক উদ্যোগ এবং বন্ধুদের চিরন্তন মিলনমেলার গল্প এখানেই।
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="#about"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-base bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm transition-colors"
            >
              <span>আমাদের সম্পর্কে জানুন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="#gallery"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-medium text-base text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors"
            >
              <ImageIcon className="w-4 h-4 text-amber-500" />
              <span>স্মৃতি অ্যালবাম দেখুন</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Campus & Institution Showcase */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Wide Campus Image Card */}
          <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[300px] sm:min-h-[380px] shadow-sm group">
            <Image
              src="/images/gallery/campus-wide.jpg"
              alt="শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন সবুজ ক্যাম্পাস"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500 text-slate-950 mb-2">
                <MapPin className="w-3.5 h-3.5" />
                আমাদের প্রাণের বিদ্যাপীঠ
              </span>
              <h2 className="text-xl sm:text-3xl font-bold tracking-tight">
                শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
                যেখানে কেটেছে সোনালী শৈশব ও কৈশোরের বাঁধভাঙা আনন্দের দিনগুলো। এখান থেকেই শুরু হয়েছিল প্রগতি ২১-এর একসাথে পথচলা।
              </p>
            </div>
          </div>

          {/* Side Cards: School Gate & Batch Hangout */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* School Gate Card */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 h-48 sm:h-52 shadow-sm group">
              <Image
                src="/images/gallery/school-gate.jpg"
                alt="শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন প্রবেশদ্বার"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="text-[11px] font-semibold text-amber-400">ঐতিহাসিক প্রবেশদ্বার • স্থাপিত ২০০৫</p>
                <h3 className="text-sm sm:text-base font-bold">শিক্ষাঙ্গনের পরিচিত ফটক</h3>
              </div>
            </div>

            {/* Batch Hangout Card */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 h-48 sm:h-52 shadow-sm group">
              <Image
                src="/images/gallery/batch-group-3.jpg"
                alt="প্রগতি ২১ বন্ধুদের আড্ডা"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="text-[11px] font-semibold text-amber-400">অটুট বন্ধুত্ব • প্রগতি ২১</p>
                <h3 className="text-sm sm:text-base font-bold">ক্যাম্পাস প্রাঙ্গণে বন্ধুদের চিরচেনা উল্লাস</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Progoti 21 Section */}
      <section id="about" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/20">
              <BookOpen className="w-3.5 h-3.5" />
              <span>আমাদের পরিচয়</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              প্রগতি ২১ — একটি পরিবার, একটি অনুভূতি
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন থেকে ২০২১ সালে এসএসসি উত্তীর্ণ সকল সহপাঠীদের সম্মিলিত সংগঠন ও প্রাণের ঠিকানা হলো &lsquo;প্রগতি ২১&rsquo;। বিদ্যালয়ের গণ্ডি পেরিয়ে আমরা আজ বিভিন্ন কলেজ, বিশ্ববিদ্যালয় ও কর্মক্ষেত্রে ছড়িয়ে ছিটিয়ে থাকলেও আমাদের বন্ধুত্বের বন্ধন রয়ে গেছে আগের মতোই অটুট।
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              সময়ের সাথে সাথে আমাদের সম্পর্ককে আরও দৃঢ় করতে, একে অপরের সুখে-দুঃখে পাশে দাঁড়াতে এবং সমাজে ইতিবাচক ভূমিকা রাখতে আমাদের এই ঐক্যবদ্ধ পথচলা।
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "সকল সহপাঠীদের মধ্যে দৃঢ় ভ্রাতৃত্ব ও সৌহার্দ্য",
                "নিয়মিত আড্ডা, মিলনমেলা ও স্মৃতিচারণ",
                "মানবিক ও সামাজিক কল্যাণমূলক কার্যক্রম",
                "একে অপরের শিক্ষা ও ক্যারিয়ারে সহযোগিতা",
              ].map((point) => (
                <div key={point} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">সংক্ষিপ্ত পরিচিতি</h3>
                  <p className="text-xs text-slate-500">অফিসিয়াল ব্যাচ তথ্য</p>
                </div>
              </div>

              <div className="space-y-3">
                {batchFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-2 border-b border-slate-100 last:border-0"
                  >
                    <span className="text-xs text-slate-500 font-medium">{fact.label}</span>
                    <span className="text-sm font-bold text-slate-900">{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activities / Pillars Section */}
      <section id="activities" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-200">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 mb-2 border border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>আমাদের লক্ষ্য ও উদ্যোগ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            প্রগতি ২১-এর মূল কার্যক্রমসমূহ
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            বন্ধুত্বের পাশাপাশি সামাজিক দায়বদ্ধতা ও সম্মিলিত উন্নয়নে আমাদের নিয়মিত আয়োজন
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between shadow-sm hover:border-amber-400 transition-colors"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-700 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section id="gallery" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-slate-200">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-800 mb-2 border border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>স্মৃতির অ্যালবাম</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            প্রগতি ২১ স্মৃতি অ্যালবাম ও ফটো গ্যালারি
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতনের সবুজ চত্বর, প্রিয় সহপাঠীদের হাসি এবং চিরচেনা বন্ধুত্ব
          </p>
        </div>

        {/* Interactive Photo Gallery with Category Filters & Modal Zoom */}
        <PhotoGallery />
      </section>

      {/* Stay Connected / Contact Section */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-center">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 shadow-sm">
          <Heart className="w-10 h-10 text-rose-500 fill-rose-500 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            প্রগতি ২১ পরিবারের সাথে যুক্ত থাকুন
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            ব্যাচের যেকোনো সামাজিক উদ্যোগ, পুনর্মিলনী কিংবা জরুরি তথ্যের জন্য আমাদের অফিসিয়াল ইমেইলে যোগাযোগ করুন অথবা প্রিয় বন্ধুদের সাথে নিয়মিত খোঁজখবর রাখুন।
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="mailto:admin@progoti21.org"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-semibold text-sm sm:text-base text-slate-950 bg-amber-500 hover:bg-amber-600 transition-colors shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>admin@progoti21.org</span>
            </a>

            <Link
              href="#gallery"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-medium text-sm sm:text-base text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors"
            >
              <MapPin className="w-4 h-4 text-amber-600" />
              <span>আমাদের প্রিয় ক্যাম্পাস</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
