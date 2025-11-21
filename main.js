const contentInput = document.querySelector('input[type="text"]');
const timeInput = document.querySelector('input[type="number"]');

// IDで直接取得する
const contentDisplay = document.getElementById("content");
const timeDisplay = document.getElementById("time");

// 学習内容の入力イベント
contentInput.addEventListener("input", () => {
  contentDisplay.textContent = `入力されている内容 : ${contentInput.value}`;
});

// 学習時間の入力イベント
timeInput.addEventListener("input", () => {
  timeDisplay.textContent = `入力されている時間 : ${timeInput.value}`;
});

// 学習内容でEnterを押したら学習時間にフォーカス（送信はしない）
contentInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault(); // フォーム送信を防ぐ
    timeInput.focus();
  }
});

// 登録ボタンとリストを取得
const form = document.getElementById("study-form");
const list = document.getElementById("list");
const totalDisplay = document.getElementById("total");
let totalTime = 0;

// フォームの送信イベント（登録処理）
form.addEventListener("submit", (event) => {
  event.preventDefault(); // ページリロードを防ぐ

  if (contentInput.value === "" || timeInput.value === "") {
    alert("入力してください");
    return;
  }

  const li = document.createElement("li");
  li.textContent = `${contentInput.value} : ${timeInput.value}時間`;
  list.appendChild(li);

  totalTime += Number(timeInput.value);
  totalDisplay.textContent = `合計時間 : ${totalTime}時間`;

  // 入力欄をクリア（オプションだがフォーム送信後は一般的）
  contentInput.value = "";
  timeInput.value = "";
  contentDisplay.textContent = "入力されている内容 : ";
  timeDisplay.textContent = "入力されている時間 : ";
  contentInput.focus(); // 最初の入力欄に戻る
});
