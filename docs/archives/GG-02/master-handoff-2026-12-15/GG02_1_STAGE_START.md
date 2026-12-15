# GG-02.1 — Stage Start Packet v1.0
**Назначение:** внедрить в `Nacky-Design/glossgurus` общую дизайн-систему **в отдельной ветке**, сначала на ограниченных реальных компонентах. Это подэтап GG-02, НЕ массовое объединение Антона и не разработка AI backend.

## Входы
- `09_Live_Kit_Candidate/` — рабочая HTML-витрина с токенами/состояниями, статус CANDIDATE.
- `03_Design_System/DESIGN_CONTRACT_MASTER.md` — требования.
- `04_Engineering/VERIFIED_SOURCE_BASELINES.md` — baseline SHA.
- `02_UX_and_Product/GG_UX_01_UNIFIED_CONFIGURATOR.md` — интерфейсный контракт будущих шагов.
- `07_Archive/GG02_Preparation/` и `07_Archive/GG01/` — исходный аудит.

## Разрешено
1. Создать ветку `gg-02/ui-kit-v1` от SHA Nacky main. Не править main.
2. Составить матрицу class/token: `.button`, `.button-dark`, `.button-outline`, `.gg-btn`, links/fields/tabs; не переименовывать всё без учёта зависимостей.
3. Настроить Unbounded Variable + Inter Variable через project package, токены и безопасные алиасы.
4. Создать реальный `/ui-kit/`, где образцы используют production CSS/JS.
5. На первой итерации заменить 1 основной CTA, 1 выбор услуги и 1 поле (затем лог проверки) — без изменения их поведения.
6. Документировать keyboard/focus/hover/disabled/reduced-motion, screenshots at 375/1440/1920, 320/390/430 smoke.
7. Оформить PR и отчёт.

## Запрещено
- Сразу переписывать весь сайт, внедрять CarKviz, переносить шаблоны и видео Антона или менять Hero-медиа;
- добавлять кикеры/новые шрифты/новые цвета вне token manifest;
- отключать/удалять текущую форму, навигацию и галерею;
- менять тарифы, контакты, copy без одобрения;
- объявлять успех без браузерного QA.

## Criteria for checkpoint
- Token → component → реальная страница и kit связаны одними исходниками.
- Unbounded в крупных заголовках, Inter в UI; 4px rhythm; правильный Logo.svg.
- Компоненты имеют необходимые состояния, accessible focus и touch target 44px+.
- Ни одно основное действие не сломано на 320/375/390/430 и 1440/1920.
- Hero, секции и существующая форма работают как до этапа.
- PR + matrix + скриншоты + список открытых вопросов. **STOP / запросить пользовательскую приёмку**, не мержить автоматически.
