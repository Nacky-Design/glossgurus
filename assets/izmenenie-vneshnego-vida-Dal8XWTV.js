const e=`<section class="vinyl service-composition service-composition--configurator" id="vinyl" aria-labelledby="vinyl-title">
      <figure class="vinyl-preview service-media-preview" id="vinyl-preview">
        <div class="vinyl-frame service-media-frame">
          <img src="/assets/hero/m4-film.jpg" alt="Автомобиль в студии GlossGurus" width="1280" height="720" fetchpriority="high">
        </div>
        <figcaption class="service-media-caption" hidden>
          <span class="vinyl-result" hidden></span>
          <span class="vinyl-preview-status" role="status" hidden></span>
        </figcaption>
      </figure>

      <form class="vinyl-config service-settings" aria-labelledby="vinyl-title" hidden>
        <h2 class="config-title" id="vinyl-title">Цвет и&nbsp;финиш</h2>

        <fieldset class="vinyl-colors service-option-group">
          <legend>Цвет кузова</legend>
          <div class="vinyl-palette service-option-grid">
            <label class="service-choice"><input type="radio" name="color" value="#e0e0db"><span>Жемчуг</span></label>
            <label class="service-choice"><input type="radio" name="color" value="#4b5056"><span>Графит</span></label>
            <label class="service-choice"><input type="radio" name="color" value="#254b43"><span>Хвоя</span></label>
            <label class="service-choice"><input type="radio" name="color" value="#4f425c"><span>Слива</span></label>
            <label class="service-choice"><input type="radio" name="color" value="#782f44"><span>Бордо</span></label>
            <label class="service-choice"><input type="radio" name="color" value="#254765"><span>Индиго</span></label>
          </div>
          <label class="service-choice vinyl-custom-swatch"><input type="radio" name="color" value="custom"><span>Свой оттенок</span></label>
          <div class="vinyl-custom" hidden>
            <input type="color" name="custom" value="#ac684f" aria-label="Выбрать свой оттенок" disabled>
            <span data-custom-value></span>
            <span class="vinyl-custom-note">Фото для своего оттенка нет.</span>
          </div>
        </fieldset>

        <fieldset class="vinyl-finishes service-option-group">
          <legend>Финиш плёнки</legend>
          <div class="vinyl-finish-options service-option-grid">
            <label class="service-choice">
              <input type="radio" name="finish" value="gloss"><span>Глянец</span>
              <svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><rect x="2" y="3" width="28" height="18" rx="2"/><path d="m9 17 9-10m0 10 8-9"/></svg>
            </label>
            <label class="service-choice">
              <input type="radio" name="finish" value="satin"><span>Сатин</span>
              <svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><rect x="2" y="3" width="28" height="18" rx="2"/><path d="m10 16 6-7m2 6 5-6"/></svg>
            </label>
            <label class="service-choice">
              <input type="radio" name="finish" value="matte"><span>Мат</span>
              <svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><rect x="2" y="3" width="28" height="18" rx="2"/><path d="m10 14 2-2m3 2 2-2m3 2 2-2"/></svg>
            </label>
          </div>
        </fieldset>
        <a class="text-link vinyl-preview-link" href="#vinyl-preview" hidden>Посмотреть фото <span aria-hidden="true">↑</span></a>

        <fieldset class="vinyl-scope service-option-group">
          <legend>Что оклеить?</legend>
          <div class="vinyl-options service-option-grid">
            <label class="service-choice"><input type="radio" name="coverage" value="full-body"><span>Весь кузов</span></label>
            <label class="service-choice"><input type="radio" name="coverage" value="particular-parts"><span>Отдельные детали</span></label>
            <label class="service-choice"><input type="radio" name="coverage" value="" checked><span>Уточнить с мастером</span></label>
          </div>
          <label class="vinyl-parts" hidden>Какие детали?
            <input type="text" name="parts" maxlength="160" placeholder="Например, крыша и корпуса зеркал">
          </label>
        </fieldset>
        <div class="vinyl-dechrome service-extras">
          <div>
            <label class="vinyl-extra"><input type="checkbox" name="dechrome"><span>Добавить антихром к расчёту</span></label>
            <p class="vinyl-dechrome-state" hidden></p>
          </div>
          <a class="vinyl-dechrome-link" href="%BASE_URL%uslugi/antihrom/?from=vinyl#dechrome-config"><span>Выбрать детали антихрома</span><span aria-hidden="true">→</span></a>
        </div>

        <div class="vinyl-actions service-action-bar">
          <button type="submit" class="button button-primary config-action vinyl-quote" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
          <button type="button" class="vinyl-reset" disabled>Сбросить</button>
        </div>
      </form>
    </section>`;export{e as default};
