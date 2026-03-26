/**
 * 占卜結果資料（統一放置於此，方便日後修改成其他主題）
 * 每種結果包含：類型名稱(type)、工作(work)、學業(study)、愛情(love)、金錢(money) 以及 結語(closing)
 */
const fortunes = [
    {
        type: "🌟 大吉 (Great Blessing)",
        work: "事業運爆棚！今天的點子都能獲得主管與同事肯定，有升職加薪或接下重要任務的機會。",
        study: "思緒超級清晰，過目不忘！考試或報告都能輕鬆拿下高分，學習效率極佳。",
        love: "魅力四射！單身者有極佳的浪漫邂逅機會，有伴侶者感情升溫，甜蜜無比。",
        money: "財神爺眷顧！投資理財眼光精準，可能會有一筆預期外的意外之財入帳。",
        closing: "今天是你的絕對幸運日，請放手大膽去做你想做的事吧！ ✨"
    },
    {
        type: "✨ 中吉 (Middle Blessing)",
        work: "工作穩步前進，雖然會遇到一些小挑戰，但憑藉你的能力都能順利迎刃而解。",
        study: "學習狀況良好，只要按部就班地複習，就能看到明顯且穩定的進步。",
        love: "感情平穩甜蜜，很適合在今天規劃並安排一場簡單溫馨的晚餐約會。",
        money: "正財運佳，努力工作與付出會有相對應的回報，目前不宜進行高風險投機。",
        closing: "保持平常心，穩扎穩打就能迎來美好的成果與回饋！ 🍀"
    },
    {
        type: "⭐ 小吉 (Small Blessing)",
        work: "例行公事都能順利完成，可以趁機整理一下辦公桌或是接下來的工作待辦事項。",
        study: "今天是吸收新知的好時機，多閱讀一些課外讀物或是看篇實用的文章會有意想不到的收穫。",
        love: "與在意的人有愉快的交流，不妨試著主動開啟話題，會有不錯的互動。",
        money: "有日常的小確幸發生，可能會收到小禮物、順手拿到優惠券或發現口袋裡忘記的零錢。",
        closing: "微小的幸運正在你的身邊發生，記得用心感受生活中的每一刻美好。 🌸"
    },
    {
        type: "😊 吉 (Blessing)",
        work: "與同事合作無間，團隊氣氛非常融洽，工作效率也因此大幅提升。",
        study: "遇到不懂的地方請勇敢多發問，今天會有熱心的貴人幫你解答疑惑。",
        love: "自然展現最真實的自己，就能吸引到懂得欣賞你、與你頻率相合的人。",
        money: "收支平衡，狀況穩定，可以適度拿點零錢犒賞自己一下，吃頓好吃的點心。",
        closing: "帶著微笑迎接今天，好運氣自然而然就會被你吸引過來！ 😊"
    },
    {
        type: "🍵 平 (Neutral)",
        work: "一切如常，沒有大風大浪，非常適合沉澱心情、默默耕耘自己負責的項目。",
        study: "進度不快但不退步，這是一個累積期，需要更多的耐心與毅力堅持下去。",
        love: "雙方需要更多的溝通與包容，單身者今天享受專屬自己的獨處時光也是一件美事。",
        money: "財務狀況平平，近期不宜有大筆花費或衝動購物，建議多存點錢以備不時之需。",
        closing: "平凡也是一種簡單的幸福，好好享受這份寧靜與安穩的生活步調吧！ 🌿"
    },
    {
        type: "⛅ 小凶 (Small Curse)",
        work: "可能會遇到一些小失誤或與同事溝通不良的情況，送出文件前記得多確認幾次細節。",
        study: "今天精神較容易分心，建議找個乾淨安靜的環境，遠離手機干擾再來讀書。",
        love: "與另一半可能會有小口角，多站在對方的立場想一想，退一步海闊天空。",
        money: "容易有受到行銷誘惑而衝動購物的念頭，花錢結帳前請先冷靜思考是否真的需要。",
        closing: "遇到小挫折別氣餒，當作是學習的機會，很快就會雨過天晴！ 🌈"
    },
    {
        type: "🌧️ 凶 (Curse)",
        work: "突發狀況較多，相當考驗你的臨場應變能力，無論如何請保持冷靜處理，不要慌張。",
        study: "遇到瓶頸，硬生生的死讀效果不佳，不如先休息一下，或是換個科目轉換心情。",
        love: "容易因為小事產生誤會，有話請直說，不要讓猜忌破壞了彼此好不容易建立的關係。",
        money: "最近可能會有預期外不得不支出的開銷，請留意錢包與帳戶餘額，守住財富為主。",
        closing: "低潮只是暫時的，給自己一點喘息的空間與時間，明天一定會更好！ 💪"
    },
    {
        type: "⚡ 大凶 (Great Curse)",
        work: "壓力山大，感覺事情多到做不完，千萬不要硬撐，請適時向同事或主管尋求協助。",
        study: "狀態極差，腦袋呈現一片空白，建議今天早點休息放鬆，別再勉強自己熬夜了。",
        love: "感情面臨較大考驗，需要雙方坦誠相待、好好溝通，若真的不合適也別勉強自己。",
        money: "破財危機！千萬別投資不熟悉的項目或借錢給別人，同時也要小心貴重物品遺失。",
        closing: "跌到谷底就是觸底反彈的開始，保護好自己，深呼吸度過這關就是重生！ 🦋"
    },
    {
        type: "🔮 神秘 (Mystery)",
        work: "將會有意想不到的轉機發生，可能是突然接手新穎的專案或是意外的職務調動。",
        study: "突然頓悟了某個以前一直搞不懂的困難觀念，今天的學習理解能力突然大爆發！",
        love: "命運的齒輪開始轉動，無論單身或有伴，都會有出乎意料的浪漫或奇特發展。",
        money: "偏財運奇佳，走在路上都可能撿到錢！或許可以買張彩券試試手氣，但仍不宜沉迷。",
        closing: "宇宙正為你安排特別的驚喜，請保持開放且期待的心胸去迎接未知吧！ 🌌"
    },
    {
        type: "🔥 逆轉 (Reversal)",
        work: "原本卡關或不被看好的事情突然有了突破口，局勢大逆轉，成果令大家刮目相看。",
        study: "找到了最適合自己的讀書方法，成績突飛猛進，表現令人感到非常驚艷。",
        love: "原本陷入僵局的關係有了轉機，或者破鏡重圓，未來的感情甚至會更勝以往。",
        money: "化危機為危險的轉機，原本處於虧損邊緣的項目有機會解套甚至反轉獲利。",
        closing: "絕不輕言放棄！你現在的體內擁有扭轉乾坤的強大奇蹟力量！ 🦅"
    }
];

