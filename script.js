const centers = [
  {
    id: "moscow",
    city: "Москва",
    label: "УЦ ТЕХНОНИКОЛЬ Москва",
    address: "Проспект Мира 119, стр. 320, ВДНХ, Техноград, пав. Урбан",
    leader: "Родивилов Сергей",
    contacts: "+7 916 199-34-64, rodivilov@tn.ru",
  },
  {
    id: "spb",
    city: "Санкт-Петербург",
    label: "УЦ ТЕХНОНИКОЛЬ Санкт-Петербург",
    address: "пр. Обуховской Обороны, д. 76, Лит. М",
    leader: "Михайлов Андрей",
    contacts: "+7 981 790-09-19, mikhaylov.a@tn.ru",
  },
  {
    id: "ryazan",
    city: "Рязань",
    label: "УЦ ТЕХНОНИКОЛЬ Рязань",
    address: "Восточный промузел, 21, Завод ТЕХНО",
    leader: "Блинова Полина",
    contacts: "+7 915 617-60-31, nosova.pi@tn.ru",
  },
  {
    id: "krasnodar",
    city: "Краснодар",
    label: "УЦ ТЕХНОНИКОЛЬ Краснодар",
    address: "ул. Калинина, 13",
    leader: "Агаджанов Артур",
    contacts: "+7 918 310-41-58, agadzhanov@tn.ru",
  },
  {
    id: "kazan",
    city: "Казань",
    label: "УЦ ТЕХНОНИКОЛЬ Казань",
    address: "ул. Халезова, 26В",
    leader: "Садыков Дамир",
    contacts: "+7 917 288-84-21, Sadykov@tn.ru",
  },
  {
    id: "ufa",
    city: "Уфа",
    label: "УЦ ТЕХНОНИКОЛЬ Уфа",
    address: "ул. Менделеева, 195",
    leader: "Ахметшин Ильнур",
    contacts: "Контакты уточняйте при записи",
  },
  {
    id: "nnov",
    city: "Нижний Новгород",
    label: "УЦ ТЕХНОНИКОЛЬ Нижний Новгород",
    address: "ул. Гоголя, 1а, 6-й корпус ННГАСУ",
    leader: "Сурков Иван",
    contacts: "+7 908 759-52-71",
  },
  {
    id: "ekb",
    city: "Екатеринбург",
    label: "УЦ ТЕХНОНИКОЛЬ Екатеринбург",
    address: "ул. Первомайская, 73",
    leader: "Панчайкин Александр",
    contacts: "+7 912 227-70-37, Ekts66@mail.ru",
  },
  {
    id: "nsk",
    city: "Новосибирск",
    label: "УЦ ТЕХНОНИКОЛЬ Новосибирск",
    address: "ул. Тургенева, 159А",
    leader: "Атконов Дмитрий",
    contacts: "+7 913 316-78-01, atkonov@tn.ru",
  },
  {
    id: "habarovsk",
    city: "Хабаровск",
    label: "УЦ ТЕХНОНИКОЛЬ Хабаровск",
    address: "проспект 60 лет Октября, 8, территория завода Базалит-ДВ",
    leader: "Кузьменко Валерий",
    contacts: "+7 914 419-50-76, kuzmenko@tn.ru",
  },
  {
    id: "chelny",
    city: "Набережные Челны",
    label: "УЦ ТЕХНОНИКОЛЬ Набережные Челны",
    address: "пр-т Мусы Джалиля, 10",
    leader: "Ахметшин Ильнур",
    contacts: "+7 917 420-08-63, ahmetshin@tn.ru",
  },
  {
    id: "cheboksary",
    city: "Чебоксары",
    label: "УЦ ТЕХНОНИКОЛЬ Чебоксары",
    address: "проспект Московский, 35",
    leader: "Смирнова Альбина Геннадьевна",
    contacts: "+7 903 357-01-83, smirnovalbina@mail.ru",
  },
  {
    id: "kumertau",
    city: "Кумертау",
    label: "УЦ ТЕХНОНИКОЛЬ Кумертау",
    address: "ул. Заслонова, 1",
    leader: "Кириллов Евгений",
    contacts: "+7 937 166-08-20, +7 34761 50030, KirillovEU@kfosu.edu.ru",
  },
];

const topics = [
  {
    title: "Плоские кровли с применением полимерных мембран",
  },
  {
    title: "Плоские кровли с применением полимерных мембран: аттестация",
  },
  {
    title: "Плоские кровли с применением битумных и битумно-полимерных материалов",
  },
  {
    title: "Скатные кровли с применением гибкой черепицы SHINGLAS",
    requiresContent: "practical",
  },
  {
    title: "Системы теплоизоляции фасадов с тонким штукатурным слоем",
  },
  {
    title: "Гидроизоляция фундаментов с применением полимерных мембран",
  },
  {
    title: "Гидроизоляция фундаментов с применением битумных и битумно-полимерных рулонных материалов",
  },
  {
    title: "Монтаж гидрошпонок в заглубленных конструкциях",
  },
  {
    title: "Мембрана Геопруф",
  },
  {
    title: "Мастика 33",
    locations: ["moscow", "spb", "ryazan", "krasnodar", "custom"],
  },
  {
    title: "ПРЕКАТ",
    locations: ["moscow", "spb", "custom"],
  },
];

