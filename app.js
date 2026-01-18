const weatherKeywords = [
    "晴れ",
    "くもり",
    "曇り",
    "雨",
    "雪",
    "雷",
];

function extractWeather(text) {
    return weatherKeywords
        .map(word => ({
            word,
            index: text.indexOf(word)
        }))
        .filter(item => item.index !== -1)
        .sort((a, b) => a.index - b.index)
        .map(item => item.word)
        .join("/");
}

const hokkaidouArea = [
    { name: "宗谷地方", value: "011000" },
    { name: "上川・留萌地方", value: "012000" },
    { name: "石狩・空知・後志地方", value: "016000" },
    { name: "網走・北見・紋別地方", value: "013000" },
    { name: "釧路・根室地方", value: "014100" },
    { name: "胆振・日高地方", value: "015000" },
    { name: "渡島・檜山地方", value: "017000" },
];

const touhokuPrefecture = [
    { name: "青森県", value: "020000" },
    { name: "秋田県", value: "050000" },
    { name: "岩手県", value: "030000" },
    { name: "宮城県", value: "040000" },
    { name: "山形県", value: "060000" },
    { name: "福島県", value: "070000" },
];

const kanntoukousinnPrefecture = [
    { name: "茨城県", value: "080000" },
    { name: "栃木県", value: "090000" },
    { name: "群馬県", value: "100000" },
    { name: "埼玉県", value: "110000" },
    { name: "東京都", value: "130000" },
    { name: "千葉県", value: "120000" },
    { name: "神奈川県", value: "140000" },
    { name: "長野県", value: "200000" },
    { name: "山梨県", value: "190000" },
];

const toukaiPrefecture = [
    { name: "静岡県", value: "220000" },
    { name: "愛知県", value: "230000" },
    { name: "岐阜県", value: "210000" },
    { name: "三重県", value: "240000" },
];

const hokurikuPrefecture = [
    { name: "新潟県", value: "150000" },
    { name: "富山県", value: "160000" },
    { name: "石川県", value: "170000" },
    { name: "福井県", value: "180000" },
];

const kinnkiPrefecture = [
    { name: "滋賀県", value: "250000" },
    { name: "京都府", value: "260000" },
    { name: "大阪府", value: "270000" },
    { name: "兵庫県", value: "280000" },
    { name: "奈良県", value: "290000" },
    { name: "和歌山県", value: "300000" },
];

const tyuugokuPrefecture = [
    { name: "岡山県", value: "330000" },
    { name: "広島県", value: "340000" },
    { name: "島根県", value: "320000" },
    { name: "鳥取県", value: "310000" },
];

const sikokuPrefecture = [
    { name: "徳島県", value: "360000" },
    { name: "香川県", value: "370000" },
    { name: "愛媛県", value: "380000" },
    { name: "高知県", value: "390000" },
];

const kyuusyuuPrefecture = [
    { name: "山口県", value: "350000" },
    { name: "福岡県", value: "400000" },
    { name: "大分県", value: "440000" },
    { name: "長崎県", value: "420000" },
    { name: "佐賀県", value: "410000" },
    { name: "熊本県", value: "430000" },
    { name: "宮崎県", value: "450000" },
    { name: "鹿児島県", value: "460100" },
];

const okinawaArea = [
    { name: "沖縄本島", value: "471000" },
    { name: "大東島地方", value: "472000" },
    { name: "宮古島地方", value: "473000" },
    { name: "八重山地方", value: "474000" },
];

const areas = [
    { name: "北海道", value: hokkaidouArea },
    { name: "東北", value: touhokuPrefecture },
    { name: "関東甲信", value: kanntoukousinnPrefecture },
    { name: "東海", value: toukaiPrefecture },
    { name: "北陸", value: hokurikuPrefecture },
    { name: "近畿", value: kinnkiPrefecture },
    { name: "中国", value: tyuugokuPrefecture },
    { name: "四国", value: sikokuPrefecture },
    { name: "九州", value: kyuusyuuPrefecture },
    { name: "沖縄", value: okinawaArea },
];

const areaSelectGroup = document.getElementById("areaSelectGroup");

const areaSelect = document.getElementById("areaSelect");

areaSelect.innerHTML = '<option value="">地方を選択してください</option>';

