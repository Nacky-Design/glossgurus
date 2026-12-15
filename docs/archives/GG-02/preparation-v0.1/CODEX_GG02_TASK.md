# Codex task — GG-02 UI Kit v1.0 CANDIDATE

**Роль:** UX/UI + frontend integrator под DIS. Цель — единая живая дизайн-система GlossGurus, не редизайн вслепую.

## Before anything

1. Сначала прочитай `GG02_START_PACKET.md`, `UIKIT_COMPONENT_REGISTRY.md`, `TOKEN_CONFLICT_AUDIT.md`, `INTERFACE_ARCHITECTURE.md`, `GG02_QA_CHECKLIST.md`.
2. Проверь актуальное состояние исходного `Nacky-Design/glossgurus/main`; сравни с зафиксированным baseline `bd71440266995d39f4c0295554b55f18dc5c7304`.
3. Отдельно проверь `webrelevant-dot/glossgurus/main` baseline `59abeb1eb211d9e9a57525033f0dcab63bafe1cd`. При расхождении SHA не вносить молча изменения — обновить аудит.
4. Не вносить изменения в main. Создать отдельную ветку `gg/ui-kit-v1-candidate` и подготовить PR.
5. Первым выдай короткий план файлов и зависимостей; не переходи сразу к массовой замене CSS.

## Main task

A. Превратить существующую `/ui-kit/` из презентационного примера в рабочую библиотеку, которая рендерит **те же** элементы и использует **те же** токены, что и сайт.
B. Нормализовать: body vs display typography, colors, semantic aliases, gutters, radii, motion durations, button variants, tabs, labels, form inputs, pricing table and states.
C. Покрыть примерами компоненты из реестра, с пояснением статусов и source paths.
D. Включить компоненты Антона для tint and coverage как visual samples без переписывания их расчетной логики. Соблюсти миграционную совместимость.
E. Подготовить theme adapter/visual sketch для CarKviz (React + TypeScript), но **не переносить** его функциональность сейчас. Проверить перед решением, какой репозиторий реализует `car.relevant-ai.ru`.
F. Обеспечить mobile-first 320–430 → 1440/1536/1920/2560, минимум 16px для основного UI и touch 44x44. No kicker. Удалять новые ненужные тени/параллельные типографические стили. Motion в духе Hispano Suiza, но функциональный UI без scroll-hijacking.
G. Сохранить существующие URL, страницы услуг, навигацию, фото, SVG и **утвержденный ролик Антона**; никаких новых нейросетевых видео в Hero.

## Output

- `/ui-kit/` с кликабельной витриной всех базовых компонентов и интерактивных шаблонов;
- рефакторинг CSS без дублирования и с объявленными compatible aliases;
- краткий changelog компонентов и что пока не покрыто;
- desktop/mobile screenshots, QA matrix с результатами PASS/FAIL/NOT TESTED;
- PR для review; без автоматического merge.

## Blockers / exceptions

- Конфликт между локальными интерактивами Антона и единым квизом до его ответа — зафиксировать в adapter, не удалять.
- Не утверждать готовность серверного расчета/заявки: текущий quote отправляет черновик через Telegram/почту.
- Не менять цены из каталога и тексты без source verification.
- Не провозглашать GG-02 APPROVED или DIS Stage Exit автоматически.
