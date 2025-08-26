console.log("hola mundo");

const cards = [{
  image: "https://i.pinimg.com/1200x/53/a4/61/53a461453de6b209b398473d8d3d7846.jpg",
  name: "Rick Sánchez",
}, {
  image: "https://i.pinimg.com/1200x/cf/9e/71/cf9e71a257a406f012f05b28be9000e7.jpg",
  name: "Morty Smith",
}, {
  image: "https://i.pinimg.com/736x/2b/0a/04/2b0a048cade249c9ffbc185dddfe31a5.jpg",
  name: "Jerry Smith",
}];

// Selectores
const travelerProfileDetails = document.querySelector(".traveler-profile__details");
const travelerProfileName = travelerProfileDetails.querySelector(".traveler-profile__name");
const travelerProfileBio = travelerProfileDetails.querySelector(".traveler-profile__bio");
const travelerProfileEditBtn = document.querySelector(".traveler-profile__edit-btn");
const travelerProfileAddPlaceBtn = document.querySelector(".traveler-profile__add-place-btn");
const placesGalleryList = document.querySelector(".places-gallery__list");
const modalProfile = document.querySelector("#modal-id-profile");
const modalNewPlace = document.querySelector("#modal-new-place");
const modalImage = document.querySelector("#modal-image-view");
const modalCloseBtns = document.querySelectorAll(".modal__close-btn");

// Modal de perfil
const formEditProfile = document.querySelector("#form-edit-profile");
const profileNameInput = document.querySelector("#profile-name");
const profileBioInput = document.querySelector("#profile-description");

// Modal de nuevo lugar
const formNewPlace = document.querySelector("#form-new-place");
const placeTitleInput = document.querySelector("#place-title");
const placeImageUrlInput = document.querySelector("#place-image-url");

// Función para abrir/cerrar modales
function toggleModal(modal) {
  modal.classList.toggle("modal_is-opened");
}

// Event listeners para cerrar modales
modalCloseBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const modal = btn.closest(".modal");
    toggleModal(modal);
  });
});

// Event listener para detener la actualización
modalNewPlace.addEventListener("submit", (evt) => {
  evt.preventDefault();
});

// Validación de inputs
const modalInputs = Array.from(document.querySelectorAll(".modal__input"));

modalInputs.forEach((modalInput) => {
  modalInput.addEventListener("input", () => {
    if (!modalInput.validity.valid) {
      const modalError = document.querySelector("#" + modalInput.id + "-error");
      modalError.textContent = modalInput.validationMessage;
      modalError.classList.add("modal__error_visible");
    } else {
      const modalError = document.querySelector("#" + modalInput.id + "-error");
      modalError.textContent = "";
      modalError.classList.remove("modal__error_visible");
    }
  });
});

// Mostrar modal de edición de perfil
travelerProfileEditBtn.addEventListener("click", () => {
  profileNameInput.value = travelerProfileName.textContent;
  profileBioInput.value = travelerProfileBio.textContent;
  toggleModal(modalProfile);
});

// Guardar cambios de perfil
formEditProfile.addEventListener("submit", (evt) => {
  evt.preventDefault();
  
  // Validar formulario de perfil
  if (!profileNameInput.validity.valid || !profileBioInput.validity.valid) {
    // Mostrar mensajes de error si existen
    if (!profileNameInput.validity.valid) {
      const nameError = document.querySelector("#traveler-name-error");
      nameError.textContent = profileNameInput.validationMessage;
      nameError.classList.add("modal__error_visible");
    }
    if (!profileBioInput.validity.valid) {
      const bioError = document.querySelector("#traveler-bio-error");
      bioError.textContent = profileBioInput.validationMessage;
      bioError.classList.add("modal__error_visible");
    }
    return; // Detener la ejecución si hay errores
  }
  
  travelerProfileName.textContent = profileNameInput.value;
  travelerProfileBio.textContent = profileBioInput.value;
  toggleModal(modalProfile);
});

// Mostrar modal para añadir nuevo lugar
travelerProfileAddPlaceBtn.addEventListener("click", () => {
  formNewPlace.reset();
  // Limpiar mensajes de error
  document.querySelectorAll(".modal__error").forEach(error => {
    error.textContent = "";
    error.classList.remove("modal__error_visible");
  });
  toggleModal(modalNewPlace);
});

// Añadir nuevo lugar
formNewPlace.addEventListener("submit", (evt) => {
  evt.preventDefault();
  
  // Validar formulario de nueva carta
  if (!placeTitleInput.validity.valid || !placeImageUrlInput.validity.valid) {
    // Mostrar mensajes de error si existen
    if (!placeTitleInput.validity.valid) {
      const titleError = document.querySelector("#place-title-error");
      titleError.textContent = placeTitleInput.validationMessage;
      titleError.classList.add("modal__error_visible");
    }
    if (!placeImageUrlInput.validity.valid) {
      const urlError = document.querySelector("#place-image-url-error");
      urlError.textContent = placeImageUrlInput.validationMessage;
      urlError.classList.add("modal__error_visible");
    }
    return; // Detener la ejecución si hay errores
  }
  
  const newCard = {
    image: placeImageUrlInput.value,
    name: placeTitleInput.value
  };
  
  createCard(newCard);
  toggleModal(modalNewPlace);
});

// Función para crear nuevas tarjetas
function createCard(card) {
  const templatePlaceCard = document.querySelector("#template-place-card").content.cloneNode(true);
  const placeCardImage = templatePlaceCard.querySelector(".place-card__image");
  const placeCardTitle = templatePlaceCard.querySelector(".place-card__title");
  const placeCardDeleteBtn = templatePlaceCard.querySelector(".place-card__delete-button");

  placeCardImage.src = card.image;
  placeCardImage.alt = card.name;
  placeCardTitle.textContent = card.name;

  placeCardDeleteBtn.addEventListener("click", (evt) => {
    evt.target.closest(".place-card").remove();
  });

  placesGalleryList.appendChild(templatePlaceCard);
}

// Añadir tarjetas iniciales
cards.forEach(card => {
  createCard(card);
});

// Nombre en el perfil 
travelerProfileName.textContent = "Ferbblgum";