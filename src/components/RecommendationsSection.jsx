import { useLocation } from "react-router-dom";
import { artistsData } from "../artistdata";
import { aboutMe } from "../oravid.js";
import { recommendations } from "../recommendations";

function formatMeta(item) {
  const nameAndCity = [item.author, item.city].filter(Boolean).join(", ");
  if (nameAndCity && item.group) {
    return `${nameAndCity} · ${item.group}`;
  }
  return nameAndCity || item.group || "";
}

export function RecommendationsSection() {
  const { pathname } = useLocation();
  const isLecturePage = pathname.startsWith("/lectures/");
  const slug = isLecturePage ? pathname.replace("/lectures/", "") : null;
  const currentLecture = slug
    ? artistsData.find((lecture) => lecture.slug === slug)
    : null;

  const sectionBgColor =
    currentLecture?.bgColor || aboutMe?.bgColor || "bg-amber-50/50";

  if (!recommendations?.length) return null;

  return (
    <section
      className={`w-full ${sectionBgColor} py-20 md:py-28 px-4 sm:px-8 md:px-16 transition-colors duration-300`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-right mb-12 md:mb-16">
          <h2 className="font-bold text-2xl md:text-4xl font-noto text-amber-900">
            איך היה? משתתפים מספרים
          </h2>
          <p className="font-alef text-lg md:text-xl text-gray-700 mt-3.5 leading-relaxed">
            הייתם בהרצאה שלי?{" "}
            <a
              href="https://oravid.co.il/review"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-700 hover:text-amber-900 underline font-semibold transition-colors"
            >
              אשמח לשמוע איך היה
            </a>
          </p>
        </div>

        <div className="bg-white border-2 border-amber-200 rounded-2xl shadow-sm divide-y divide-amber-200/70 px-6 sm:px-9 md:px-12">
          {recommendations.map((item) => {
            const meta = formatMeta(item);

            return (
              <article key={item.id} className="py-10 md:py-12 text-right">
                <div className="flex items-center gap-4 mb-5">
                  <span className="w-10 h-10 rounded-full bg-amber-100 border border-amber-200 text-amber-800 flex items-center justify-center text-base font-bold shrink-0">
                    {item.author ? item.author.trim()[0] : "•"}
                  </span>
                  {meta && (
                    <span className="font-noto font-semibold text-base md:text-lg text-amber-900">
                      {meta}
                    </span>
                  )}
                </div>

                <p className="font-alef text-lg md:text-xl text-gray-800 leading-[1.9] whitespace-pre-line">
                  {item.text}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
