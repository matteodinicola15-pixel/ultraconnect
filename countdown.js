document.addEventListener("DOMContentLoaded", function () {

    const formPublic = document.getElementById("uc-form");
    const formPrivate = document.getElementById("uc-private-form");

    function startCountdown() {
        let seconds = 10;

        const overlay = document.createElement("div");
        overlay.className = "uc-countdown-overlay";
        overlay.innerHTML = `
            <div class="uc-countdown-box">
                <h2>Connessione alla rete UltraConnect…</h2>
                <p>Avvio servizi Mesh 7 tra <span id="uc-seconds">10</span> secondi</p>
            </div>
        `;
        document.body.appendChild(overlay);

        const timer = setInterval(() => {
            seconds--;
            document.getElementById("uc-seconds").textContent = seconds;

            if (seconds <= 0) {
                clearInterval(timer);
                overlay.innerHTML = `
                    <div class="uc-countdown-box">
                        <h2>Rete attiva</h2>
                        <p>Benvenuto in UltraConnect Mesh 7</p>
                    </div>
                `;
            }
        }, 1000);
    }

    if (formPublic) {
        formPublic.addEventListener("submit", function (e) {
            e.preventDefault();
            startCountdown();
        });
    }

    if (formPrivate) {
        formPrivate.addEventListener("submit", function (e) {
            e.preventDefault();
            startCountdown();
        });
    }
});