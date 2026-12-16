const e=`<section class="coverage" id="coverage" aria-labelledby="coverage-title">
      <h2 class="sr-only" id="coverage-title">Варианты защиты кузова</h2>
      <div class="coverage-options" role="group" aria-label="Вариант защиты кузова"></div>
      <div class="coverage-layout">
        <figure class="coverage-visual">
          <img src="/assets/coverage/risk-areas.webp" width="1920" height="1080" fetchpriority="high" alt="Схема защиты зон риска на BMW M4 CSL">
          <figcaption><span>BMW M4 CSL</span><span class="coverage-key">Зона оклейки</span></figcaption>
        </figure>
        <div class="coverage-summary" id="coverage-details">
          <div>
            <h3 class="coverage-name config-title" aria-live="polite"></h3>
            <p class="coverage-description"></p>
            <fieldset class="coverage-zones" hidden><legend class="sr-only">Детали кузова</legend></fieldset>
            <ul class="coverage-parts" aria-label="Зоны в пакете"></ul>
          </div>
          <div class="coverage-actions">
            <p>Стоимость зависит от модели автомобиля, материала и объёма работ.</p>
            <button class="button button-primary config-action coverage-request" type="button" aria-haspopup="dialog" aria-controls="quote" hidden>
              Рассчитать этот пакет <span aria-hidden="true">→</span>
            </button>
            <div class="coverage-glass">
              <p class="coverage-glass-selected" aria-live="polite" hidden></p>
              <a href="%BASE_URL%uslugi/bronirovanie-stekol/#glass-zones">Подобрать защиту стёкол и фар <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>`;export{e as default};