// 取得 HTML 中的 DOM 元素
const startSection = document.getElementById('start-section');
const loadingSection = document.getElementById('loading-section');
const resultSection = document.getElementById('result-section');
const drawBtn = document.getElementById('draw-btn');
const resetBtn = document.getElementById('reset-btn');

// 取得填寫結果的 DOM 元素
const resultType = document.getElementById('result-type');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultClosing = document.getElementById('result-closing');

/**
 * 執行占卜的主要邏輯
 */
function drawFortune() {
    // 隱藏開始按鈕區域，顯示水晶球載入動畫區域
    startSection.classList.add('hidden');
    startSection.classList.remove('active');
    
    loadingSection.classList.remove('hidden');
    loadingSection.classList.add('active');

    // 模擬命運讀取的時間 (設定為 2.5 秒)
    setTimeout(() => {
        // 從 fortunes 陣列中隨機抽取一個結果
        const randomIndex = Math.floor(Math.random() * fortunes.length);
        const result = fortunes[randomIndex];

        // 將抽取的資料填入對應的 HTML 元素中
        resultType.textContent = result.type;
        resultWork.textContent = result.work;
        resultStudy.textContent = result.study;
        resultLove.textContent = result.love;
        resultMoney.textContent = result.money;
        resultClosing.textContent = result.closing;

        // 隱藏水晶球載入動畫，顯示占卜結果區域
        loadingSection.classList.remove('active');
        loadingSection.classList.add('hidden');
        
        resultSection.classList.remove('hidden');
        resultSection.classList.add('active');
        
        // 讓網頁畫面平滑捲動到結果區塊
        resultSection.scrollIntoView({ behavior: 'smooth' });
    }, 2500);
}

/**
 * 重置占卜，回到初始狀態
 */
function resetFortune() {
    // 隱藏占卜結果區域，顯示開始按鈕區域
    resultSection.classList.remove('active');
    resultSection.classList.add('hidden');
    
    startSection.classList.remove('hidden');
    startSection.classList.add('active');
    
    // 讓網頁畫面平滑捲動回最上方
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 綁定按鈕點擊事件
drawBtn.addEventListener('click', drawFortune);
resetBtn.addEventListener('click', resetFortune);
