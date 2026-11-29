// ב
// שגיאה 1: userName הוגדר עם const ולכן אי אפשר לשנות אותו. תיקון: let
let userName = "רחל";
userName = "שרה";
let score = 10;
// שגיאה 2: חיבור מספר עם מחרוזת נותן "105". תיקון: המרה עם Number
score = score + Number("5");
console.log("הציון הוא: " + score);
// שגיאה 3: = מציב ערך ולא משווה. תיקון: ===
if (score === 100) {
  console.log("מושלם!");
}
// שגיאה 4 (תחביר): חסר סוגר בסוף שורת ה-for
for (let i = 0; i < 3; i++) {
  console.log(i);
}
// שגיאה 5: שם משתנה שגוי (usrName). תיקון: userName
console.log(userName);
