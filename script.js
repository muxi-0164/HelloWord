// 語言資料庫：包含不同時段的問候與副標題
const i18n = {
    'zh-TW': {
        morning: "早安，世界",
        afternoon: "午安，世界",
        evening: "晚安，世界",
        sub: "願平靜與你同在",
        btn: "聆聽"
    },
    'en-US': {
        morning: "Good Morning, World",
        afternoon: "Good Afternoon, World",
        evening: "Good Evening, World",
        sub: "May peace be with you",
        btn: "Listen"
    },
    'ja-JP': {
        morning: "おはよう、世界",
        afternoon: "こんにちは、世界",
        evening: "こんばんは、世界",
        sub: "穏やかな一日を",
        btn: "聞く"
    },
    'fr-FR': {
        morning: "Bonjour le monde",
        afternoon: "Bon après-midi le monde",
        evening: "Bonsoir le monde",
        sub: "Que la paix soit avec vous",
        btn: "Écouter"
    },
    'es-ES': {
        morning: "Buenos días, Mundo",
        afternoon: "Buenas tardes, Mundo",
        evening: "Buenas noches, Mundo",
        sub: "Que la paz esté contigo",
        btn: "Escuchar"
    }
};

// DOM 元素
const langSelector = document.getElementById('lang-selector');
const greetingText = document.getElementById('greeting-text');
const subText = document.getElementById('sub-text');
const speakBtn = document.getElementById('speak-btn');
const btnLabel = speakBtn.querySelector('span');

// 狀態變數
let currentLang = 'zh-TW';

// 判斷時間段 (早、午、晚)
function getTimePeriod() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 18) return 'afternoon';
    return 'evening';
}

// 更新畫面文字
function updateUI() {
    const period = getTimePeriod();
    const content = i18n[currentLang];
    
    // 更新文字內容
    greetingText.textContent = content[period];
    subText.textContent = content.sub;
    btnLabel.textContent = content.btn;
    
    // 重置並觸發淡入動畫
    greetingText.classList.remove('fade-in');
    void greetingText.offsetWidth; // 觸發重繪 (Reflow)
    greetingText.classList.add('fade-in');
}

// 文字轉語音 (Text-to-Speech)
function speak() {
    // 檢查瀏覽器支援
    if (!('speechSynthesis' in window)) {
        alert("您的瀏覽器不支援語音功能");
        return;
    }

    const period = getTimePeriod();
    const textToSpeak = i18n[currentLang][period];
    
    // 取消當前正在播放的語音
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = currentLang;
    utterance.rate = 0.8; // 語速稍微放慢，聽起來更從容平和
    utterance.pitch = 1;
    
    window.speechSynthesis.speak(utterance);
}

// 事件監聽
langSelector.addEventListener('change', (e) => {
    currentLang = e.target.value;
    updateUI();
});

speakBtn.addEventListener('click', speak);

// 初始化
document.addEventListener('DOMContentLoaded', updateUI);