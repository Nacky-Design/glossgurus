const e=`<section class="service-composition service-composition--configurator" id="dechrome-config" aria-label="Подбор антихрома">
      <figure class="service-media-preview service-media-frame service-media-photo" data-service-car-preview>
        <img src="/assets/car-zones/front.webp" width="1280" height="720" fetchpriority="high" alt="Зелёная BMW M4">
      </figure>

      <form class="dechrome-config service-settings" aria-labelledby="dechrome-title" hidden>
        <h2 class="config-title" id="dechrome-title">Выберите детали</h2>
        <p class="dechrome-saved" role="status" hidden></p>

        <fieldset class="service-option-group">
          <legend>Объём работ</legend>
          <div class="service-option-grid service-option-grid--scope">
            <label class="service-choice"><input type="radio" name="mode" value="selected-parts"><span>Отдельные детали</span></label>
            <label class="service-choice"><input type="radio" name="mode" value="all-trim-quote"><span>Вся хромированная отделка</span></label>
            <label class="service-choice"><input type="radio" name="mode" value="consultation"><span>Помощь с выбором</span></label>
          </div>
        </fieldset>

        <fieldset class="dechrome-parts service-option-group" aria-describedby="dechrome-parts-note" disabled>
          <legend>Что оформить в чёрном цвете?</legend>
          <p class="service-settings-note" id="dechrome-parts-note">Доступны при выборе «Отдельные детали».</p>
          <div class="service-option-grid service-option-grid--pair">
            <label class="service-choice"><input type="checkbox" name="parts" value="window-trim"><span>Окантовка стёкол</span></label>
            <label class="service-choice"><input type="checkbox" name="parts" value="door-trim"><span>Молдинги дверей</span></label>
            <label class="service-choice"><input type="checkbox" name="parts" value="grille"><span>Декор решётки</span></label>
            <label class="service-choice"><input type="checkbox" name="parts" value="badges"><span>Эмблемы и шильдики</span></label>
          </div>
        </fieldset>

        <fieldset class="service-option-group">
          <legend>Финиш</legend>
          <div class="dechrome-finishes service-option-grid">
            <label class="service-choice"><input type="radio" name="finish" value="" checked><span>Уточнить с мастером</span></label>
            <label class="service-choice"><input type="radio" name="finish" value="gloss"><span>Глянец</span></label>
            <label class="service-choice"><input type="radio" name="finish" value="satin"><span>Сатин</span></label>
            <label class="service-choice"><input type="radio" name="finish" value="matte"><span>Мат</span></label>
          </div>
        </fieldset>

        <div class="service-settings-footer">
          <p class="service-settings-note">Мастер проверит, какие детали можно оклеить на вашем автомобиле, и рассчитает стоимость.</p>
          <p class="dechrome-error service-settings-error" role="alert" hidden></p>
          <button class="button button-primary config-action dechrome-quote" type="submit" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
          <button class="dechrome-remove service-settings-secondary" type="button" hidden>Убрать антихром из расчёта</button>
        </div>
      </form>
    </section>`;export{e as default};
