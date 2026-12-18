const e=`<section class="service-composition service-composition--configurator" id="coverage" aria-labelledby="coverage-title">
      <figure class="coverage-visual service-media-preview service-media-frame">
        <img src="/assets/car-zones/front.webp" width="1280" height="720" fetchpriority="high" alt="Зелёная BMW M4 CSL">
        <figcaption><span class="coverage-key">Зона оклейки</span></figcaption>
      </figure>
      <div class="service-settings">
        <h2 class="config-title" id="coverage-title">Варианты защиты кузова</h2>
        <div class="coverage-options service-option-grid" role="group" aria-labelledby="coverage-title"></div>
        <div class="coverage-details" id="coverage-details">
          <h3 class="coverage-name" aria-live="polite"></h3>
          <p class="coverage-description"></p>
          <fieldset class="coverage-zones service-option-group service-option-grid service-option-grid--pair" hidden>
            <legend class="sr-only">Детали кузова</legend>
          </fieldset>
          <ul class="coverage-parts" aria-label="Зоны в пакете"></ul>
        </div>
        <div class="coverage-actions service-extras">
          <p class="service-settings-note">Стоимость зависит от модели автомобиля, материала и объёма работ.</p>
          <button class="button button-primary config-action coverage-request" type="button" aria-haspopup="dialog" aria-controls="quote" hidden>
            <span>Рассчитать этот пакет</span><span aria-hidden="true">→</span>
          </button>
          <div class="coverage-glass">
            <p class="coverage-glass-selected" aria-live="polite" hidden></p>
            <a href="%BASE_URL%uslugi/bronirovanie-stekol/#glass-zones">Подобрать защиту стёкол и фар <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>`;export{e as default};
