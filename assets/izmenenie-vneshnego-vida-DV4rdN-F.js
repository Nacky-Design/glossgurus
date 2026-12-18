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
        <h2 class="config-title" id="vinyl-title">Настройте образ</h2>

        <fieldset class="vinyl-colors service-option-group">
          <legend>Цвет кузова</legend>
          <div class="vinyl-palette service-option-grid">
            <label class="service-choice"><input type="radio" name="color" value="#e0e0db"><span>Жемчуг</span></label>
            <label class="service-choice"><input type="radio" name="color" value="#4b5056"><span>Графит</span></label>
            <label class="service-choice"><input type="radio" name="color" value="#254b43"><span>Хаки</span></label>
            <label class="service-choice"><input type="radio" name="color" value="#4f425c"><span>Слива</span></label>
            <label class="service-choice"><input type="radio" name="color" value="#782f44"><span>Бордо</span></label>
            <label class="service-choice"><input type="radio" name="color" value="#254765"><span>Индиго</span></label>
          </div>
        </fieldset>

        <fieldset class="vinyl-finishes service-option-group">
          <legend>Поверхность плёнки</legend>
          <div class="vinyl-finish-options service-option-grid">
            <label class="service-choice">
              <input type="radio" name="finish" value="gloss"><span>Глянец</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M10 3c.6 3 2 4.4 5 5-3 .6-4.4 2-5 5-.6-3-2-4.4-5-5 3-.6 4.4-2 5-5Zm8 10c.4 2 1.5 3.1 3.5 3.5-2 .4-3.1 1.5-3.5 3.5-.4-2-1.5-3.1-3.5-3.5 2-.4 3.1-1.5 3.5-3.5ZM5.5 15c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3Z"/></svg>
            </label>
            <label class="service-choice">
              <input type="radio" name="finish" value="satin"><span>Сатин</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M2 6c2.5-4 4.1 4 6.7 0s4.2 4 6.7 0 4.2 4 6.6 0M2 12c2.5-4 4.1 4 6.7 0s4.2 4 6.7 0 4.2 4 6.6 0M2 18c2.5-4 4.1 4 6.7 0s4.2 4 6.7 0 4.2 4 6.6 0"/></svg>
            </label>
            <label class="service-choice">
              <input type="radio" name="finish" value="matte"><span>Мат</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></svg>
            </label>
          </div>
        </fieldset>
        <fieldset class="vinyl-scope service-option-group">
          <legend>Объём оклейки</legend>
          <div class="service-option-grid service-option-grid--scope">
            <label class="service-choice"><input type="radio" name="coverage" value="full-body"><span>Весь кузов</span></label>
            <label class="service-choice"><input type="radio" name="coverage" value="particular-parts"><span>Отдельные детали</span></label>
            <label class="service-choice"><input type="radio" name="coverage" value="" checked><span>Уточнить с мастером</span></label>
          </div>
          <label class="vinyl-parts service-text-field" hidden>Какие детали?
            <input type="text" name="parts" maxlength="160" placeholder="Например, крыша и корпуса зеркал">
          </label>
        </fieldset>
        <div class="vinyl-dechrome service-extras">
          <label class="service-addon">
            <input type="checkbox" name="dechrome">
            <svg class="service-addon-mark" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3 3 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span>Добавить антихром к расчёту</span>
          </label>
        </div>

        <div class="vinyl-actions service-action-bar">
          <button type="submit" class="button button-primary config-action vinyl-quote" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
          <button type="button" class="vinyl-reset" disabled>Сбросить</button>
        </div>
      </form>
    </section>`;export{e as default};
