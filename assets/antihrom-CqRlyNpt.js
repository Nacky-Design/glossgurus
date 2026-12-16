const e=`<section class="dechrome" id="dechrome-config" aria-label="Подбор антихрома">
      <figure class="dechrome-photo">
        <img src="/assets/photos/dechrome.webp" width="621" height="621" fetchpriority="high" alt="Мастер укладывает чёрную плёнку на окантовку боковых стёкол">
        <figcaption>Чёрная окантовка боковых стёкол</figcaption>
      </figure>

      <form class="dechrome-config" aria-labelledby="dechrome-title" hidden>
        <h2 class="config-title" id="dechrome-title">Выберите детали</h2>
        <p class="dechrome-saved" role="status" hidden></p>

        <fieldset class="dechrome-modes">
          <legend>Объём работ</legend>
          <label><input type="radio" name="mode" value="selected-parts"><span>Отдельные детали</span></label>
          <label><input type="radio" name="mode" value="all-trim-quote"><span>Вся хромированная отделка</span></label>
          <label><input type="radio" name="mode" value="consultation"><span>Помощь с выбором</span></label>
        </fieldset>

        <fieldset class="dechrome-parts" aria-describedby="dechrome-error" hidden disabled>
          <legend>Что оформить в чёрном цвете?</legend>
          <label><input type="checkbox" name="parts" value="window-trim"><span>Окантовка стёкол</span></label>
          <label><input type="checkbox" name="parts" value="door-trim"><span>Молдинги дверей</span></label>
          <label><input type="checkbox" name="parts" value="grille"><span>Декор решётки</span></label>
          <label><input type="checkbox" name="parts" value="badges"><span>Эмблемы и шильдики</span></label>
        </fieldset>
        <p class="dechrome-error" id="dechrome-error" role="alert" hidden></p>

        <div class="dechrome-finish">
          <label for="dechrome-finish">Финиш</label>
          <select id="dechrome-finish" name="finish">
            <option value="">Помогите подобрать</option>
            <option value="gloss">Глянец</option>
            <option value="satin">Сатин</option>
            <option value="matte">Мат</option>
          </select>
        </div>

        <p class="dechrome-note">Мастер проверит, какие детали можно оклеить на вашем автомобиле, и рассчитает стоимость.</p>
        <button class="button button-primary config-action dechrome-quote" type="submit"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
        <div class="dechrome-actions">
          <a class="dechrome-return" href="%BASE_URL%uslugi/izmenenie-vneshnego-vida/#vinyl" hidden>Вернуться к виниловой оклейке</a>
          <button class="dechrome-remove" type="button" hidden>Убрать антихром из расчёта</button>
        </div>
      </form>
    </section>`;export{e as default};
