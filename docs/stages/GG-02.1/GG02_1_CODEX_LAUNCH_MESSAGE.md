# Короткий стартовый запрос для Codex — GlossGurus GG-02.1

Открой репозиторий https://github.com/Nacky-Design/glossgurus .

**Единственная точка входа для документации (другая ветка):**
https://github.com/Nacky-Design/glossgurus/blob/docs/gg-architecture/docs/stages/GG-02.1/GG02_1_FINAL_HANDOFF.md

**Единственный актуальный исполнительный prompt:**
https://github.com/Nacky-Design/glossgurus/blob/docs/gg-architecture/docs/stages/GG-02.1/CODEX_GG02_1_CANONICAL_PROMPT.md

Следуй приоритетам источников и стоп-ограничениям из handoff. Сначала сверка текущего main SHA и обязательный Sitemap Preflight v1 **до каких-либо правок кода**, затем только GG-02.1: единый UI Kit production tokens/primitives, пилот 1 CTA/1 selector/1 field и isolated OrderDraft с тестами. Рабочая ветка: \`gg-02/ui-kit-v1\` от актуального main, если не существует. Документацию из \`docs/gg-architecture\` только читать, **не мержить** в feature branch. Не создавать 10 страниц, /podbor/, полноценный CarKviz; не трогать Hero, материалы Антона, реальные цены, backend/AI/CRM. Не использовать неисправленный HTML UX Reference как бизнес-код. Report + QA + ссылки, затем **STOP для моей приёмки**. Main, auto-merge и deploy запрещены.
