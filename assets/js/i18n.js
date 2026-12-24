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
      guestIntro: "Dành cho vị khách <br> đặc biệt của chúng mình",
      welcome: "WELCOME TO OUR WEDDING",
      forever: "Always and forever",
      eventHeading: "Thời gian<br />và địa điểm",
      july: "Tháng 07",
      september: "Tháng 07",
      eventHour: "00:30",
      eventHourFrom01: "09:00",
      eventHourTo01: "10:30",
      eventHourFrom02: "16:00",
      eventHourTo02: "22:00",

      ceremony: "Lễ Hôn Phối",
      vuQuy: "Lễ Vu Quy",
      cocktail: "Tiệc Cocktail & Tiệc Cưới",
      loveStory: "Love story",

      storyIntro: "Hai con người, hai tính cách, <br> mười năm yêu thương, một đời chung bước.",
      storyFirst: "Từ dự định đi xem phim, cả hai lại kết thúc buổi tối <br>bằng một bữa ăn Thái giản dị. Chẳng ai ngờ rằng, <br>một ngày không như dự tính ấy lại mở đầu cho <br>hành trình hơn mười năm bên nhau.",
      storyLabelLeft: "Là Thanh Xuân",
      storyTogether: "Chúng mình gặp mình ở những năm tháng đẹp nhất của tuổi học trò. Từ rung động đến yêu.",
      storyLabeRight: "Là Nhà",
      storyHome: "Và chúng mình chọn đồng hành cùng nhau viết tiếp tương lai, không còn chỉ là người thương, mà là nơi để trở về.",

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

      vuquy: "Lễ Vu Quy",
      gate: "Đón khách",
      rings: "Lễ Vows",
      cocktail: "Tiệc Cocktail <br>& Chụp Ảnh",
      welcome: "Chào Đón <br> Đôi Tân Hôn",
      dinner: "Khai Tiệc",
      dancing: "Giao Lưu <br> & Chung Vui",
      again: "Kết Thúc Tiệc Cưới",

      dresscodeText: `Để hòa cùng không gian tiệc cưới giữa khu vườn,<br> kính mời quý khách lựa chọn trang phục thanh lịch và <br> trang trọng. Quý cô có thể lựa chọn đầm dài, quý ông <br> trong những bộ vest lịch lãm. <br> Vì hôn lễ được tổ chức ngoài trời, quý khách nên lựa chọn <br> giày phù hợp để thuận tiện di chuyển trong khu vườn. <br> Quý khách có thể tham khảo bảng màu gợi ý bên dưới.<br> Xin vui lòng dành riêng sắc trắng và trắng ngà cho cô dâu.`,
      blush: "Hồng phấn",
      lightPurple: "Tím nhạt",
      blueGray: "Xanh dương",
      cream: "Vàng nhạt",
      moss: "Xanh ô liu",
      darkBrown: "Nâu",
      black: "Đen",
      closing: `
        Sự hiện diện và những lời chúc phúc của quý vị chính là món quà quý giá nhất đối với chúng mình. Quý vị có thể
        gửi tiền mừng qua mã bên dưới hoặc gửi phong bì tại thùng mừng cưới trong ngày cưới. <br>
        Chúng mình chân thành cảm ơn tình cảm và sự yêu thương của quý vị. 
      `,
      signoff: "Với yêu thương và lòng biết ơn, <br> Phương & Denny"
    },
    en: {
      popupTitle: "Select Language<br><i>Chọn ngôn ngữ</i>",
      guestIntro: "For you, our special guest",
      welcome: "WELCOME TO OUR WEDDING",
      forever: "Always and forever",
      eventHeading: "Time<br />and place",
      july: "July",
      september: "July",
      eventHour: "12:30 AM",
      eventHourFrom01: "09:00 AM",
      eventHourTo01: "10:30 AM",
      eventHourFrom02: "04:00 PM",
      eventHourTo02: "10:00 PM",
      ceremony: "Wedding Ceremony",
      vuQuy: "Vu Quy Ceremony",
      cocktail: "Cocktail & Wedding Reception",
      loveStory: "Our love story",

      storyIntro: "Two hearts, a decade of love, and a lifetime still to unfold.",
      storyFirst: "Từ dự định đi xem phim, cả hai lại kết thúc buổi tối <br>bằng một bữa ăn Thái giản dị. Chẳng ai ngờ rằng, <br>một ngày không như dự tính ấy lại mở đầu cho <br>hành trình hơn mười năm bên nhau.",
      storyLabelLeft: "The Beginning of Us",
      storyTogether: "We found each other at a time when our lives were just beginning to take shape. What began with the simplest of feelings has quietly grown into something enduring and beautiful.",
      storyLabeRight: "A Place Called Home",
      storyHome: "Beyond being each other's greatest love, we have become each other's sense of belonging, a place of peace, and a home to return to, forever & always.",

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

      vuquy: "Vietnamese Tea <br> ceremony",
      gate: "Guest Arrival",
      rings: "Ceremony",
      cocktail: "Cocktail Hour <br>& Photos",
      welcome: "Grand Entrance",
      dinner: "Wedding Reception",
      dancing: "Dancing",
      again: "Until We Meet Again",

      dresscodeText: `We invite our guests to dress in garden formal attire. <br> Ladies are encouraged to wear midi or floor-length <br>
          dresses, while gentlemen are encouraged to wear suits <br> with dress shirts and ties. <br >
        As our ceremony will take place outdoors, we recommend <br> block heels, wedges, or dressy flats for your comfort.`,
      blush: "Soft pink",
      lightPurple: "Lilac",
      blueGray: "Dusty Blue",
      cream: "Butter Yellow",
      moss: "Olive Green",
      darkBrown: "Espresso Brown",
      black: "Black",
      closing: `
        Your presence at our wedding is the greatest gift of all! If you wish to celebrate with a gift, a contribution toward our future together would mean so much to us. A card box will also be available at the wedding. 
      `,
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
