# Схемы параметров десяти модулей (UX-domain типы, НЕ production-код)

**Важно:** список типов определяет, что интерфейсу разрешено сохранять как выбор. Реальная коммерческая доступность, цены и физическая совместимость не подтверждаются самим перечислением полей.

```ts
// Продуктовые типы; техническая реализация/валидация позднее.
type TintShade = 'clear'|'70'|'50'|'35'|'20'|'5';
type OptionalMaterial = { materialId?: string; brand?: 'ASWF'|'LLumar'|'unspecified';
                          source: 'confirmed-catalog'|'needs-consultation' };
type BodyWrapOptions = { variant: 'hood'|'risk-areas'|'full-body'|'consultation';
                         partsOverride?: never; material?: OptionalMaterial };
type RestyleOptions = { finish: 'gloss'|'satin'|'matte';
  colorIntent: { kind:'catalog-material'; materialId:string } |
               { kind:'reference-hex'; hex:string } |
               { kind:'consultation'; description?:string };
  coverage: 'full-body'|'particular-parts'|'consultation';
  parts?: string[]; photoRef?: string }; // colorIntent не гарантирует SKU
// «Без плёнки» = no commercial tint selection, не услуга нулевой стоимости.
type TintOptions = { front: { shade:TintShade; film?:OptionalMaterial };
  rear: { shade:TintShade; film?:OptionalMaterial } };
type GlassProtectionOptions = { parts:string[]; material?:OptionalMaterial;
  consultation?:boolean };
type WashOptions = { confirmedPackageId?:string; needConsultation?:boolean };
type InteriorCleanOptions = { scope:'whole-interior'|'specific-parts'|'consultation';
  parts?:string[]; materialHint?:string };
type PolishOptions = { goal:'restore-shine'|'defect-correction'|'consultation';
  optionalCeramicProcedureId?:string };
type InteriorFilmOptions = { parts:string[]; needCompatibilityCheck:boolean };
type DechromeOptions = { mode:'full'|'selected-parts'|'consultation';
  parts:string[]; finish?:string };
type CareOptions = { procedures:string[]; needConsultation?:boolean };
type ServiceSpecificOptions =
 | { serviceId:'body-wrap'; config:BodyWrapOptions }
 | { serviceId:'restyle'; config:RestyleOptions }
 | { serviceId:'tint'; config:TintOptions }
 | { serviceId:'glass-protection'; config:GlassProtectionOptions }
 | { serviceId:'wash'; config:WashOptions }
 | { serviceId:'interior-clean'; config:InteriorCleanOptions }
 | { serviceId:'polish'; config:PolishOptions }
 | { serviceId:'interior-film'; config:InteriorFilmOptions }
 | { serviceId:'dechrome'; config:DechromeOptions }
 | { serviceId:'care'; config:CareOptions };
```

## Правила валидации и сериализации

1. Проверять `serviceId` по whitelist из десяти, не принимать произвольный объект `fields` без type guard.
2. `body-wrap`: только один пакет из коммерчески существующих либо консультация; его детали получаем из единого реестра пакетов, не вводим руками.
3. `tint`: с `clear` не создаётся отдельная тарифицируемая зона. Если обе зоны clear, нельзя создавать платный tint item. Параметры `view`, `day/evening`, `split` отдельно от `TintOptions`.
4. `restyle`: `reference-hex` без подтверждённого SKU даёт запрос на подбор аналога и manual price. Фотография не обязательна для коммерческого запроса.
5. `dechrome`: `mode=full` требует подтверждённого пакета; пустые parts не означают full. При редактировании mode явно меняется, а не мержится молча.
6. `wash`: `confirmedPackageId` существует только если состав и условия действительно подписаны студией; иначе `needConsultation=true`.
7. `care`: процедура не должна быть выдумана из названия категории; использовать только подтверждённый справочник.
8. `interior-film` и `glass-protection`: при сомнительной совместимости `needs-review`, не утверждать доступность по произвольной модели авто.
9. `ServiceSpecificOptions` никогда не содержит preview UI preferences, image base64, телефон, имя, id внешнего AI result или произвольный HTML.
10. Если backend/шаблон не понимает схему версии v0.3 — не сериализовать «как получится»: требовать миграцию/валидацию.
