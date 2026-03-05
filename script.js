document.addEventListener("DOMContentLoaded", () => {
    // Initialize AOS Animation Library
    AOS.init({
        once: true,
        offset: 50,
        duration: 800,
        easing: 'ease-out-cubic',
    });

    // Initialize VanillaTilt if not automatically done
    if (typeof VanillaTilt !== "undefined") {
        VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
            max: 5,
            speed: 400,
            glare: true,
            "max-glare": 0.15,
            perspective: 1000
        });
    }

    // Number Counter Animation
    const counters = document.querySelectorAll('.counter');
    const animateCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const updateCount = () => {
                    const targetNum = +target.getAttribute('data-target');
                    const count = +target.innerText;
                    const speed = 200; // lower is faster
                    const inc = targetNum / speed;

                    if (count < targetNum) {
                        target.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 10);
                    } else {
                        target.innerText = targetNum;
                    }
                };
                updateCount();
                observer.unobserve(target);
            }
        });
    };

    const counterObserver = new IntersectionObserver(animateCounters, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // Form Handling
    const form = document.getElementById("idea-form");
    const submitBtn = document.getElementById("submit-btn");
    const formWrapper = document.querySelector(".form-wrapper");
    const processingView = document.getElementById("processing-view");
    const resultsContainer = document.getElementById("results-container");
    const resetBtn = document.getElementById("reset-btn");

    // Process elements
    const loadingStep = document.getElementById("loading-step");
    const progressFill = document.getElementById("progress-fill");

    // Result elements
    const scoreText = document.getElementById("score-text");
    const scorePath = document.getElementById("score-circle-path");
    const scoreStatus = document.getElementById("score-status");
    const scoreBadge = document.getElementById("score-badge");
    const riskText = document.getElementById("risk-text");
    const marketText = document.getElementById("market-text");
    const costText = document.getElementById("cost-text");
    const breakevenText = document.getElementById("breakeven-text");
    const suggestionsList = document.getElementById("suggestions-list");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Disable button, add scanning effect
        submitBtn.classList.add("scanning");
        submitBtn.disabled = true;

        setTimeout(() => {
            // Hide Form, Show Processing
            formWrapper.classList.add("hidden");
            processingView.classList.remove("hidden");
            submitBtn.classList.remove("scanning");

            const ideaTitle = document.getElementById("idea-title").value;
            const targetCity = document.getElementById("target-city").value || 'all';
            const investment = document.getElementById("investment").value || '1m-5m';

            simulateAIProcessing(ideaTitle, targetCity, investment);
        }, 800);
    });

    function simulateAIProcessing(title, city, inv) {
        const steps = [
            { text: "مارکیٹ ڈیٹا اکٹھا کیا جا رہا ہے...", progress: 20 },
            { text: "حریف کمپنیوں کا جائزہ لیا جا رہا ہے...", progress: 45 },
            { text: "سرمایہ کاری کے رسک کا تجزیہ ہو رہا ہے...", progress: 75 },
            { text: "حتمی رپورٹ تیار ہو رہی ہے...", progress: 95 }
        ];

        let stepIndex = 0;

        // Reset Progress
        progressFill.style.width = "0%";
        loadingStep.innerText = steps[0].text;

        const interval = setInterval(() => {
            if (stepIndex < steps.length) {
                loadingStep.innerText = steps[stepIndex].text;
                progressFill.style.width = steps[stepIndex].progress + "%";
                stepIndex++;
            } else {
                clearInterval(interval);
                progressFill.style.width = "100%";

                setTimeout(() => {
                    processingView.classList.add("hidden");
                    resultsContainer.classList.remove("hidden");

                    // Refresh AOS attributes that were hidden
                    AOS.refresh();

                    generateFakeAnalysis(title, city, inv);
                }, 800);
            }
        }, 1200); // 1.2s per step
    }

    resetBtn.addEventListener("click", () => {
        form.reset();
        submitBtn.disabled = false;

        // Hide Results, Show Form
        resultsContainer.classList.add("hidden");
        formWrapper.classList.remove("hidden");

        // Reset score path to trigger animation again
        scorePath.setAttribute('stroke-dasharray', `0, 100`);

        // Scroll back to validation section
        document.getElementById('validate').scrollIntoView({ behavior: 'smooth' });
    });

    function generateFakeAnalysis(title, city, inv) {
        // AI Score Logic (Random for layout testing)
        const score = Math.floor(Math.random() * 30) + 65; // 65 - 95%

        animateScore(score);

        // Update Badge and Status
        scoreBadge.className = 'status-badge'; // reset
        let gradientColor1, gradientColor2;

        if (score >= 85) {
            scoreStatus.innerText = "بہترین آئیڈیا";
            scoreBadge.classList.add('success-bg');
            gradientColor1 = '#10b981'; // var(--success)
            gradientColor2 = '#34d399';
            riskText.innerText = `بہت کم رسک۔ "${title}" کے لیے مارکیٹ میں وافر گنجائش موجود ہے۔`;
        } else if (score >= 75) {
            scoreStatus.innerText = "اچھا آئیڈیا";
            scoreBadge.classList.add('info-bg');
            gradientColor1 = '#3b82f6'; // var(--info)
            gradientColor2 = '#60a5fa';
            riskText.innerText = `معتدل (Moderate) رسک۔ کچھ مقابلہ موجود ہے، لیکن ماڈل منافع بخش ہے۔`;
        } else {
            scoreStatus.innerText = "ہائی رسک - غور کریں";
            scoreBadge.classList.add('warning-bg');
            gradientColor1 = '#f59e0b'; // var(--warning)
            gradientColor2 = '#fbbf24';
            riskText.innerText = `زیادہ رسک۔ مارکیٹ متزلزل ہے، اور مقابلے میں بڑی کمپنیاں ہیں۔`;
        }

        // Update Gradient colors
        document.getElementById("stop1").setAttribute('stop-color', gradientColor1);
        document.getElementById("stop2").setAttribute('stop-color', gradientColor2);

        // Map City Text
        const cityMap = {
            'all': 'پورے پاکستان',
            'khi': 'کراچی',
            'lhr': 'لاہور',
            'isb': 'اسلام آباد'
        };
        const cityText = cityMap[city] || 'آپ کے علاقے';

        marketText.innerText = `${cityText} میں اس سیکٹر کے حوالے سے مسلسل ترقی (Growth) دیکھی جا رہی ہے۔`;

        // Map Investment Text
        const invMap = {
            'under-1m': '10 لاکھ سے کم',
            '1m-5m': '10-50 لاکھ',
            '5m-20m': '50 لاکھ سے 2 کروڑ',
            'over-20m': '2 کروڑ سے زائد'
        };
        const invText = invMap[inv] || 'مناسب';

        costText.innerText = `ابتدائی سیٹ اپ کے لیے ${invText} روپے کا تخمینہ حقیقت پسندانہ ہے۔`;

        breakevenText.innerText = `تخمینہ ${Math.floor(Math.random() * 4) + 6} سے ${Math.floor(Math.random() * 6) + 12} ماہ میں لاگت پوری ہو جائے گی۔`;

        // Generate Dynamic Suggestions
        const suggestionsArray = [
            `<strong>مقامی مارکیٹنگ:</strong> ابتدائی طور پر ${cityText} میں سوشل میڈیا ٹارگٹڈ کیمپینز چلائیں۔`,
            `<strong>کیش فلو:</strong> اپنے ${invText} کے بجٹ کا کم از کم 30% بیک اپ کے طور پر محفوظ رکھیں۔`,
            `<strong>مسابقتی جائزہ:</strong> اسی ماڈل پر کام کرنے والے حریفوں (Competitors) کی مارکیٹنگ اسٹریٹجی مانیٹر کریں۔`
        ];

        // Clear and append suggestions with animation offset
        suggestionsList.innerHTML = '';
        suggestionsArray.forEach((s, i) => {
            const li = document.createElement("li");
            li.innerHTML = s;
            li.style.animationDelay = `${(i * 0.2) + 0.3}s`; // stagger
            ideasContainer = suggestionsList.appendChild(li);
        });
    }

    function animateScore(targetScore) {
        let currentScore = 0;
        const duration = 2000; // 2s
        const interval = 20;
        const step = targetScore / (duration / interval);

        // Fill Circular Chart
        setTimeout(() => {
            scorePath.setAttribute('stroke-dasharray', `${targetScore}, 100`);
        }, 100);

        const timer = setInterval(() => {
            currentScore += step;
            if (currentScore >= targetScore) {
                currentScore = targetScore;
                clearInterval(timer);
            }
            scoreText.innerHTML = `${Math.round(currentScore)}<tspan font-size="0.4em">%</tspan>`;
        }, interval);
    }
});
