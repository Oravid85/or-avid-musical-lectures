// ייבוא התמונות מתיקיית ה-assets
import or01 from "./assets/lecturesPictures/or_01.jpg";
import or02 from "./assets/lecturesPictures/or_02.jpg";
import or03 from "./assets/lecturesPictures/or_03.jpg";
import or04 from "./assets/lecturesPictures/or_04.jpg";
import or05 from "./assets/lecturesPictures/or_05.jpg";
import or06 from "./assets/lecturesPictures/or_06.jpg";
import or07 from "./assets/lecturesPictures/or_07.jpg";
import or08 from "./assets/lecturesPictures/or_08.png";
import or09 from "./assets/lecturesPictures/or_09.jpeg";
import or10 from "./assets/lecturesPictures/or_10.png";

export const musicalLecturesInfoData = {
  header: "מה זה בעצם הרצאות מוזיקליות?",

  paragraphs: [
    "הרצאות מוזיקליות הן למעשה סיפורים על אומנים ישראליים שמשמעותיים מאוד בעיניי ושאני חושב שהם משמעותיים מאוד בעיני רבים בישראל, או שצריכים להיות.",
    "האומנים שאני מרצה עליהם מגוונים ביותר: מחיים נחמן ביאליק, דרך האבות המייסדים של התרבות הפופולרית במוזיקה הישראלית, מז'אנרים שונים.",
    "ההרצאות מבוססות סביב סיפור מרכזי שקושר בין היבטים לאומיים או חברתיים גדולים לבין הביוגרפיה של הדמויות עליהן אני מרצה ושירים שונים שלהם. למשל:",
    "הרצאה על אריס סאן נוגעת בסוגיות של זהות יהודית-ישראלית ותמונות מחיי מדינת ישראל בשנות ה-1960.",
    "הרצאה על היריבות בין צלילי הכרם וצלילי העוד נוגעת במעבר ממוזיקה עממית למוזיקה מקצועית ובמהפכה התרבותית שהתחוללה בישראל בין שנות ה-1970 עד ימינו.",
    "הרצאה על יהודה פוליקר עוסקת בשאלות הזהות של יהדות סלוניקי וקורות הקהילה היהודית בעיר, חיים בצל השואה, זכרון והנצחה.",
    "ההרצאות שלי משלבות מצגת תמונות, קטעי מוזיקה, ונגינה חיה שלי על כלים שונים, בהתאם לנושא ההרצאה. לרוב על בוזוקי או גיטרה, או שניהם.",
    "אורך הרצאה שלי הוא בין 45 דקות לשעה וחצי – תלוי בהרצאה ובקבוצה.",
  ],

  // מערך התמונות שיוצג בקרוסלה ("איך נראית הרצאה")
  photos: [
    { src: or01, alt: "נגינה מקרוב על בוזוקי" },
    { src: or06, alt: "אור מרצה מול אולם מלא" },
    { src: or10, alt: "אור מרצה על במה גדולה" },

    { src: or02, alt: "אור עם הקהל בהרצאה" },
    { src: or03, alt: "מפגש הרצאה באולם" },
    { src: or05, alt: "אור עם הגיטרה והמצגת" },

    { src: or07, alt: "הסבר והדגמה מול הקהל" },
    { src: or04, alt: "אור מנגן בגיטרה בהרצאה" },
    { src: or08, alt: "אור מרצה על במה גדולה" },
    { src: or09, alt: "אור מנגן על הבוזוקי בהרצאה" },
  ],

  // מערך הסרטונים (נשמור את זה מוכן לשלב שבו תרצה להכניס את הקישורים)
  videosSectionHeader: "איך נשמעת הרצאה",
  videos: [
    { id: "9WPFqRA0JWw", title: "אור בהרצאה 01" },
    { id: "xY2L1JP-lfg", title: "אור בהרצאה 02" },
    { id: "c1bI2aEPiSg", title: "אור בהרצאה 03" },
    { id: "mP9TKCJP0lk", title: "אור בהרצאה 04" },
    { id: "etZDAT7hifQ", title: "אור בהרצאה 05" },
    { id: "XE5V2HeF8FY", title: "אור בהרצאה 06" },
    { id: "4T3DQbREGzE", title: "אור בהרצאה 07" },
    { id: "pRDItz75keY", title: "אור בהרצאה 08" },
    { id: "-IYSOX183Gc", title: "אור בהרצאה 09" },
    { id: "zXmh-FzA6fg", title: "אור בהרצאה 10" },
    { id: "7vJYgCQTjzs", title: "אור בהרצאה 11" },
    { id: "U-AbUG958dM", title: "אור בהרצאה 12" },
  ],
};
