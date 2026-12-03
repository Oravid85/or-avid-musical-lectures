import { Link, useLocation } from "react-router-dom";
import { artistsData } from "../artistdata";
import lecturePhoto from "../assets/lecturesPictures/or_09.jpeg.jpeg";

import ContactForm from "./form.jsx";

export function BuisnessSection({ aboutMe }) {
  const location = useLocation();
  const pathname = location.pathname;

  const isLecturePage = pathname.startsWith("/lectures/");
  const slug = isLecturePage ? pathname.replace("/lectures/", "") : null;
  const currentLecture = slug ? artistsData.find((i) => i.slug === slug) : null;

  const bgcolor = currentLecture?.bgColor || aboutMe?.bgColor || "bg-white";

  return (
    <div
      className={`${bgcolor} w-full flex flex-col items-center transition-colors duration-300`}
    >
      {/* במובייל: px-2 בלבד למקסימום רוחב | במסכי מחשב (md): חוזר ל-px-12 המקורי */}
      <div className="w-full py-8 md:py-12 px-2 sm:px-6 md:px-12">
        {/* במובייל: gap-5 ליצירת מרווח עדין ונקי | במסכי מחשב: gap-8 המקורי */}
        <div className="flex flex-col lg:flex-row items-stretch gap-5 lg:gap-8 w-full max-w-6xl mx-auto">
          {/* תמונה וכיתוב במובייל ובדסקטופ */}
          <div className="w-full lg:w-2/3 flex flex-col justify-between bg-white/80 border-2 border-amber-200 rounded-3xl p-4 sm:p-6 shadow-sm">
            <div className="w-full flex items-center justify-center overflow-hidden rounded-2xl">
              <img
                src={lecturePhoto}
                alt="אור מנגן בבוזוקי במהלך הרצאה"
                className="w-full h-auto max-h-[300px] sm:max-h-[380px] lg:max-w-none lg:max-h-[420px] object-cover rounded-2xl"
              />
            </div>

            <p className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-amber-200/70 text-right font-noto font-semibold text-lg sm:text-xl text-amber-900">
              נשמע מעניין? אשמח שנדבר
            </p>
          </div>

          {/* טופס יצירת קשר */}
          <div className="w-full lg:w-1/3 flex flex-col">
            <ContactForm lectureData={currentLecture} aboutMe={aboutMe} />
          </div>
        </div>
      </div>

      {/* כפתור חזרה להרצאות נוספות */}
      <div className="w-full max-w-6xl px-3 sm:px-6 md:px-12 py-6 flex justify-start">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center justify-center px-6 py-3 border-2 border-amber-600 bg-amber-50 hover:bg-amber-100 text-amber-900 font-semibold rounded-2xl shadow-sm transition-all duration-300"
        >
          הרצאות נוספות
        </Link>
      </div>
    </div>
  );
}
