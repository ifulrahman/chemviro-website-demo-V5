(function ($) {
  "use strict";

  // Dropdown on mouse hover
  $(document).ready(function () {
    function toggleNavbarMethod() {
      if ($(window).width() > 992) {
        $(".navbar .dropdown")
          .on("mouseover", function () {
            $(".dropdown-toggle", this).trigger("click");
          })
          .on("mouseout", function () {
            $(".dropdown-toggle", this).trigger("click").blur();
          });
      } else {
        $(".navbar .dropdown").off("mouseover").off("mouseout");
      }
    }
    toggleNavbarMethod();
    $(window).resize(toggleNavbarMethod);
  });

  // Navbar sticky + glass saat discroll (khusus desktop, beranda saja)
  $(window).scroll(function () {
    var $mainNavbar = $("#mainNavbar");
    if ($mainNavbar.length && $(window).width() > 992) {
      $mainNavbar.toggleClass("navbar-scrolled", $(this).scrollTop() > 50);
    } else {
      $mainNavbar.removeClass("navbar-scrolled");
    }
  });

  // Back to top button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) {
      $(".back-to-top").fadeIn("slow");
    } else {
      $(".back-to-top").fadeOut("slow");
    }
  });
  $(".back-to-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 1500, "easeInOutExpo");
    return false;
  });

  // Related carousel
  $(".related-carousel").owlCarousel({
    loop: true,
    margin: 29,
    nav: false,
    autoplay: true,
    smartSpeed: 1000,
    responsive: {
      0: {
        items: 1,
      },
      576: {
        items: 2,
      },
      768: {
        items: 3,
      },
      992: {
        items: 4,
      },
    },
  });

  // Product Quantity
  $(".quantity button").on("click", function () {
    var button = $(this);
    var oldValue = button.parent().parent().find("input").val();
    if (button.hasClass("btn-plus")) {
      var newVal = parseFloat(oldValue) + 1;
    } else {
      if (oldValue > 0) {
        var newVal = parseFloat(oldValue) - 1;
      } else {
        newVal = 0;
      }
    }
    button.parent().parent().find("input").val(newVal);
  });
})(jQuery);

// <!-- Custom JavaScript for Announcement Modal -->
function openAnnouncementModal() {
  $("#announcementModal").modal("show");
}

function lockCarouselToTallestItem(carouselId) {
  const carousel = document.getElementById(carouselId);
  if (!carousel) return;

  const inner = carousel.querySelector(".carousel-inner");
  const items = [...carousel.querySelectorAll(".carousel-item")];
  if (!inner || items.length === 0) return;

  let maxH = 0;

  items.forEach((item) => {
    const prev = {
      display: item.style.display,
      position: item.style.position,
      visibility: item.style.visibility,
    };

    item.style.display = "block";
    item.style.position = "absolute";
    item.style.visibility = "hidden";

    const h = item.offsetHeight;
    if (h > maxH) maxH = h;

    item.style.display = prev.display;
    item.style.position = prev.position;
    item.style.visibility = prev.visibility;
  });

  // Kunci tinggi berdasarkan yang paling tinggi
  inner.style.minHeight = maxH + "px";

  items.forEach((item) => {
    item.style.minHeight = maxH + "px";
  });
}

window.addEventListener("load", () => {
  lockCarouselToTallestItem("certificateCarousel");
});

// Re-lock saat layar berubah
window.addEventListener("resize", () => {
  lockCarouselToTallestItem("certificateCarousel");
});

// Re-lock juga setelah slide selesai animasi (buat jaga-jaga)
$("#certificateCarousel").on("slid.bs.carousel", function () {
  lockCarouselToTallestItem("certificateCarousel");
});

// Klik gambar -> buka modal -> tampilkan gambar full
document.addEventListener("click", function (e) {
  const img = e.target.closest(".certificate-img");
  if (!img) return;

  const fullSrc = img.getAttribute("data-full") || img.getAttribute("src");
  const modalImg = document.getElementById("certificateModalImg");
  if (modalImg) modalImg.src = fullSrc;
});

