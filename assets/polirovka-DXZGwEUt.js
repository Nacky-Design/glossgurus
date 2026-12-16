const e=`<section class="service-selection" id="polish-goal" aria-label="Подбор полировки кузова">
      <figure class="service-selection-photo">
        <img src="/assets/photos/polish.webp" width="640" height="603" fetchpriority="high" alt="Мастер полирует серое крыло автомобиля машинкой в студии">
        <figcaption>Полировка лакокрасочного покрытия</figcaption>
      </figure>

      <form class="service-selection-form" id="polish-config" aria-labelledby="polish-title" hidden>
        <h2 class="config-title" id="polish-title">Какой результат нужен?</h2>
        <fieldset class="service-selection-options">
          <legend class="sr-only">Цель полировки</legend>
          <label>
            <input type="radio" name="goal" value="restore-shine" aria-labelledby="polish-shine" aria-describedby="polish-shine-note">
            <span><strong id="polish-shine">Вернуть блеск</strong><small id="polish-shine-note">Если покрытие потускнело</small></span>
          </label>
          <label>
            <input type="radio" name="goal" value="defect-correction" aria-labelledby="polish-defects" aria-describedby="polish-defects-note">
            <span><strong id="polish-defects">Оценить царапины</strong><small id="polish-defects-note">Мастер проверит, какие дефекты можно убрать</small></span>
          </label>
          <label>
            <input type="radio" name="goal" value="consultation" aria-labelledby="polish-consultation" aria-describedby="polish-consultation-note">
            <span><strong id="polish-consultation">Посоветоваться с мастером</strong><small id="polish-consultation-note">Поможем выбрать работы после осмотра кузова</small></span>
          </label>
        </fieldset>
        <label class="polish-extra">
          <input type="checkbox" name="ceramic">
          <span>Обсудить керамическое покрытие</span>
        </label>
        <p class="service-selection-note">Мастер согласует объём работ и стоимость с учётом состояния кузова.</p>
        <button class="button button-primary config-action service-selection-request" type="submit" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
      </form>
    </section>`;export{e as default};
