const sections = [
    {
        id: 1,
        title: "1. 個人的実践 — 自分の λ への日々の働きかけ",
        reverse: false,
        questions: [
            "朝、目覚めた時に、感謝・祈り・静かな時間を持つ習慣がある",
            "一日の中で、特に意識して立ち止まり、深く呼吸する瞬間を持つ",
            "夜、就寝前に一日を振り返る時間を持つ",
            "瞑想、坐禅、写経、読経など、何らかの精神的な実践を継続している",
            "神社・寺院に定期的に参拝する",
            "家に神棚・仏壇・祭壇など、聖性を表す場がある",
            "祈りや黙想を、形式的にではなく、心から行うことができる",
            "自分にとって大切な書（聖書、仏典、古典など）を定期的に読む",
            "静寂の中に長く居ることに、不快ではなく安らぎを感じる",
            "食事の前に、心の中で感謝を表す習慣がある"
        ]
    },
    {
        id: 2,
        title: "2. 共同体との繋がり — 集合的 λ",
        reverse: false,
        questions: [
            "困った時に頼れる、血縁を超えた精神的な仲間がいる",
            "地域の祭礼・行事に参加することを大切にしている",
            "自分が属する共同体（家族、職場、地域など）を運命を共にする存在として感じる",
            "他者のために祈ることがある",
            "自分のことを祈ってくれる人がいると感じる",
            "共に食卓を囲み、共に歌い、共に静かにいられる人々がいる",
            "自分一人では成し得ないことを、共同体の力で為すことに価値を感じる",
            "世代を超えた繋がり（年長者、子ども）を意識的に大切にしている"
        ]
    },
    {
        id: 3,
        title: "3. 自然との繋がり — 自然源の λ",
        reverse: false,
        questions: [
            "自然の中（森、海、山、川など）に身を置く時間を定期的に持つ",
            "季節の移ろいを身体で感じ、それを生活に取り入れている",
            "朝日、夕日、月、星空を意識して眺めることがある",
            "植物を育てたり、土に触れたりする機会を持つ",
            "動物・植物・自然物に対して、生命としての敬意を感じる",
            "自然の中で、自分が「より大きな何か」の一部であると感じる",
            "都会に居続けると、何か枯れていくような感覚がある",
            "自然の中に「神聖さ」を感じることがある"
        ]
    },
    {
        id: 4,
        title: "4. 先祖・伝統との繋がり — 時間軸の λ",
        reverse: false,
        questions: [
            "先祖を意識することがある（墓参り、命日、お盆など）",
            "自分の家系の物語（祖父母・曽祖父母の人生）を知っている",
            "自分が「世代の流れの中にある」という感覚を持つ",
            "古い文化、伝統、習慣に価値を感じる",
            "「自分の代で何かを次世代に渡す」という意識がある",
            "死者との対話・想起を、迷信ではなく真実と感じる",
            "古い場所（古い神社、寺、史跡）を訪れることに喜びを感じる"
        ]
    },
    {
        id: 5,
        title: "5. 意味と目的 — 位相 θ の方向性",
        reverse: false,
        questions: [
            "自分の人生に、明確な意味・使命を感じる",
            "物質的成功よりも、内的な充実を優先することがある",
            "お金や地位以外で、人生の豊かさを測る基準を持っている",
            "自分は「何かのために」生かされていると感じる",
            "苦しみの中にも意味を見出すことができた経験がある",
            "人生の選択を、損得よりも「正しさ」「美しさ」で行うことがある",
            "静かに過ごす時間に、価値を感じる"
        ]
    },
    {
        id: 6,
        title: "6. 死と虚時間円環",
        reverse: false,
        questions: [
            "死について、避けるのではなく、時々静かに考えることがある",
            "自分が死んだ後の世界・あり方について、何らかの感覚を持っている",
            "死は終わりではなく、別の状態への移行だと感じる",
            "大切な人の死を、悲しみだけでなく、何かの完成として受け止められた経験がある",
            "死を意識することで、今を大切に生きようと思える",
            "自分の人生の終わり方について、漠然と思い描くことがある",
            "「時間とは何か」について、物理的な意味を超えて考えることがある"
        ]
    },
    {
        id: 7,
        title: "7. シンクロニシティと縁・恩寵 — G からの流入の感受性",
        reverse: false,
        questions: [
            "「偶然とは思えない出会い」を経験したことがある",
            "困った時に、不思議なタイミングで助けが現れたことがある",
            "夢・直感・予感が現実と符合する経験がある",
            "「すべては繋がっている」という感覚を、観念ではなく実感として持つ",
            "自分の人生は導かれている、という感覚がある",
            "何かを深く願った時、形を変えて応えられたと感じる経験がある",
            "自分の力では及ばない領域があることを、敗北ではなく安らぎとして受け止められる"
        ]
    },
    {
        id: 8,
        title: "8. 位相の方向 — 健全な接続か、反転か",
        reverse: true,
        questions: [
            "周囲の人や出来事を、敵対的・脅威的に感じることが多い",
            "「すべてが自分のせいだ」という考えに繰り返し襲われる",
            "何をしても無意味だ、という感覚に支配されることがある",
            "他者の幸福を素直に喜べない",
            "自分は何かに罰せられているという感覚がある",
            "過去の出来事が、繰り返し現在を侵食する",
            "何かに「取り憑かれている」感覚がある"
        ]
    },
    {
        id: 9,
        title: "9. 個別性と全体性のバランス",
        reverse: false,
        questions: [
            "自分自身の「固有な役割・召命」があると感じる",
            "他者と深く関わることで、自分が損なわれるのではなく、むしろ豊かになる経験がある",
            "一人で居る時間と、人と共にいる時間の両方を、それぞれの仕方で大切にできる",
            "自分の意見を持ちつつ、他者の意見にも開かれている",
            "「自分」と「世界」の境界が、曖昧になる瞬間を経験したことがある",
            "個人としての自由と、共同体への責任を、対立ではなく両立として感じる"
        ]
    },
    {
        id: 10,
        title: "10. 自由意志と委ね",
        reverse: false,
        questions: [
            "できる限りの努力をした上で、結果は天に委ねることができる",
            "自分の人生は、自分の選択と、それを超えた何かが共に編んでいると感じる",
            "計画通りにいかなかったことが、後から振り返ると意味があったと気づくことがある",
            "「自然な流れ」に身を任せることに、不安ではなく信頼を感じる",
            "自分の限界を認めることが、敗北ではなく解放だと感じる経験がある"
        ]
    }
];