// Optional: bersihin src pas modal ditutup (biar ga "nyangkut")
if (window.jQuery) {
  $("#certificateModal").on("hidden.bs.modal", function () {
    $("#certificateModalImg").attr("src", "");
  });
}

// Klik tile gallery beranda - buka lightbox dengan gambar + caption
document.addEventListener("click", function (e) {
  const tile = e.target.closest(".gallery-tile");
  if (!tile) return;

  const img = tile.querySelector("img");
  const modalImg = document.getElementById("galleryModalImg");
  const modalCaption = document.getElementById("galleryModalCaption");
  if (!img || !modalImg) return;

  modalImg.src = img.getAttribute("src");
  if (modalCaption) {
    modalCaption.textContent = tile.getAttribute("data-gallery-caption") || "";
  }

  if (window.jQuery) {
    $("#galleryModal").modal("show");
  }
});

if (window.jQuery) {
  $("#galleryModal").on("hidden.bs.modal", function () {
    $("#galleryModalImg").attr("src", "");
    $("#galleryModalCaption").text("");
  });
}


// ======================================================================
// POPUP HOME FUNCTIONALITY
// ======================================================================

(function () {
  const STORAGE_KEY = "chemviro_home_popup_shown";

  function isHomepagePath() {
    return (
      window.location.pathname === "/" ||
      window.location.pathname === "/index.html" ||
      window.location.pathname.endsWith("/") ||
      window.location.pathname === ""
    );
  }

  function shouldShowHomePopup() {
    return isHomepagePath() && !sessionStorage.getItem(STORAGE_KEY);
  }

  // Satu popup beranda berisi 3 slide (TMAT, Audit CEMS, Sertifikasi ISO)
  // yang bisa digeser (carousel Bootstrap, swipe-friendly), bukan lagi
  // 3 popup terpisah yang muncul berurutan.
  function initHomePopup() {
    if (!shouldShowHomePopup()) return;

    const popup = document.getElementById("homePopup");
    const closeBtn = document.getElementById("closeHomePopup");
    if (!popup) return;

    function closePopup() {
      popup.classList.remove("active");
      sessionStorage.setItem(STORAGE_KEY, "true");
    }

    setTimeout(() => {
      popup.classList.add("active");
      if (window.jQuery) {
        $("#homePopupCarousel").carousel({ interval: false });
      }
    }, 300);

    if (closeBtn) closeBtn.addEventListener("click", closePopup);

    // Close popup when clicking outside the content
    popup.addEventListener("click", function (e) {
      if (e.target === popup) closePopup();
    });

    // Close popup with ESC key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && popup.classList.contains("active")) {
        closePopup();
      }
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomePopup);
  } else {
    // DOM already loaded
    initHomePopup();
  }


  // <!-- Script WhatsApp (Pojok kanan bawah) Multi-Contact -->
    const wrapper = document.getElementById('waFloatWrapper');
    const btn     = document.getElementById('waMainBtn');
    const popup   = document.getElementById('waPopup');

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = wrapper.classList.toggle('open');
      popup.classList.toggle('open', isOpen);
    });

    document.addEventListener('click', function (e) {
      if (!wrapper.contains(e.target)) {
        wrapper.classList.remove('open');
        popup.classList.remove('open');
      }
    });
    // Logo Zoom
    const logoModal = document.getElementById('logoZoomModal');
    const logoZoomImg = document.getElementById('logoZoomImg');
    const closeLogoZoom = document.getElementById('closeLogoZoom');

    document.querySelectorAll('.logo-zoomable').forEach(function(img) {
      img.addEventListener('click', function() {
        logoZoomImg.src = this.src;
        logoZoomImg.alt = this.alt;
        logoModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLogo() {
      logoModal.style.display = 'none';
      document.body.style.overflow = '';
    }

    if (closeLogoZoom) closeLogoZoom.addEventListener('click', closeLogo);
    if (logoModal) logoModal.addEventListener('click', function(e) {
      if (e.target === logoModal) closeLogo();
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && logoModal && logoModal.style.display === 'flex') closeLogo();
    });
})();

// Section "Informasi Terkini": satu konten besar (highlight) bergiliran
// dengan konten lain di daftar kanan, lewat tombol panah/dot, looping.
(function () {
  const listWrapper = document.getElementById('infoList');
  const dotsWrapper = document.getElementById('infoDots');
  const featureImg = document.getElementById('infoFeatureImg');
  const featureTitle = document.getElementById('infoFeatureTitle');
  const featureImgLink = document.getElementById('infoFeatureImgLink');
  const featureLink = document.getElementById('infoFeatureLink');
  if (!listWrapper || !dotsWrapper || !featureImg || !featureTitle) return;

  const defaultLink = featureLink ? featureLink.getAttribute('href') : null;

  const listItems = Array.from(listWrapper.querySelectorAll('.info-list__item'));
  const items = listItems.map(function (item) {
    const thumbImg = item.querySelector('.info-list__thumb img');
    return {
      src: thumbImg.getAttribute('src'),
      alt: thumbImg.getAttribute('alt'),
      title: item.querySelector('.info-list__title').textContent.trim(),
      link: item.getAttribute('data-link') || defaultLink
    };
  });

  listItems.forEach(function (item, i) {
    const dot = document.createElement('span');
    dot.addEventListener('click', function () { setActive(i); });
    dotsWrapper.appendChild(dot);
    item.addEventListener('click', function () { setActive(i); });
  });
  const dots = Array.from(dotsWrapper.children);

  let currentIndex = 0;

  function setActive(index) {
    currentIndex = ((index % items.length) + items.length) % items.length;
    const data = items[currentIndex];

    featureImg.classList.add('is-fading');
    featureTitle.classList.add('is-fading');
    window.setTimeout(function () {
      featureImg.src = data.src;
      featureImg.alt = data.alt;
      featureTitle.textContent = data.title;
      featureImg.classList.remove('is-fading');
      featureTitle.classList.remove('is-fading');
      if (featureImgLink) featureImgLink.href = data.link;
      if (featureLink) featureLink.href = data.link;
    }, 220);

    listItems.forEach(function (item, i) {
      item.classList.toggle('is-active', i === currentIndex);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  const prevBtn = document.querySelector('.info-arrow--prev');
  const nextBtn = document.querySelector('.info-arrow--next');
  if (prevBtn) prevBtn.addEventListener('click', function () { setActive(currentIndex - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { setActive(currentIndex + 1); });

  const scrollHintBtn = document.getElementById('infoListScrollHint');
  if (scrollHintBtn) {
    const scrollHintIcon = scrollHintBtn.querySelector('i');
    let isAtBottom = false;

    function updateHintIcon() {
      if (!scrollHintIcon) return;
      scrollHintIcon.classList.toggle('fa-chevron-down', !isAtBottom);
      scrollHintIcon.classList.toggle('fa-chevron-up', isAtBottom);
    }

    // Deteksi posisi scroll manual (bukan hanya lewat klik tombol),
    // supaya ikon tetap akurat walau user geser sendiri dengan jari.
    function checkScrollPosition() {
      const threshold = 4;
      const atBottom = listWrapper.scrollTop + listWrapper.clientHeight >= listWrapper.scrollHeight - threshold;
      const atTop = listWrapper.scrollTop <= threshold;
      if (atBottom) {
        isAtBottom = true;
      } else if (atTop) {
        isAtBottom = false;
      }
      updateHintIcon();
    }
    listWrapper.addEventListener('scroll', checkScrollPosition);

    scrollHintBtn.addEventListener('click', function () {
      if (isAtBottom) {
        listWrapper.scrollTo({ top: 0, behavior: 'smooth' });
        setActive(0);
      } else {
        listWrapper.scrollTo({ top: listWrapper.scrollHeight, behavior: 'smooth' });
        setActive(items.length - 1);
      }
      isAtBottom = !isAtBottom;
      updateHintIcon();
    });
  }

  setActive(0);
})();