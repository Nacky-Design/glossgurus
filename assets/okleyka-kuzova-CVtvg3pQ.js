const e=`<section class="service-composition service-composition--configurator" id="coverage" aria-labelledby="coverage-title">
      <figure class="coverage-visual service-media-preview service-media-frame">
        <img src="/assets/car-zones/front.webp" width="1280" height="720" fetchpriority="high" alt="Зелёная BMW M4 CSL">
        <figcaption><span class="coverage-key">Зона оклейки</span></figcaption>
      </figure>
      <form class="protection-config service-settings" aria-labelledby="coverage-title" hidden>
        <h2 class="config-title" id="coverage-title">Варианты защиты кузова</h2>
        <fieldset class="coverage-body service-option-group">
  <legend>Защита кузова</legend>
  <div class="coverage-options service-option-grid"></div>
  <div class="coverage-details" id="coverage-details">
    <p class="coverage-description" aria-live="polite"></p>
    <ul class="coverage-parts" aria-label="Зоны в пакете"></ul>
  </div>
  <fieldset class="coverage-zones service-option-group" aria-describedby="coverage-zones-note" disabled>
    <legend>Детали кузова</legend>
    <p class="service-settings-note" id="coverage-zones-note">Доступны при выборе «Отдельные детали».</p>
    <div class="coverage-zone-options service-option-grid service-option-grid--pair service-option-grid--zones"></div>
  </fieldset>
</fieldset>

        <fieldset class="glass-options service-option-group">
  <legend>Защита стёкол и фар</legend>
  <div class="service-option-grid">
    <label class="service-choice service-choice--tile">
      <input type="checkbox" name="zone" value="windshield" aria-labelledby="glass-windshield" aria-describedby="glass-windshield-note">
      <span><strong id="glass-windshield">Лобовое стекло</strong><small id="glass-windshield-note">Подбор плёнки с учётом состояния стекла</small></span>
    </label>
    <label class="service-choice service-choice--tile">
      <input type="checkbox" name="zone" value="panorama" aria-labelledby="glass-panorama" aria-describedby="glass-panorama-note">
      <span><strong id="glass-panorama">Панорамная крыша</strong><small id="glass-panorama-note">Проверка совместимости плёнки с панорамой</small></span>
    </label>
    <label class="service-choice service-choice--tile">
      <input type="checkbox" name="zone" value="headlights" aria-labelledby="glass-headlights" aria-describedby="glass-headlights-note">
      <span><strong id="glass-headlights">Фары</strong><small id="glass-headlights-note">Защита наружной поверхности оптики</small></span>
    </label>
  </div>
</fieldset>

        <div class="service-settings-footer">
          <p class="service-settings-note">Стоимость зависит от модели автомобиля, материала и объёма работ.</p>
          <button class="button button-primary config-action coverage-request" type="submit" aria-haspopup="dialog" aria-controls="quote">
            <span>Запросить расчёт</span><span aria-hidden="true">→</span>
          </button>
        </div>
      </form>
    </section>`;export{e as default};
