const n=`<section class="vinyl" id="vinyl" aria-labelledby="vinyl-title">
      <div class="vinyl-preview">
        <figure class="vinyl-demo">
          <div class="vinyl-frame">
            <img src="/assets/hero/m4-film.jpg" alt="Белый BMW M4 в студии GlossGurus" width="1280" height="720" fetchpriority="high">
            <span class="vinyl-paint" aria-hidden="true"></span>
          </div>
          <figcaption>
            <span>Демонстрация на BMW M4</span>
            <button class="vinyl-original" type="button" aria-pressed="false" disabled hidden>Исходный цвет</button>
          </figcaption>
        </figure>
        <details class="vinyl-reference" hidden>
          <summary>Посмотреть рядом своё фото</summary>
          <label class="button button-outline photo-upload">
            <input class="sr-only" type="file" id="vinyl-photo" accept="image/jpeg,image/png,image/webp" aria-describedby="vinyl-photo-help">
            <span aria-hidden="true">＋</span><span class="vinyl-photo-label">Добавить фото</span>
          </label>
          <p id="vinyl-photo-help">JPG, PNG или WebP до 15 МБ. Фото видно только в этой вкладке.</p>
          <p class="vinyl-photo-message" role="status"></p>
          <img class="vinyl-photo" alt="Ваш автомобиль для сравнения с демонстрацией" hidden>
          <button type="button" class="button button-outline vinyl-remove-photo" hidden>Убрать фото</button>
        </details>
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
          </div>
          <div class="vinyl-custom">
            <label><input type="radio" name="color" value="custom"><span>Свой оттенок</span></label>
            <input type="color" name="custom" value="#ac684f" aria-label="Выбрать свой оттенок" disabled>
            <span data-custom-value hidden></span>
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

        <div class="vinyl-scope">
          <label for="vinyl-coverage">Объём оклейки</label>
          <select class="vinyl-select" id="vinyl-coverage" name="coverage">
            <option value="">Помогите подобрать объём</option>
            <option value="full-body">Весь кузов</option>
            <option value="particular-parts">Отдельные детали</option>
          </select>
          <label class="vinyl-parts" hidden>Какие детали?
            <input type="text" name="parts" maxlength="160" placeholder="Например, крыша и корпуса зеркал">
          </label>
          <div class="vinyl-dechrome">
            <div>
              <label class="vinyl-extra"><input type="checkbox" name="dechrome"><span>Обсудить антихром</span></label>
              <p class="vinyl-dechrome-state" hidden></p>
            </div>
            <a class="vinyl-dechrome-link" href="%BASE_URL%uslugi/antihrom/?from=vinyl#dechrome-config" aria-label="Настроить антихром"><span>Настроить</span><span aria-hidden="true">→</span></a>
          </div>
        </div>

        <div class="vinyl-result" aria-live="polite"><span class="vinyl-sample" aria-hidden="true"></span><p>Цвет и финиш можно сверить на образцах в студии.</p></div>
        <div class="vinyl-actions">
          <button type="submit" class="button button-primary config-action vinyl-quote" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
          <button type="button" class="vinyl-reset" disabled>Сбросить</button>
        </div>
      </form>
    </section>`;export{n as default};
