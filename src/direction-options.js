// Service options from the GlossGurus content map and the service catalogue.
const photoPath = import.meta.env.BASE_URL + 'assets/photos/';
export const directionOptions = {
  protect: {
    description: 'Выберите зону оклейки. Бронирование стёкол можно добавить отдельно.',
    options: [
      {
        id: 'risk-areas', service: 'body-wrap', group: 'coverage', title: 'Зоны риска',
        description: 'Антигравийная плёнка на участки, уязвимые для сколов.',
      },
      {
        id: 'front', service: 'body-wrap', group: 'coverage', title: 'Передняя часть',
        description: 'Оклейка капота и согласованных элементов передней части.',
        photo: photoPath + 'direction-protect.webp',
      },
      {
        id: 'full-body', service: 'body-wrap', group: 'coverage', title: 'Весь кузов',
        description: 'Антигравийная плёнка на весь кузов автомобиля.',
        photo: photoPath + 'gallery-car.webp',
      },
      {
        id: 'glass', service: 'glass-protection', title: 'Бронирование стёкол',
        description: 'Защитная плёнка для лобового стекла или панорамной крыши.',
      },
    ],
  },
  color: {
    description: 'Отметьте, что хотите изменить во внешнем виде автомобиля.',
    options: [
      {
        id: 'color-film', service: 'restyle', title: 'Смена цвета',
        description: 'Подбор оттенка цветной плёнки для кузова.',
      },
      {
        id: 'matte-finish', service: 'restyle', title: 'Матовый финиш',
        description: 'Подбор матовой плёнки для выбранного оттенка.',
        photo: photoPath + 'direction-color.webp',
      },
      {
        id: 'dechrome', service: 'dechrome', title: 'Антихром',
        description: 'Отделка хромированных деталей плёнкой.',
      },
    ],
  },
  shine: {
    description: 'Отметьте нужные работы. Способ полировки подберём по состоянию кузова.',
    options: [
      {
        id: 'polish', service: 'polish', title: 'Полировка кузова',
        description: 'Мягкая или абразивная полировка лакокрасочного покрытия.',
      },
      {
        id: 'wash', service: 'wash', title: 'Детейлинг-мойка',
        description: 'Мойка кузова и очистка колёсных дисков.',
      },
      {
        id: 'ceramic', service: 'polish', title: 'Керамическое покрытие',
        description: 'Керамическая защита лакокрасочного покрытия.',
        photo: photoPath + 'direction-shine.webp',
      },
      {
        id: 'rain-treatment', service: 'care', title: 'Антидождь',
        description: 'Водоотталкивающий состав для автомобильных стёкол.',
        photo: photoPath + 'glass-protection.webp',
      },
    ],
  },
  interior: {
    description: 'Выберите работы по уходу за салоном и защите его поверхностей.',
    options: [
      {
        id: 'deep-clean', service: 'interior-clean', title: 'Химчистка салона',
        description: 'Глубокая очистка обивки и поверхностей интерьера.',
      },
      {
        id: 'ozone', service: 'interior-clean', title: 'Озонирование',
        description: 'Обработка салона для устранения неприятных запахов.',
        photo: photoPath + 'direction-interior.webp',
      },
      {
        id: 'leather-care', service: 'care', title: 'Уход за кожей',
        description: 'Защитный уход за кожаными поверхностями салона.',
      },
      {
        id: 'interior-film', service: 'interior-film', title: 'Оклейка салона',
        description: 'Защитная плёнка для экранов и пластиковых деталей.',
      },
    ],
  },
};
