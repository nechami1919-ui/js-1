// ג
let playAgain = true;

while (playAgain) {
  const secret = Math.floor(Math.random() * 20) + 1;
  let count = 0;

  while (true) {
    const input = prompt("נחשי מספר בין 1 ל-20");
    if (input === null) {
      break; // לחצו ביטול
    }
    const guess = Number(input);
    count++;
    if (guess === secret) {
      let text;
      if (count <= 3) {
        text = "מדהים!";
      } else if (count <= 6) {
        text = "יפה מאוד";
      } else {
        text = "אפשר לשפר";
      }
      const message = `${text} ניחשת אחרי ${count} ניסיונות`;
      alert(message);
      console.log(message);
      break;
    } else if (guess > secret) {
      alert("גבוה מדי");
    } else {
      alert("נמוך מדי");
    }
  }

  playAgain = confirm("לשחק שוב?");
}
