const e=`<section class="service-composition service-composition--configurator" id="wash-type" aria-label="Подбор мойки">
      <figure class="service-media-preview service-media-frame service-media-photo">
        <img src="/assets/photos/wash.webp" width="640" height="603" fetchpriority="high" alt="Мастер вручную моет капот микрофибровой рукавицей">
      </figure>

      <form class="service-settings" id="wash-config" aria-labelledby="wash-title" hidden>
        <h2 class="config-title" id="wash-title">Какую мойку выбрать?</h2>
        <fieldset class="service-option-group service-option-grid">
          <legend class="sr-only">Вид мойки</legend>
          <label class="service-choice service-choice--row">
            <input type="radio" name="washType" value="complex" aria-labelledby="wash-complex" aria-describedby="wash-complex-note">
            <span><strong id="wash-complex">Комплексная мойка</strong><small id="wash-complex-note">Мойка кузова, пылесос и влажная уборка салона</small></span>
          </label>
          <label class="service-choice service-choice--row">
            <input type="radio" name="washType" value="detailing" aria-labelledby="wash-detailing" aria-describedby="wash-detailing-note">
            <span><strong id="wash-detailing">Детейлинг‑мойка</strong><small id="wash-detailing-note">Тщательная очистка кузова, дисков и арок</small></span>
          </label>
          <label class="service-choice service-choice--row">
            <input type="radio" name="washType" value="consultation" aria-labelledby="wash-consultation" aria-describedby="wash-consultation-note">
            <span><strong id="wash-consultation">Помогите подобрать</strong><small id="wash-consultation-note">Мастер предложит работы по состоянию автомобиля</small></span>
          </label>
        </fieldset>
        <div class="maintenance-summary">
          <p class="maintenance-related" aria-live="polite" hidden></p>
          <p class="maintenance-review" hidden></p>
          <a href="%BASE_URL%uslugi/detejling-uhod/#care-procedures">Подобрать детейлинг‑уход</a>
          <button class="maintenance-remove" type="button" hidden>Убрать уход</button>
        </div>
        <p class="maintenance-status" role="status"></p>
        <p class="service-settings-note">Состав и стоимость мойки мастер подтвердит по модели и состоянию автомобиля.</p>
        <button class="button button-primary config-action service-selection-request" type="submit" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
      </form>
    </section>`;export{e as default};