const form = document.querySelector("#trainingForm");
const locationWrap = document.querySelector("#locationWrap");
const locationSelect = document.querySelector("#locationSelect");
const locationLabel = document.querySelector("#locationLabel");
const contentSelect = document.querySelector("#contentSelect");
const topicSelect = document.querySelector("#topicSelect");
const participantsWrap = document.querySelector("#participantsWrap");
const participantsMinus = document.querySelector("#participantsMinus");
const participantsPlus = document.querySelector("#participantsPlus");
const participantsValue = document.querySelector("#participantsValue");
const participantsInput = document.querySelector("#participantsInput");
const customAddressWrap = document.querySelector("#customAddressWrap");
const customAddress = document.querySelector("#customAddress");
const priceTitle = document.querySelector("#priceTitle");
const priceValue = document.querySelector("#priceValue");
const priceNote = document.querySelector("#priceNote");
const submitButton = document.querySelector("#submitButton");
const formStatus = document.querySelector("#formStatus");
const centersTable = document.querySelector("#centersTable");
let participantsCount = 2;

function getTrainingType() {
  return form.elements.trainingType.value;
}

function updateParticipants(nextValue = participantsCount) {
  participantsCount = Math.min(20, Math.max(1, nextValue));
  participantsInput.value = String(participantsCount);
  participantsValue.textContent = `${participantsCount} ${declinePeople(participantsCount)}`;
  participantsMinus.disabled = participantsCount === 1;
  participantsPlus.disabled = participantsCount === 20;
}

function declinePeople(value) {
  if (value === 1) return "человек";
  if (value > 1 && value < 5) return "человека";
  return "человек";
}

function fillLocations() {
  const selected = locationSelect.value;
  locationSelect.innerHTML = "";

  centers.forEach((center) => {
    const option = document.createElement("option");
    option.value = center.id;
    option.textContent = center.label;
    locationSelect.append(option);
  });

  if ([...locationSelect.options].some((option) => option.value === selected)) {
    locationSelect.value = selected;
  } else {
    locationSelect.value = "ryazan";
  }
}

function getSelectedLocation() {
  return getTrainingType() === "onsite" ? "custom" : locationSelect.value;
}

function getAvailableTopics() {
  const content = contentSelect.value;
  const location = getSelectedLocation();

  return topics.filter((topic) => {
    const contentIsValid = !topic.requiresContent || topic.requiresContent === content;
    const locationIsValid = !topic.locations || topic.locations.includes(location);
    return contentIsValid && locationIsValid;
  });
}

function fillTopics() {
  const selected = topicSelect.value;
  const availableTopics = getAvailableTopics();
  topicSelect.innerHTML = "";

  availableTopics.forEach((topic) => {
    const option = document.createElement("option");
    option.value = topic.title;
    option.textContent = topic.title;
    topicSelect.append(option);
  });

  if (availableTopics.some((topic) => topic.title === selected)) {
    topicSelect.value = selected;
  }
}

function updateOrderState() {
  const type = getTrainingType();
  const isOnsite = type === "onsite";

  locationLabel.textContent = "Место проведения";
  locationWrap.classList.toggle("hidden", isOnsite);
  participantsWrap.classList.remove("hidden");
  customAddressWrap.classList.toggle("hidden", !isOnsite);
  customAddress.required = isOnsite;

  if (isOnsite) {
    const message =
      "Спасибо за ваше обращение. Стоимость выездного тренинга рассчитывается индивидуально. Мы уже передали вашу заявку руководителю учебного центра в вашем регионе для индивидуальной консультации и расчета стоимости.";
    priceTitle.textContent = "Индивидуально";
    priceValue.textContent = "Расчет после заявки";
    priceNote.textContent = message;
    submitButton.textContent = "Отправить заявку на расчет";
  } else {
    priceTitle.textContent = "от 30 000 ₽";
    priceValue.textContent = "от 30 000 ₽";
    priceNote.textContent =
      "Для тренинга в учебном центре стоимость зависит от темы, локации и количества слушателей. Минимальная группа - от двух человек.";
    submitButton.textContent = "В корзину";
  }

  fillTopics();
}

function renderCentersTable() {
  centersTable.innerHTML = centers
    .map((center) => {
      const mapUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(`${center.city}, ${center.address}`)}`;
      return `
        <tr>
          <td>${center.city}</td>
          <td>${center.address}</td>
          <td>${center.leader}</td>
          <td>${center.contacts}</td>
          <td><a href="${mapUrl}" target="_blank" rel="noreferrer">Открыть</a></td>
        </tr>
      `;
    })
    .join("");
}

function handleFormSubmit(event) {
  event.preventDefault();
  const type = getTrainingType();
  const topic = topicSelect.value;

  if (type === "onsite") {
    formStatus.textContent = `Заявка на расчет выездного тренинга по теме “${topic}” подготовлена.`;
  } else {
    formStatus.textContent = `Тренинг по теме “${topic}” добавлен в корзину.`;
  }
}

form.addEventListener("change", (event) => {
  if (event.target.name === "trainingType") {
    fillLocations();
  }
  updateOrderState();
  formStatus.textContent = "";
});

form.addEventListener("submit", handleFormSubmit);
participantsMinus.addEventListener("click", () => {
  updateParticipants(participantsCount - 1);
  formStatus.textContent = "";
});
participantsPlus.addEventListener("click", () => {
  updateParticipants(participantsCount + 1);
  formStatus.textContent = "";
});

updateParticipants();
fillLocations();
fillTopics();
updateOrderState();
renderCentersTable();
