const n=`<section class="interior-clean" id="cleaning-scope" aria-label="Подбор химчистки">
      <figure class="interior-clean-photo">
        <img src="/assets/photos/interior-clean.webp" width="640" height="603" fetchpriority="high" alt="Экстрактор очищает светлую тканевую обивку автомобильного сиденья">
        <figcaption>Глубокая чистка тканевой обивки</figcaption>
      </figure>

      <form class="interior-clean-config" aria-labelledby="cleaning-title" hidden>
        <h2 class="config-title" id="cleaning-title">Что нужно очистить?</h2>
        <fieldset class="interior-clean-modes">
          <legend class="sr-only">Объём химчистки</legend>
          <label>
            <input type="radio" name="scope" value="whole-interior" aria-labelledby="cleaning-whole" aria-describedby="cleaning-whole-note">
            <span><strong id="cleaning-whole">Весь салон</strong><small id="cleaning-whole-note">Согласуем полный объём после осмотра</small></span>
          </label>
          <label>
            <input type="radio" name="scope" value="specific-parts" aria-labelledby="cleaning-specific" aria-describedby="cleaning-specific-note">
            <span><strong id="cleaning-specific">Отдельные зоны</strong><small id="cleaning-specific-note">Отметьте участки, которым нужна чистка</small></span>
          </label>
          <label>
            <input type="radio" name="scope" value="consultation" aria-labelledby="cleaning-consultation" aria-describedby="cleaning-consultation-note">
            <span><strong id="cleaning-consultation">Оценка мастера</strong><small id="cleaning-consultation-note">Поможем решить, какой объём работ нужен</small></span>
          </label>
        </fieldset>

        <fieldset class="interior-clean-parts" aria-describedby="cleaning-error" disabled hidden>
          <legend>Какие зоны?</legend>
          <label><input type="checkbox" name="part" value="seats"><span>Сиденья</span></label>
          <label><input type="checkbox" name="part" value="floor"><span>Пол и коврики</span></label>
          <label><input type="checkbox" name="part" value="doors"><span>Дверные карты</span></label>
          <label><input type="checkbox" name="part" value="headliner"><span>Потолок</span></label>
          <label><input type="checkbox" name="part" value="trunk"><span>Багажник</span></label>
        </fieldset>
        <p class="interior-clean-error" id="cleaning-error" role="alert" hidden></p>
        <p class="interior-clean-note">Стоимость зависит от автомобиля, материалов и состояния салона.</p>
        <button class="button button-primary config-action interior-clean-request" type="submit" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
      </form>
    </section>`;export{n as default};
