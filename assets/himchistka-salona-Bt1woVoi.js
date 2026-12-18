const e=`<section class="service-composition service-composition--configurator" id="cleaning-scope" aria-label="Подбор химчистки">
      <figure class="service-media-preview service-media-frame service-media-photo" data-service-car-preview>
        <img src="/assets/car-zones/front.webp" width="1280" height="720" fetchpriority="high" alt="Зелёная BMW M4">
      </figure>

      <form class="interior-clean-config service-settings" aria-labelledby="cleaning-title" hidden>
        <h2 class="config-title" id="cleaning-title">Что нужно очистить?</h2>
        <fieldset class="service-option-group service-option-grid">
          <legend class="sr-only">Объём химчистки</legend>
          <label class="service-choice service-choice--tile">
            <input type="radio" name="scope" value="whole-interior" aria-labelledby="cleaning-whole" aria-describedby="cleaning-whole-note">
            <span><strong id="cleaning-whole">Весь салон</strong><small id="cleaning-whole-note">Согласуем полный объём после осмотра</small></span>
          </label>
          <label class="service-choice service-choice--tile">
            <input type="radio" name="scope" value="specific-parts" aria-labelledby="cleaning-specific" aria-describedby="cleaning-specific-note">
            <span><strong id="cleaning-specific">Отдельные зоны</strong><small id="cleaning-specific-note">Чистка выбранных участков салона</small></span>
          </label>
          <label class="service-choice service-choice--tile">
            <input type="radio" name="scope" value="consultation" aria-labelledby="cleaning-consultation" aria-describedby="cleaning-consultation-note">
            <span><strong id="cleaning-consultation">Оценка мастера</strong><small id="cleaning-consultation-note">Поможем решить, какой объём работ нужен</small></span>
          </label>
        </fieldset>

        <fieldset class="interior-clean-parts service-option-group" aria-describedby="cleaning-parts-note" disabled>
          <legend>Зоны салона</legend>
          <p class="service-settings-note" id="cleaning-parts-note">Доступны при выборе «Отдельные зоны».</p>
          <div class="service-option-grid service-option-grid--pair service-option-grid--zones">
            <label class="service-choice"><input type="checkbox" name="part" value="seats"><span>Сиденья</span></label>
            <label class="service-choice"><input type="checkbox" name="part" value="floor"><span>Пол и коврики</span></label>
            <label class="service-choice"><input type="checkbox" name="part" value="doors"><span>Дверные карты</span></label>
            <label class="service-choice"><input type="checkbox" name="part" value="headliner"><span>Потолок</span></label>
            <label class="service-choice"><input type="checkbox" name="part" value="trunk"><span>Багажник</span></label>
          </div>
        </fieldset>
        <div class="service-settings-footer">
          <p class="service-settings-note">Мастер уточнит стоимость после осмотра салона.</p>
          <button class="button button-primary config-action interior-clean-request" type="submit" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
        </div>
      </form>
    </section>`;export{e as default};
