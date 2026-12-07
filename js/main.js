console.log("main.js を読み込みました");

// あいさつ機能
function greet() {
    const name = document.getElementById("guest-name").value;

    document.getElementById("greet-reply").textContent =
        name + "さんこんにちは！クオリティは低いですが、気軽に見ていってください。";
}

// 質問の言い方をまとめた配列
const hobbyWords = ["趣味", "好きなこと", "はまっている"];
const gameWords = ["ゲーム"];
const animalWords = ["猫", "動物"];
const sportsWords = ["野球", "スポーツ"];
const holidayWords = ["休日", "休みの日", "休み"];
const scheduleWords = ["予定", "スケジュール"];
const singerWords = ["歌手", "アーティスト"];
const snackWords = ["きのこの山", "たけのこの里", "どっち派"];

// 配列の言葉が質問に含まれているか調べる
function hasWord(question, words) {
    for (const word of words) {
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}

// 質問に答える機能
function answer() {
    const question = document.getElementById("question").value;
    const replyBox = document.getElementById("reply");

    replyBox.classList.remove("unknown");

    let message = "";

    if (hasWord(question, hobbyWords)) {
        message = "ゲームと猫が好きです。";

    } else if (hasWord(question, gameWords)) {
        message = "Switchで遊べるような、気軽に楽しめるゲームが好きです。スマブラやスプラトゥーン、フォートナイトなどを遊びます。";

    } else if (hasWord(question, animalWords)) {
        message = "猫が好きです。";

    } else if (hasWord(question, sportsWords)) {
        message = "野球が好きです。";

    } else if (hasWord(question, holidayWords)) {
        message = "昼前まで寝たり、遊んだり、バイトや課題に取り組んだりします。";

    } else if (hasWord(question, scheduleWords)) {
        message = "月曜日は大学、金曜日はアルバイト、土曜日は遊ぶ予定です。";

    } else if (hasWord(question, singerWords)) {
        message = "ブルーノ・マーズとKing Gnuが好きです。";

    } else if (hasWord(question, snackWords)) {
        message = "たけのこの里派です！";

    } else {
        message = "その質問には、まだ答えられません。";
        replyBox.classList.add("unknown");
    }

    replyBox.textContent = message;
}

// HTMLから呼び出せるようにする
window.greet = greet;
window.answer = answer;


// ===================================
// おすすめ一覧のデータ（10-A課題）
// ===================================

// おすすめの名前と紹介文を用意する
const favorites = [
    {
        name: "🐱 猫",
        comment: "InstagramやTikTokで毎日のように猫の動画を見ています。"
    },
    {
        name: "🎮 ゲーム",
        comment: "スマブラやスプラトゥーン、フォートナイトなど、Switchで気軽に遊べるゲームが好きです。"
    },
    {
        name: "⚾ 野球",
        comment: "父親が野球選手だったことがきっかけで憧れ、小学生から高校生まで野球を続けていました。"
    }
];


// おすすめ一覧を入れる箱を取得する
const recommend = document.getElementById("recommend");

// おすすめのデータを1つずつ取り出す
for (const favorite of favorites) {

    // カードを作る
    const card = document.createElement("div");
    card.className = "card";

    // 名前を作る
    const title = document.createElement("h3");
    title.textContent = favorite.name;

    // 紹介文を作る
    const comment = document.createElement("p");
    comment.textContent = favorite.comment;

    // カードの中に名前と紹介文を追加する
    card.appendChild(title);
    card.appendChild(comment);

    // 完成したカードを一覧の箱に追加する
    recommend.appendChild(card);
}