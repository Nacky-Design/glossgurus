const e=`<section class="service-composition service-composition--configurator maintenance-configurator" id="care-procedures" aria-label="Подбор процедур ухода">
      <figure class="service-media-preview" data-service-car-preview>
        <div class="service-media-frame service-media-photo">
          <img src="/assets/car-zones/front.webp" width="1280" height="720" fetchpriority="high" alt="Зелёная BMW M4">
        </div>
      </figure>

      <form class="service-settings" id="care-config" aria-labelledby="care-title" hidden>
        <h2 class="config-title" id="care-title">Какие процедуры нужны?</h2>
        <fieldset class="service-option-group maintenance-group" data-maintenance-group="care" aria-describedby="care-availability">
  <legend>Детейлинг‑уход</legend>
  <div class="maintenance-group-header">
    <p class="service-settings-note maintenance-availability" id="care-availability" role="status"></p>
    <button class="service-settings-secondary maintenance-clear" type="button" data-maintenance-clear disabled>Снять выбор ухода</button>
  </div>
  <div class="service-option-grid maintenance-options">
    <label class="service-choice service-choice--tile">
      <input type="checkbox" name="procedure" value="rain-treatment" aria-labelledby="care-rain" aria-describedby="care-rain-note">
      <span><strong id="care-rain">Антидождь</strong><small id="care-rain-note">Водоотталкивающая обработка стёкол</small></span>
    </label>
    <label class="service-choice service-choice--tile">
      <input type="checkbox" name="procedure" value="leather-care" aria-labelledby="care-leather" aria-describedby="care-leather-note">
      <span><strong id="care-leather">Уход за кожей</strong><small id="care-leather-note">Подбор кондиционера для кожаной обивки</small></span>
    </label>
    <label class="service-choice service-choice--tile">
      <input type="checkbox" name="procedure" value="leather-ceramic" aria-labelledby="care-ceramic" aria-describedby="care-ceramic-note">
      <span><strong id="care-ceramic">Керамическая защита кожи</strong><small id="care-ceramic-note">Защитное покрытие для кожаных поверхностей</small></span>
    </label>
    <label class="service-choice service-choice--tile">
      <input type="checkbox" name="procedure" value="dent-repair" aria-labelledby="care-dent" aria-describedby="care-dent-note">
      <span><strong id="care-dent">Удаление вмятин без покраски</strong><small id="care-dent-note">Оценка повреждения перед ремонтом</small></span>
    </label>
  </div>
</fieldset>

        <fieldset class="service-option-group maintenance-group" data-maintenance-group="wash" aria-describedby="wash-availability">
  <legend>Мойка</legend>
  <div class="maintenance-group-header">
    <p class="service-settings-note maintenance-availability" id="wash-availability" role="status"></p>
    <button class="service-settings-secondary maintenance-clear" type="button" data-maintenance-clear disabled>Убрать мойку</button>
  </div>
  <div class="service-option-grid maintenance-options">
    <label class="service-choice service-choice--tile">
      <input type="radio" name="washType" value="complex" aria-labelledby="wash-complex" aria-describedby="wash-complex-note">
      <span><strong id="wash-complex">Комплексная мойка</strong><small id="wash-complex-note">Мойка кузова, пылесос и влажная уборка салона</small></span>
    </label>
    <label class="service-choice service-choice--tile">
      <input type="radio" name="washType" value="detailing" aria-labelledby="wash-detailing" aria-describedby="wash-detailing-note">
      <span><strong id="wash-detailing">Детейлинг‑мойка</strong><small id="wash-detailing-note">Тщательная очистка кузова, дисков и арок</small></span>
    </label>
  </div>
</fieldset>

        <div class="service-settings-footer">
          <p class="service-settings-note">Состав и стоимость работ уточнит мастер.</p>
          <button class="button button-primary config-action service-selection-request" type="submit" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
        </div>
      </form>
    </section>`;export{e as default};
