const e=`<section class="service-composition service-composition--configurator" id="care-procedures" aria-label="Подбор процедур ухода">
      <figure class="service-media-preview service-media-frame service-media-photo">
        <img src="/assets/photos/care.webp" width="621" height="621" fetchpriority="high" alt="Мастер наносит состав на кожаное сиденье мягким аппликатором">
      </figure>

      <form class="service-settings" id="care-config" aria-labelledby="care-title" hidden>
        <h2 class="config-title" id="care-title">Какие процедуры нужны?</h2>
        <fieldset class="service-option-group service-option-grid">
          <legend class="sr-only">Процедуры детейлинг‑ухода</legend>
          <label class="service-choice service-choice--row">
            <input type="checkbox" name="procedure" value="rain-treatment" aria-labelledby="care-rain" aria-describedby="care-rain-note">
            <span><strong id="care-rain">Антидождь</strong><small id="care-rain-note">Водоотталкивающая обработка стёкол</small></span>
          </label>
          <label class="service-choice service-choice--row">
            <input type="checkbox" name="procedure" value="leather-care" aria-labelledby="care-leather" aria-describedby="care-leather-note">
            <span><strong id="care-leather">Уход за кожей</strong><small id="care-leather-note">Подбор кондиционера для кожаной обивки</small></span>
          </label>
          <label class="service-choice service-choice--row">
            <input type="checkbox" name="procedure" value="leather-ceramic" aria-labelledby="care-ceramic" aria-describedby="care-ceramic-note">
            <span><strong id="care-ceramic">Керамическая защита кожи</strong><small id="care-ceramic-note">Защитное покрытие для кожаных поверхностей</small></span>
          </label>
          <label class="service-choice service-choice--row">
            <input type="checkbox" name="procedure" value="dent-repair" aria-labelledby="care-dent" aria-describedby="care-dent-note">
            <span><strong id="care-dent">Удаление вмятин без покраски</strong><small id="care-dent-note">Оценка повреждения перед ремонтом</small></span>
          </label>
        </fieldset>
        <div class="maintenance-summary">
          <p class="maintenance-related" aria-live="polite" hidden></p>
          <p class="maintenance-review" hidden></p>
          <a href="%BASE_URL%uslugi/detejling-mojka/#wash-type">Подобрать мойку</a>
          <button class="maintenance-remove" type="button" hidden>Убрать мойку</button>
        </div>
        <p class="maintenance-status" role="status"></p>
        <p class="service-settings-note">Мастер уточнит состояние поверхностей, перечень работ и стоимость.</p>
        <button class="button button-primary config-action service-selection-request" type="submit" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
      </form>
    </section>`;export{e as default};
