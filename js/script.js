// drawer
$("#js-button-drawer").on("click", function () {
  $(this).toggleClass("is-checked");
  $("#js-drawer").slideToggle();
  $("body").toggleClass("is-fixed");
});

$(".drawer-content__link").on("click", function () {
  $("#js-button-drawer").removeClass("is-checked");
  $("#js-drawer").slideUp();
  $("body").removeClass("is-fixed");
});

// page top
const pagetop = $("#js-page-top");

pagetop.hide();
$(window).scroll(function () {
  if ($(this).scrollTop() > 80) {
    pagetop.fadeIn(300);
  } else {
    pagetop.fadeOut(300);
  }
});

$("#js-page-top").on("click", function () {
  $("html,body").animate({ scrollTop: 0 }, 500);
  return false;
});

// modal
const thumbs = jQuery(".js-clickable-img");
const Overlay = jQuery(".js-modal-overlay");
const Photo = jQuery(".js-modal-photo");

// サムネイルをクリックしたとき
thumbs.on("click", function () {
  Photo.attr("src", jQuery(this).attr("src"));

  Overlay.addClass("open").fadeIn(200);
});

// モーダルをクリックしたとき
Overlay.on("click", function () {
  jQuery(this).fadeOut(200);
});