areas.forEach((area, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = area.name;
    areaSelect.appendChild(option);
});

const areaButton = document.getElementById("areaSelectButton");
const errorDiv = document.getElementById("error");

const prefectureSelectGroup = document.getElementById("prefectureSelectGroup");

const prefectureSelect = document.getElementById("prefectureSelect");

const returnButton = document.getElementById("returnButton");

areaButton.addEventListener("click", () => {
    const selectedIndex = areaSelect.value;

    if (!selectedIndex) {
    errorDiv.textContent = "地方を選択してください";

    return;
    }

    const prefectures = areas[selectedIndex].value;

    errorDiv.textContent = "";

    areaSelectGroup.classList.add("hide");
    prefectureSelectGroup.classList.remove("hide");
    returnButton.classList.remove("hide");

    prefectureSelect.innerHTML = '<option value="">地方または都道府県を選択してください</option>';

    prefectures.forEach((prefecture) => {
        const option = document.createElement("option");
        option.value = prefecture.value;
        option.textContent = prefecture.name;
        prefectureSelect.appendChild(option);
    });
});

const prefectureSelectButton = document.getElementById("prefectureSelectButton");

const weatherResult = document.getElementById("weatherResult");

const weatherResultTitle = document.getElementById("weatherResultTitle");

const weatherText = document.getElementById("weatherText");

async function weatherFetch(prefecture) {
  const response = await fetch(
    `https://www.jma.go.jp/bosai/forecast/data/forecast/${prefecture}.json`
  );

  return await response.json();
}

const state = {
    prefecture: null,
    prefectureName: null,
    data: null
};

prefectureSelectButton.addEventListener("click", async () => {
    state.prefecture = prefectureSelect.value;
    state.prefectureName = prefectureSelect.options[prefectureSelect.selectedIndex].text;

    if (!state.prefecture) {
        errorDiv.textContent = "地方または都道府県を選択してください"

        return
    }

    state.data = await weatherFetch(state.prefecture);

    console.log(state.data);

    const todayWeather = state.data[0].timeSeries[0].areas[0].weathers[0];

    const summary = extractWeather(todayWeather);

    weatherResult.classList.remove("hide");
    prefectureSelectGroup.classList.add("hide");
    
    weatherResultTitle.textContent = `${state.prefectureName}の今日の天気`;

    weatherText.textContent = summary || todayWeather;
});

const tomorrowContent = document.getElementById("tomorrowContent");

const tomorrowButton = document.getElementById("tomorrowButton");

const tomorrowText = document.getElementById("tomorrowText");

const dayAfterTomorrowButton = document.getElementById("dayAfterTomorrowButton");

tomorrowButton.addEventListener("click", () => {
    if (!state.data) {
        errorDiv.textContent = "データがありません"

        return
    }

    const tomorrowWeather = state.data[0].timeSeries[0].areas[0].weathers[1];

    if (!tomorrowWeather) {
        weatherText.textContent = "データがありません"

        return
    }

    const summary = extractWeather(tomorrowWeather);

    console.log(tomorrowWeather);

    tomorrowText.textContent = "明後日の天気";

    tomorrowButton.classList.add("hide");
    dayAfterTomorrowButton.classList.remove("hide");

    weatherResultTitle.textContent = `${state.prefectureName}の明日の天気`;

    weatherText.textContent = summary || tomorrowWeather;
})

dayAfterTomorrowButton.addEventListener("click", () => {
    if (!state.data) {
        errorDiv, textContent = "データがありません"

        return
    }

    const dayAfterTomorrowWeather = state.data[0].timeSeries[0].areas[0].weathers[2];

    if (!dayAfterTomorrowWeather) {
        weatherText.textContent = "明後日の天気データがありません"

        weatherResultTitle.textContent = `${state.prefectureName}の明後日の天気`;

        tomorrowContent.classList.add("hide")

        return
    }

    console.log(dayAfterTomorrowWeather);

    const summary = extractWeather(dayAfterTomorrowWeather);

    tomorrowContent.classList.add("hide");

    weatherResultTitle.textContent = `${state.prefectureName}の明後日の天気`;

    weatherText.textContent = summary || dayAfterTomorrowWeather;

})

returnButton.addEventListener("click", () => {
    location.reload();
});