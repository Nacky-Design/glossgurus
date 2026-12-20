const t=`<section class="service-composition service-composition--configurator" id="simulator" aria-labelledby="sim-title">
      <div class="service-media-preview tint-media">
        <figure class="tint-visual service-media-frame" data-view="front-car">
          <div class="tint-scene tint-overview" data-scene="front-car"></div>
          <div class="tint-scene tint-overview" data-scene="rear-car" hidden></div>
          <div class="tint-scene" data-scene="outside" hidden>
            <div class="tint-frame">
                <img src="/assets/tint/window.webp" width="1440" height="960" fetchpriority="high"
                srcset="/assets/tint/window-864.webp 864w, /assets/tint/window.webp 1440w"
                sizes="(max-width: 960px) 88vw, (max-width: 2160px) 53vw, 1080px"
                alt="Светлый салон зелёной BMW M4 сквозь водительское и заднее боковые стёкла">
            </div>
            <svg class="tint-layer" viewBox="0 0 1536 1024" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
              <defs>
                <linearGradient id="glass-finish" x1="30%" y1="0%" x2="65%" y2="100%">
                  <stop offset="0" stop-color="#070d0e"/>
                  <stop offset=".35" stop-color="#111c20"/>
                  <stop offset=".54" stop-color="#0b1417"/>
                  <stop offset=".87" stop-color="#05090c"/>
                </linearGradient>
              </defs>
              <g fill="url(#glass-finish)">
                <path class="tint-front" d="M0 684 C213 508.5 427 343.5 640 248 C840 154.5 1040 129.5 1237 145.7 Q1240 146 1241 149 C1277.5 297 1297.5 449 1306.5 597 C1017 728 727 860 438 990 C434 941 414 922 365 903 C266 865 157 846 65 834 Q22 827 0 818 Z"/>
                <path class="tint-rear" d="M1318 153 Q1434 166 1536 205 L1536 482 L1402 556 C1393 423 1356 278 1318 153 Z"/>
              </g>
            </svg>
          </div>
          <div class="tint-scene" data-scene="inside" hidden>
            <div class="tint-frame">
                <img src="/assets/tint/inside-day.webp" width="1440" height="810" loading="lazy"
                srcset="/assets/tint/inside-day-864.webp 864w, /assets/tint/inside-day.webp 1440w"
                sizes="(max-width: 960px) 88vw, (max-width: 2160px) 53vw, 1080px"
                alt="Москва-Сити днём через боковое стекло со стороны водителя">
            </div>
            <div class="tint-frame" hidden>
                <img src="/assets/tint/inside-evening.webp" width="1440" height="810" loading="lazy"
                srcset="/assets/tint/inside-evening-864.webp 864w, /assets/tint/inside-evening.webp 1440w"
                sizes="(max-width: 960px) 88vw, (max-width: 2160px) 53vw, 1080px"
                alt="Вечерние огни Москва-Сити через боковое стекло со стороны водителя">
            </div>
            <svg class="tint-layer" viewBox="0 0 1672 941" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
              <path class="tint-interior" fill="#060b10" d="M0 17 C200 18 400 25 600 38 C700 45 800 53 900 65 C977 74 1048 89 1100 104 C1160 121 1214 148 1260 179 C1307 212 1353 252 1400 297 C1482 378 1564 460 1647 554 L1643 603 L1642 792 C1380 787 1010 786 800 784 L13 781 L0 757 Z"/>
            </svg>
          </div>
          <div class="tint-split" id="comparison" hidden>
            <input type="range" min="0" max="100" value="50" aria-label="Граница сравнения без плёнки и с плёнкой">
            <span class="tint-handle" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 8-4 4 4 4m8-8 4 4-4 4"/></svg>
            </span>
            <span class="tint-before" aria-hidden="true">Без плёнки</span>
            <span class="tint-after" aria-hidden="true">С плёнкой</span>
          </div>
          <figcaption class="tint-caption"><span class="tint-result">Заводские стёкла</span></figcaption>
        </figure>
        <div class="tint-toolbar">
          <select class="service-choice tint-view-select" aria-label="Ракурс">
            <option value="front-car">Спереди</option>
            <option value="rear-car">Сзади</option>
            <option value="outside">Сбоку</option>
            <option value="inside">Салон</option>
          </select>
          <div class="tint-view" role="group" aria-label="Ракурс">
            <button type="button" class="service-choice" data-view="front-car" aria-pressed="true">Спереди</button>
            <button type="button" class="service-choice" data-view="rear-car" aria-pressed="false">Сзади</button>
            <button type="button" class="service-choice" data-view="outside" aria-pressed="false">Сбоку</button>
            <button type="button" class="service-choice" data-view="inside" aria-pressed="false">Из салона</button>
          </div>
          <fieldset class="tint-light service-option-group" aria-label="Время суток" disabled>
            <button type="button" class="service-choice" data-light="day" aria-pressed="true">День</button>
            <button type="button" class="service-choice" data-light="evening" aria-pressed="false">Вечер</button>
          </fieldset>
          <button class="service-choice tint-compare" type="button" aria-pressed="false" aria-controls="comparison" disabled>Сравнить</button>
        </div>
      </div>

      <div class="service-settings tint-settings">
        <div class="tint-settings-heading">
          <h2 class="config-title" id="sim-title">Светопропускание</h2>
          <button class="service-choice tint-share" type="button" aria-label="Скопировать ссылку на вариант" title="Скопировать ссылку на вариант" hidden>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m10 14 4-4m-5 6-1 1a3.5 3.5 0 0 1-5-5l3-3a3.5 3.5 0 0 1 5 0m2-1 1-1a3.5 3.5 0 0 1 5 5l-3 3a3.5 3.5 0 0 1-5 0"/></svg>
          </button>
        </div>
        <div class="tint-shades" data-windows="front" role="group" aria-labelledby="tint-front-label">
          <span class="tint-zone-label" id="tint-front-label">Передние боковые</span>
          <div class="tint-scale"></div>
        </div>
        <div class="tint-shades" data-windows="rear" role="group" aria-labelledby="tint-rear-label">
          <span class="tint-zone-label" id="tint-rear-label">Задняя полусфера</span>
          <div class="tint-scale"></div>
        </div>
        <div class="tint-shades" data-windows="windshield" role="group" aria-labelledby="tint-windshield-label">
          <span class="tint-zone-label" id="tint-windshield-label">Лобовое стекло</span>
          <div class="tint-scale"></div>
        </div>

        <div class="service-settings-footer">
          <p class="service-settings-note">Замер и расчёт у мастера.</p>
          <button class="button button-primary config-action tint-quote" type="button" aria-haspopup="dialog" aria-controls="quote" hidden>
            <span>Запросить консультацию</span><span aria-hidden="true">→</span>
          </button>
          <span class="tint-message" role="status"></span>
          <input class="tint-url" aria-label="Ссылка на выбранный вариант" readonly hidden>
        </div>
      </div>
    </section>`;export{t as default};
