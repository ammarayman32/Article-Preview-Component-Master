const share = document.querySelector(".share-img");
const showShare = document.querySelector(".show-share-desktop");
const showShareMobile = document.querySelector(".show-share-mobile");
const profile = document.querySelector(".profile");
const shareIconMobile = document.querySelector(".share-img-mobile");
const hideShare = document.querySelector(".hide-img-mobile");
const body = document.querySelector("body");

let bodyStyle = window.getComputedStyle(body);
let bodyWidth = bodyStyle.getPropertyValue("width");
let widthValue = parseInt(bodyWidth, 10);

if (widthValue <= 649) {
  hideShare.addEventListener("click", () => {
    profile.style.display = "flex";
    showShareMobile.style.display = "none";
  });

  shareIconMobile.addEventListener("click", () => {
    profile.style.display = "none";
    showShareMobile.style.display = "flex";
    hideShare.style.display = "flex";
  });
} else {
  share.addEventListener("click", (e) => {
    e.stopPropagation();
    showShare.classList.toggle("active");
    share.classList.toggle("active-share");
  });

  document.addEventListener("click", (e) => {
    if (!showShare.contains(e.target) && !share.contains(e.target)) {
      showShare.classList.remove("active");
      share.classList.remove("active-share");
    }
  });
}
