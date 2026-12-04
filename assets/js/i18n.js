(function () {
  "use strict";

  var SUPPORTED_LANGS = ["vi", "en"];
  var DEFAULT_LANG = "vi";

  /* =========================================================
   * Translation dictionary
   * Keys map to data-i18n / data-i18n-placeholder attributes.
   * Values can contain simple HTML (span/br/strong) since some
   * source strings already include inline markup.
   * ========================================================= */
  var translations = {
    vi: {
      popupTitle: "Chọn ngôn ngữ<br><i>Select Language</i>",
      guestIntro: "Dành cho vị khách đặc biệt của chúng mình",
      welcome: "CHÀO MỪNG ĐẾN VỚI ĐÁM CƯỚI CỦA CHÚNG MÌNH",
      forever: "Mãi mãi bên nhau",
      eventHeading: "Thời gian<br />và địa điểm",
      july: "Tháng 07",
      september: "Tháng 09",
      ceremony: "Lễ Hôn Phối",
      vuQuy: "Lễ Vu Quy",
      cocktail: "Tiệc Cocktail & Tiệc Cưới",
      loveStory: "Chuyện tình yêu",
      storyIntro: "Chuyện của chúng mình bắt đầu vào một ngày mưa năm 2016, <br>với buổi hẹn hò đầu tiên đầy những tình huống bất ngờ.",
      storyFirst: "Từ dự định đi xem phim, cả hai lại kết thúc buổi tối <br>bằng một bữa ăn Thái giản dị. Chẳng ai ngờ rằng, <br>một ngày không như dự tính ấy lại mở đầu cho <br>hành trình hơn mười năm bên nhau.",
      storyTogether: "Suốt những năm tháng qua, chúng mình đã cùng trưởng thành, sẻ chia những niềm vui, vượt qua những khó khăn và lưu giữ biết bao kỷ niệm đẹp qua những chuyến đi. Niềm hạnh phúc càng thêm trọn vẹn khi cả hai có được ngôi nhà đầu tiên và đón thêm bé cún Yogurt vào gia đình nhỏ.",
      storyHome: "Nhìn lại chặng đường đã qua, chúng mình càng trân quý những điều giản dị và sự đồng hành của nhau. Giờ đây, khi chuẩn bị bước sang một chương mới của cuộc đời, chúng mình thật hạnh phúc khi được chia sẻ ngày trọng đại này cùng gia đình, họ hàng và những người thân yêu.",
      rsvpTitle: "Xác nhận tham dự",
      rsvpIntro: "KHÁCH MỜI VUI LÒNG XÁC NHẬN THAM DỰ <br />ĐỂ CHÚNG TÔI CÓ THỂ CHUẨN BỊ CHU ĐÁO NHẤT",
      rsvpQuestion: "BẠN SẼ ĐẾN CHUNG VUI CÙNG CÔ DÂU CHÚ RỂ CHỨ?",
      yes: "CÓ",
      no: "KHÔNG THAM DỰ",
      guestName: "TÊN KHÁCH MỜI",
      guestCount: "BẠN DỰ ĐỊNH ĐI CÙNG VỚI BAO NHIÊU NGƯỜI?",
      solo: "Đi một mình",
      oneGuest: "1 người",
      twoGuests: "2 người",
      threeGuests: "3 người",
      fourGuests: "4 người",
      fiveGuests: "5 người",
      foodQuestion: "BẠN CÓ LƯU Ý GÌ ĐẶC BIỆT VỀ THỨC ĂN KHÔNG?",
      regularFood: "TÔI BÌNH THƯỜNG",
      vegetarian: "TÔI ĂN CHAY",
      notes: "Ghi chú",
      submit: "Xác nhận",
      giftTitle: "Hộp mừng cưới",
      giftMessage: "SỰ HIỆN DIỆN CỦA BẠN LÀ NIỀM VUI LỚN NHẤT. <br />NẾU BẠN MUỐN GỬI LỜI CHÚC PHÚC, <br />HÃY QUÉT MÃ QR BÊN DƯỚI NHÉ!",
      openQr: "Mở mã QR",
      shareTitle: "Chia sẻ khoảnh khắc",
      shareMessage: "NẾU BẠN CÓ NHỮNG BỨC ẢNH ĐẸP HÔM NAY, HÃY GỬI LẠI <br />CHO <span class=\"bold\">Denny & Ashley</span> nhé!",
      uploadLink: "Nhấn vào đây!",
      timeline: "Lịch trình",
      welcomeGuests: "Đón khách",
      weddingCeremony: "Lễ cưới",
      dresscodeText: "Chúng mình rất mong mọi người diện trang phục thanh lịch để cùng chung vui trong ngày đặc biệt này. Mọi màu sắc đều được chào đón, và chúng mình xin gửi đến mọi người một vài gam màu gợi ý cho ngày vui thêm rực rỡ!",
      blush: "Hồng phấn",
      lightPurple: "Tím nhạt",
      blueGray: "Xanh dương xám",
      cream: "Vàng kem",
      moss: "Xanh rêu",
      darkBrown: "Nâu đậm",
      black: "Đen",
      closing: "Sự hiện diện của bạn tại đám cưới là món quà lớn nhất dành cho chúng mình! Nếu bạn muốn chung vui bằng một món quà, sự đóng góp cho tương lai của chúng mình sẽ rất ý nghĩa. Hộp mừng cưới cũng sẽ được đặt tại hôn lễ.",
      signoff: "Với tất cả yêu thương và biết ơn, <br>Ashley & Denny"
    },
    en: {
      popupTitle: "Select Language<br><i>Chọn ngôn ngữ</i>",
      guestIntro: "For you, our special guest",
      welcome: "WELCOME TO OUR WEDDING",
      forever: "Always and forever",
      eventHeading: "Time<br />and place",
      july: "July",
      september: "September",
      ceremony: "Wedding Ceremony",
      vuQuy: "Vu Quy Ceremony",
      cocktail: "Cocktail & Wedding Reception",
      loveStory: "Our love story",
      storyIntro: "Our story began on a rainy day in 2016, <br>with a first date full of unexpected moments.",
      storyFirst: "We planned to see a movie, but ended the evening <br>with a simple Thai meal instead. Little did we know <br>that this unexpected day would begin <br>a journey of more than ten years together.",
      storyTogether: "Over the years, we have grown together, shared our joys, overcome challenges, and made countless beautiful memories on our travels. Our happiness became even more complete when we found our first home and welcomed Yogurt into our little family.",
      storyHome: "Looking back, we treasure the simple things and the way we have stood by each other. As we prepare to begin a new chapter in our lives, we are so happy to share this special day with our family, relatives, and loved ones.",
      rsvpTitle: "Kindly RSVP",
      rsvpIntro: "PLEASE LET US KNOW IF YOU CAN JOIN US <br />SO WE CAN PREPARE TO WELCOME YOU",
      rsvpQuestion: "WILL YOU JOIN THE BRIDE AND GROOM TO CELEBRATE?",
      yes: "YES",
      no: "UNABLE TO ATTEND",
      guestName: "GUEST NAME",
      guestCount: "HOW MANY PEOPLE WILL BE ATTENDING WITH YOU?",
      solo: "Just me",
      oneGuest: "1 guest",
      twoGuests: "2 guests",
      threeGuests: "3 guests",
      fourGuests: "4 guests",
      fiveGuests: "5 guests",
      foodQuestion: "DO YOU HAVE ANY DIETARY REQUIREMENTS?",
      regularFood: "NO RESTRICTIONS",
      vegetarian: "I AM VEGETARIAN",
      notes: "Notes",
      submit: "Confirm",
      giftTitle: "Wedding Gift",
      giftMessage: "YOUR PRESENCE IS THE GREATEST GIFT. <br />IF YOU'D LIKE TO SEND YOUR BEST WISHES, <br />PLEASE SCAN THE QR CODE BELOW!",
      openQr: "Open QR code",
      shareTitle: "Share your moments",
      shareMessage: "IF YOU TAKE ANY LOVELY PHOTOS TODAY, PLEASE SHARE THEM <br />WITH <span class=\"bold\">Denny & Ashley</span>!",
      uploadLink: "Click here!",
      timeline: "Timeline",
      welcomeGuests: "Guest arrival",
      weddingCeremony: "Wedding ceremony",
      dresscodeText: "We would love for you to dress elegantly and celebrate this special day with us. All colors are welcome, and here are a few suggested shades to make the day even more vibrant!",
      blush: "Blush pink",
      lightPurple: "Light purple",
      blueGray: "Blue gray",
      cream: "Cream yellow",
      moss: "Moss green",
      darkBrown: "Dark brown",
      black: "Black",
      closing: "Your presence at our wedding is the greatest gift of all! If you wish to celebrate with a gift, a contribution toward our future together would mean so much to us. A card box will also be available at the wedding.",
      signoff: "With love and gratitude, <br>Ashley & Denny"
    }
  };

  var switcherLabels = { vi: "English", en: "Tiếng Việt" };

  function isSupported(lang) {
    return SUPPORTED_LANGS.indexOf(lang) !== -1;
  }

  function getLangFromURL() {
    var params = new URLSearchParams(window.location.search);
    var lang = params.get("lang");
    return isSupported(lang) ? lang : null;
  }

  function updateURL(lang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    } catch (e) {
      /* ignore for very old browsers */
    }
  }

  function applyTranslations(lang) {
    var dict = translations[lang] || translations[DEFAULT_LANG];

    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    var switcher = document.getElementById("langSwitcher");
    if (switcher) {
      switcher.textContent = switcherLabels[lang] || switcherLabels[DEFAULT_LANG];
      switcher.setAttribute("data-current-lang", lang);
    }
  }

  function hidePopup() {
    var overlay = document.getElementById("langOverlay");
    if (overlay) {
      overlay.classList.remove("is-visible");
    }
  }

  function showPopup() {
    var overlay = document.getElementById("langOverlay");
    if (overlay) {
      overlay.classList.add("is-visible");
    }
  }

  function selectLang(lang, options) {
    if (!isSupported(lang)) return;
    var opts = options || {};

    applyTranslations(lang);
    updateURL(lang);
    hidePopup();

    if (!opts.silent) {
      document.dispatchEvent(
        new CustomEvent("langchange", { detail: { lang: lang } })
      );
    }
  }

  function initPopupButtons() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectLang(btn.getAttribute("data-lang"));
      });
    });
  }

  function initSwitcher() {
    var switcher = document.getElementById("langSwitcher");
    if (!switcher) return;
    switcher.addEventListener("click", function () {
      var current = switcher.getAttribute("data-current-lang") || DEFAULT_LANG;
      var next = current === "vi" ? "en" : "vi";
      selectLang(next);
    });
  }

  function getLangFromHTML() {
    var lang = document.documentElement.getAttribute("lang");
    return isSupported(lang) ? lang : null;
  }

  function init() {
    initPopupButtons();
    initSwitcher();

    var defaultLang = getLangFromHTML() || DEFAULT_LANG;
    var urlLang = getLangFromURL();
    var initialLang = urlLang || defaultLang;

    applyTranslations(initialLang);

    if (urlLang) {
      // Language is chosen via URL param; no popup needed.
      applyTranslations(urlLang);
    } else {
      // No lang param: show the language picker so the visitor can choose.
      applyTranslations(DEFAULT_LANG);
      showPopup();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
