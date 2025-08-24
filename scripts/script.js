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
modalNewPlace.addEventListener("submit",(evt)=> {
  evt.preventDefault();
});

const modalInputs = Array.from(document.querySelectorAll(".modal_input"))

modalInputs.forEach((modalInput) => {
  modal.modalInput.addEventListener("input", () => {
if (!modalInput.validity.valid) {
  const modalError = document.querySelector("#" + modalInput.id + "-error");
  console.log ("hay un error"); 
} else {
  console.log ("ok");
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
  travelerProfileName.textContent = profileNameInput.value;
  travelerProfileBio.textContent = profileBioInput.value;
  toggleModal(modalProfile);
});

// Mostrar modal para añadir nuevo lugar
travelerProfileAddPlaceBtn.addEventListener("click", () => {
  formNewPlace.reset();
  toggleModal(modalNewPlace);
});

// Añadir nuevo lugar
formNewPlace.addEventListener("submit", (evt) => {
  evt.preventDefault();
  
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

//  Nombre en el perfil 
travelerProfileName.textContent = "Ferbblgum";