const n=`<section class="vinyl" id="vinyl" aria-labelledby="vinyl-title">
      <div class="vinyl-preview">
        <div class="vinyl-frame">
          <img src="/assets/hero/m4-film.jpg" alt="Автомобиль в студии GlossGurus" width="1280" height="720" fetchpriority="high">
          <span class="vinyl-paint" aria-hidden="true"></span>
          <span class="vinyl-reflection" aria-hidden="true"></span>
        </div>
      </div>

      <form class="vinyl-config" aria-labelledby="vinyl-title" hidden>
        <h2 class="config-title" id="vinyl-title">Цвет и&nbsp;финиш</h2>

        <fieldset class="vinyl-colors">
          <legend>Цвет кузова</legend>
          <div class="vinyl-palette">
            <label><input type="radio" name="color" value="#e0e0db"><span>Жемчуг</span></label>
            <label><input type="radio" name="color" value="#4b5056"><span>Графит</span></label>
            <label><input type="radio" name="color" value="#254b43"><span>Хвоя</span></label>
            <label><input type="radio" name="color" value="#4f425c"><span>Слива</span></label>
            <label><input type="radio" name="color" value="#782f44"><span>Бордо</span></label>
            <label><input type="radio" name="color" value="#254765"><span>Индиго</span></label>
            <label class="vinyl-custom-swatch"><input type="radio" name="color" value="custom"><span>Свой оттенок</span></label>
          </div>
          <div class="vinyl-custom" hidden>
            <input type="color" name="custom" value="#ac684f" aria-label="Выбрать свой оттенок" disabled>
            <span data-custom-value></span>
          </div>
        </fieldset>

        <fieldset class="vinyl-finishes">
          <legend>Финиш плёнки</legend>
          <div class="vinyl-finish-options">
            <label><input type="radio" name="finish" value="gloss"><span>Глянец</span></label>
            <label><input type="radio" name="finish" value="satin"><span>Сатин</span></label>
            <label><input type="radio" name="finish" value="matte"><span>Мат</span></label>
          </div>
        </fieldset>

        <fieldset class="vinyl-scope">
          <legend>Что оклеить?</legend>
          <div class="vinyl-options">
            <label><input type="radio" name="coverage" value="full-body"><span>Весь кузов</span></label>
            <label><input type="radio" name="coverage" value="particular-parts"><span>Отдельные детали</span></label>
            <label><input type="radio" name="coverage" value="" checked><span>Уточню с мастером</span></label>
          </div>
          <label class="vinyl-parts" hidden>Какие детали?
            <input type="text" name="parts" maxlength="160" placeholder="Например, крыша и корпуса зеркал">
          </label>
        </fieldset>
        <div class="vinyl-dechrome">
          <div>
            <label class="vinyl-extra"><input type="checkbox" name="dechrome"><span>Добавить антихром к расчёту</span></label>
            <p class="vinyl-dechrome-state" hidden></p>
          </div>
          <a class="vinyl-dechrome-link" href="%BASE_URL%uslugi/antihrom/?from=vinyl#dechrome-config"><span>Выбрать детали антихрома</span><span aria-hidden="true">→</span></a>
        </div>

        <p class="sr-only vinyl-result" aria-live="polite"></p>
        <div class="vinyl-actions">
          <button type="submit" class="button button-primary config-action vinyl-quote" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
          <button type="button" class="vinyl-reset" disabled>Сбросить</button>
        </div>
      </form>
    </section>`;export{n as default};
