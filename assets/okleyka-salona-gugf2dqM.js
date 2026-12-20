const i=`<section class="service-composition service-composition--configurator" id="interior-film-parts" aria-label="Подбор защиты деталей салона">
      <figure class="service-media-preview">
        <div class="interior-film-visual service-media-frame service-media-photo" id="interior-film-visual">
          <div class="interior-film-scene" data-interior-scene="dashboard">
            <img src="/assets/interior-film/dashboard.webp" width="1440" height="810" fetchpriority="high" alt="Салон BMW M4. Экран мультимедиа и центральная консоль">
            <svg viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">
              <rect data-interior-zone="display" x="698" y="140" width="502" height="159" rx="5"></rect>
              <path data-interior-zone="console" fill-rule="evenodd" d="M748 638 Q765 628 815 619 L815 641 Q795 646 762 652 L770 789 Q773 820 798 829 L1118 830 L1107 799 L1097 663 Q1083 638 1056 633 L905 627 L902 613 L1065 614 Q1088 616 1112 633 L1141 851 Q1054 836 942 841 Q835 837 765 859 Q750 828 744 776 Z M902 646 L947 646 L982 800 L941 800 L916 775 L903 706 Z"></path>
            </svg>
          </div>
          <div class="interior-film-scene" data-interior-scene="door" hidden>
            <img src="/assets/interior-film/door.webp" width="1440" height="810" alt="Салон BMW M4. Декоративная вставка на двери">
            <svg viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">
              <path data-interior-zone="door-trim" d="M192 359 Q694 329 1448 321 L1480 321 L1465 366 Q1012 381 199 396 Z"></path>
            </svg>
          </div>
        </div>
        <figcaption class="interior-film-views" role="group" aria-label="Вид салона">
          <button class="service-choice" type="button" data-interior-view="dashboard" aria-pressed="true" aria-controls="interior-film-visual">Панель и консоль</button>
          <button class="service-choice" type="button" data-interior-view="door" aria-pressed="false" aria-controls="interior-film-visual">Дверь</button>
        </figcaption>
      </figure>

      <form class="service-settings" id="interior-film-config" aria-labelledby="interior-film-title" hidden>
        <h2 class="config-title" id="interior-film-title">Какие детали защитить?</h2>
        <fieldset class="service-option-group service-option-grid">
          <legend class="sr-only">Детали салона</legend>
          <label class="service-choice service-choice--tile">
            <input type="checkbox" name="part" value="display" aria-labelledby="interior-film-display" aria-describedby="interior-film-display-note">
            <span><strong id="interior-film-display">Экран мультимедиа</strong><small id="interior-film-display-note">Проверим покрытие дисплея</small></span>
          </label>
          <label class="service-choice service-choice--tile">
            <input type="checkbox" name="part" value="console" aria-labelledby="interior-film-console" aria-describedby="interior-film-console-note">
            <span><strong id="interior-film-console">Центральная консоль</strong><small id="interior-film-console-note">Пластик вокруг селектора и кнопок</small></span>
          </label>
          <label class="service-choice service-choice--tile">
            <input type="checkbox" name="part" value="door-trim" aria-labelledby="interior-film-door" aria-describedby="interior-film-door-note">
            <span><strong id="interior-film-door">Вставки на дверях</strong><small id="interior-film-door-note">Пластиковый декор и накладки</small></span>
          </label>
        </fieldset>
        <label class="service-text-field">
          <span>Другая деталь <small>необязательно</small></span>
          <input type="text" name="other" maxlength="120" placeholder="Например, ручка двери">
        </label>
        <div class="service-settings-footer">
          <p class="service-settings-note">Мастер проверит детали и уточнит стоимость.</p>
          <button class="button button-primary config-action service-selection-request" type="submit" aria-haspopup="dialog" aria-controls="quote"><span>Запросить консультацию</span><span aria-hidden="true">→</span></button>
        </div>
      </form>
    </section>`;export{i as default};