// App State
let currentStep = 0; // 0 = Intro, 1-10 = Sections, 11 = Results
let answers = {};
const TOTAL_STEPS = sections.length + 1; // Intro + 10 Sections

const DOM = {
    content: document.getElementById('app-content')
};

// Initialize App
function init() {
    render();
}

// Render logic
function render() {
    if (currentStep === 0) {
        renderIntro();
    } else if (currentStep > 0 && currentStep <= sections.length) {
        renderSection(currentStep - 1);
    } else {
        renderResults();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderIntro() {
    DOM.content.innerHTML = `
        <div class="card">
            <h2 class="card-title">はじめに</h2>
            <div class="intro-text">
                <p>このアンケートは、霊性物理学の枠組み――個人と虚時間軸との結合定数 λ、複素位相 θ、振幅 r――に基づいて、ご自身の霊性的状態を多次元的に把握するための自己診断ツールです。</p>
                <p>正解・不正解はありません。現時点の状態をありのままに記入してください。</p>
            </div>
            
            <h3 style="margin-bottom: 1rem; color: var(--accent); font-size: 1.1rem;">回答方法</h3>
            <ul class="intro-list">
                <li>各項目について、3段階で評価していただきます。</li>
                <li><strong>1点</strong>: 当てはまらない・あまり当てはまらない</li>
                <li><strong>2点</strong>: どちらとも言えない・時々当てはまる</li>
                <li><strong>3点</strong>: 当てはまる・かなり当てはまる</li>
            </ul>

            <div class="button-group" style="justify-content: center;">
                <button class="btn btn-primary" onclick="nextStep()">診断を開始する</button>
            </div>
        </div>
    `;
}

function renderSection(sectionIndex) {
    const section = sections[sectionIndex];
    const progressPercent = ((currentStep) / TOTAL_STEPS) * 100;
    
    let html = `
        <div class="progress-container">
            <div class="progress-bar" style="width: ${progressPercent}%"></div>
        </div>
        <div class="card">
            <h2 class="card-title">${section.title}</h2>
            ${section.reverse ? '<p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.5rem;">※このセクションの項目は逆転項目として集計されます。</p>' : ''}
            <div id="questions-container">
    `;

    section.questions.forEach((q, i) => {
        const qId = `s${sectionIndex}_q${i}`;
        const answeredVal = answers[qId];

        html += `
            <div class="question-block" style="animation-delay: ${i * 0.05}s">
                <p class="question-text">${i + 1}. ${q}</p>
                <div class="options-group">
                    <label class="option-label">
                        <input type="radio" name="${qId}" value="1" class="option-input" ${answeredVal === 1 ? 'checked' : ''} onchange="saveAnswer('${qId}', 1)">
                        <span class="option-custom-radio"></span>
                        <span class="option-text">1: 当てはまらない・あまり当てはまらない</span>
                    </label>
                    <label class="option-label">
                        <input type="radio" name="${qId}" value="2" class="option-input" ${answeredVal === 2 ? 'checked' : ''} onchange="saveAnswer('${qId}', 2)">
                        <span class="option-custom-radio"></span>
                        <span class="option-text">2: どちらとも言えない・時々当てはまる</span>
                    </label>
                    <label class="option-label">
                        <input type="radio" name="${qId}" value="3" class="option-input" ${answeredVal === 3 ? 'checked' : ''} onchange="saveAnswer('${qId}', 3)">
                        <span class="option-custom-radio"></span>
                        <span class="option-text">3: 当てはまる・かなり当てはまる</span>
                    </label>
                </div>
            </div>
        `;
    });

    html += `
            </div>
            <div class="button-group">
                <button class="btn btn-secondary" onclick="prevStep()">戻る</button>
                <button class="btn btn-primary" id="btn-next" onclick="nextStep()" ${isSectionComplete(sectionIndex) ? '' : 'disabled'}>次へ</button>
            </div>
        </div>
    `;

    DOM.content.innerHTML = html;
}

// Check if all questions in a section are answered
function isSectionComplete(sectionIndex) {
    const section = sections[sectionIndex];
    for (let i = 0; i < section.questions.length; i++) {
        if (!answers[`s${sectionIndex}_q${i}`]) return false;
    }
    return true;
}

// Triggered when a radio button is selected
function saveAnswer(qId, value) {
    answers[qId] = value;
    
    // Check if we can enable the next button
    if (isSectionComplete(currentStep - 1)) {
        document.getElementById('btn-next').disabled = false;
    }
}

function nextStep() {
    if (currentStep <= sections.length) {
        currentStep++;
        render();
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        render();
    }
}

function calculateScores() {
    let totalScore = 0;
    const sectionScores = [];

    sections.forEach((section, sIndex) => {
        let sScore = 0;
        section.questions.forEach((_, qIndex) => {
            let val = answers[`s${sIndex}_q${qIndex}`];
            if (section.reverse) {
                val = 4 - val; // 3->1, 2->2, 1->3
            }
            sScore += val;
        });
        totalScore += sScore;
        sectionScores.push({
            title: section.title,
            score: sScore,
            max: section.questions.length * 3
        });
    });

    return { totalScore, sectionScores };
}

function getInterpretation(score) {
    if (score >= 173) {
        return "高い λ、多次元的に豊かな霊性的状態";
    } else if (score >= 130) {
        return "健全な λ、基本的な霊性的接続が機能";
    } else if (score >= 87) {
        return "中程度の λ、特定の領域に育てる余地あり";
    } else {
        return "低い λ、霊性的接続の意識的回復が望まれる";
    }
}

function renderResults() {
    const { totalScore, sectionScores } = calculateScores();
    const maxTotalScore = 216; // 72 questions * 3
    const interpretation = getInterpretation(totalScore);

    let html = `
        <div class="progress-container">
            <div class="progress-bar" style="width: 100%"></div>
        </div>
        <div class="card">
            <div class="results-header">
                <h2 class="card-title">診断結果</h2>
                <div class="score-display">${totalScore} <span style="font-size: 2rem; color: var(--text-muted)">/ ${maxTotalScore}</span></div>
                <div class="result-interpretation">${interpretation}</div>
            </div>

            <h3 style="margin-bottom: 1rem; color: var(--accent);">セクション別スコア</h3>
            <div style="overflow-x: auto;">
                <table class="score-table">
                    <thead>
                        <tr>
                            <th>章</th>
                            <th style="text-align: right;">スコア / 満点</th>
                        </tr>
                    </thead>
                    <tbody>
    `;

    sectionScores.forEach(s => {
        html += `
            <tr>
                <td>${s.title}</td>
                <td style="text-align: right;">${s.score} / ${s.max}</td>
            </tr>
        `;
    });

    html += `
                    <tr>
                        <td>総合スコア</td>
                        <td style="text-align: right;">${totalScore} / ${maxTotalScore}</td>
                    </tr>
                    </tbody>
                </table>
            </div>

            <div class="warning-note">
                <strong>重要な注意：</strong><br>
                本資料は自己診断ツールであり、医学的・心理学的診断の代替ではありません。深刻な精神的苦痛を感じる場合や、第8章（位相反転）のスコアが著しく低い場合は、専門家（心療内科医、精神科医など）への相談を検討してください。
            </div>

            <div class="button-group" style="justify-content: center;">
                <button class="btn btn-secondary" onclick="location.reload()">最初からやり直す</button>
            </div>
        </div>
    `;

    DOM.content.innerHTML = html;
}

// Start app
init();
