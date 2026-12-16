const i=`<section class="service-selection" id="interior-film-parts" aria-label="Подбор защиты деталей салона">
      <figure class="service-selection-photo">
        <img src="/assets/photos/interior-film.webp" width="640" height="603" fetchpriority="high" alt="Мастер укладывает прозрачную плёнку на глянцевый пластик центральной консоли">
        <figcaption>Защитная плёнка на центральной консоли</figcaption>
      </figure>

      <form class="service-selection-form" id="interior-film-config" aria-labelledby="interior-film-title" hidden>
        <h2 class="config-title" id="interior-film-title">Какие детали защитить?</h2>
        <fieldset class="service-selection-options">
          <legend class="sr-only">Детали салона</legend>
          <label>
            <input type="checkbox" name="part" value="display" aria-labelledby="interior-film-display" aria-describedby="interior-film-display-note">
            <span><strong id="interior-film-display">Экран мультимедиа</strong><small id="interior-film-display-note">Проверим покрытие дисплея</small></span>
          </label>
          <label>
            <input type="checkbox" name="part" value="console" aria-labelledby="interior-film-console" aria-describedby="interior-film-console-note">
            <span><strong id="interior-film-console">Центральная консоль</strong><small id="interior-film-console-note">Пластик вокруг селектора и кнопок</small></span>
          </label>
          <label>
            <input type="checkbox" name="part" value="door-trim" aria-labelledby="interior-film-door" aria-describedby="interior-film-door-note">
            <span><strong id="interior-film-door">Вставки на дверях</strong><small id="interior-film-door-note">Пластиковый декор и накладки</small></span>
          </label>
        </fieldset>
        <label class="interior-film-other">
          <span>Другая деталь <small>необязательно</small></span>
          <input type="text" name="other" maxlength="120" placeholder="Например, накладка приборной панели">
        </label>
        <p class="service-selection-note">Мастер проверит материал и форму деталей на вашей модели, затем уточнит стоимость.</p>
        <button class="button button-primary config-action service-selection-request" type="submit" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
      </form>
    </section>`;export{i as default};
