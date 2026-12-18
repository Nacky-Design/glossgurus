const e=`<section class="service-composition service-composition--configurator" id="dechrome-config" aria-label="Подбор антихрома">
      <figure class="service-media-preview service-media-frame service-media-photo">
        <img src="/assets/photos/dechrome.webp" width="621" height="621" fetchpriority="high" alt="Мастер укладывает чёрную плёнку на окантовку боковых стёкол">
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

        <fieldset class="dechrome-parts service-option-group service-option-grid service-option-grid--pair" aria-describedby="dechrome-error" hidden disabled>
          <legend>Что оформить в чёрном цвете?</legend>
          <label class="service-choice service-choice--row"><input type="checkbox" name="parts" value="window-trim"><span>Окантовка стёкол</span></label>
          <label class="service-choice service-choice--row"><input type="checkbox" name="parts" value="door-trim"><span>Молдинги дверей</span></label>
          <label class="service-choice service-choice--row"><input type="checkbox" name="parts" value="grille"><span>Декор решётки</span></label>
          <label class="service-choice service-choice--row"><input type="checkbox" name="parts" value="badges"><span>Эмблемы и шильдики</span></label>
        </fieldset>
        <p class="dechrome-error service-settings-error" id="dechrome-error" role="alert" hidden></p>

        <fieldset class="service-option-group">
          <legend>Финиш</legend>
          <div class="dechrome-finishes service-option-grid">
            <label class="service-choice"><input type="radio" name="finish" value="" checked><span>Помогите подобрать</span></label>
            <label class="service-choice"><input type="radio" name="finish" value="gloss"><span>Глянец</span></label>
            <label class="service-choice"><input type="radio" name="finish" value="satin"><span>Сатин</span></label>
            <label class="service-choice"><input type="radio" name="finish" value="matte"><span>Мат</span></label>
          </div>
        </fieldset>

        <p class="service-settings-note">Мастер проверит, какие детали можно оклеить на вашем автомобиле, и рассчитает стоимость.</p>
        <button class="button button-primary config-action dechrome-quote" type="submit"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
        <div class="dechrome-actions">
          <a class="dechrome-return" href="%BASE_URL%uslugi/izmenenie-vneshnego-vida/#vinyl" hidden>Вернуться к виниловой оклейке</a>
          <button class="dechrome-remove" type="button" hidden>Убрать антихром из расчёта</button>
        </div>
      </form>
    </section>`;export{e as default};
