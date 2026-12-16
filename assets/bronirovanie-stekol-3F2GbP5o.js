const s=`<section class="service-selection" id="glass-zones" aria-label="Подбор защиты стёкол и фар">
      <figure class="glass-photo service-selection-photo">
        <img src="/assets/photos/glass-protection.webp" width="762" height="506" fetchpriority="high" alt="Прозрачная защитная плёнка на лобовом стекле во время установки">
        <figcaption>Установка прозрачной плёнки на лобовое стекло</figcaption>
      </figure>

      <form class="glass-config service-selection-form" aria-labelledby="glass-title" hidden>
        <h2 class="config-title" id="glass-title">Что защитить?</h2>
        <fieldset class="glass-options service-selection-options">
          <legend class="sr-only">Зоны защиты</legend>
          <label>
            <input type="checkbox" name="zone" value="windshield" aria-labelledby="glass-windshield" aria-describedby="glass-windshield-note">
            <span><strong id="glass-windshield">Лобовое стекло</strong><small id="glass-windshield-note">Подбор плёнки с учётом состояния стекла</small></span>
          </label>
          <label>
            <input type="checkbox" name="zone" value="panorama" aria-labelledby="glass-panorama" aria-describedby="glass-panorama-note">
            <span><strong id="glass-panorama">Панорамная крыша</strong><small id="glass-panorama-note">Проверка совместимости плёнки с панорамой</small></span>
          </label>
          <label>
            <input type="checkbox" name="zone" value="headlights" aria-labelledby="glass-headlights" aria-describedby="glass-headlights-note">
            <span><strong id="glass-headlights">Фары</strong><small id="glass-headlights-note">Защита наружной поверхности оптики</small></span>
          </label>
        </fieldset>
        <div class="glass-package" hidden>
          <p class="glass-package-name" aria-live="polite"></p>
          <a href="%BASE_URL%uslugi/okleyka-kuzova/#coverage">Изменить пакет</a>
          <button type="button" class="glass-remove">Убрать пакет</button>
        </div>
        <p class="sr-only glass-status" role="status"></p>
        <p class="glass-error" role="alert" hidden></p>
        <p class="service-selection-note">Стоимость зависит от автомобиля, материала и площади оклейки.</p>
        <button class="button button-primary config-action glass-request service-selection-request" type="submit" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
      </form>
    </section>`;export{s as default};
