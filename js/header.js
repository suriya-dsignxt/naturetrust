(function () {
  "use strict";

  var logo = "assets/img/cropped-nature-logo-Copy.png";
  var current = (window.location.pathname.split("/").pop() || "index.html").split(/[?#]/)[0];

  var nav = [
    {
      label: "About Us",
      href: "about.html",
      match: ["about.html"],
      drop: [
        ["Legal Status", "about.html#legal"],
        ["Composition and Leadership", "about.html#leadership"],
        ["Vision and Mission", "about.html#vision"],
        ["Objectives", "about.html#objectives"],
        ["Our Goal", "about.html#goal"],
        ["Our Policies", "about.html#policies"],
        ["Advisory Board Members", "about.html#advisory"]
      ]
    },
    {
      label: "Program and Services",
      href: "programs.html",
      match: [
        "programs.html",
        "program-disability.html",
        "program-elderly.html",
        "program-women.html",
        "program-farming.html",
        "program-education.html"
      ],
      drop: [
        ["Well-being of Persons with Disabilities", "program-disability.html"],
        ["Support and Care for the Elderly", "program-elderly.html"],
        ["Women's Health and Empowerment", "program-women.html"],
        ["Sustainable Organic Farming", "program-farming.html"],
        ["Quality Education", "program-education.html"]
      ]
    },
    {
      label: "Connect with Us",
      href: "connect.html",
      match: ["connect.html", "donate.html"],
      drop: [
        ["Volunteer", "connect.html#volunteer"],
        ["CSR", "connect.html#csr"],
        ["Donate Us", "donate.html"]
      ]
    },
    {
      label: "Gallery",
      href: "gallery.html",
      match: ["gallery.html"],
      drop: [
        ["Image Gallery", "gallery.html#image-gallery"],
        ["Video Gallery", "gallery.html#video-gallery"]
      ]
    },
    { label: "Our Partners", href: "partners.html", match: ["partners.html"] },
    { label: "Contact Us", href: "contact.html", match: ["contact.html"] },
    { label: "Annadhanam", href: "annadhanam.html", match: ["annadhanam.html"] }
  ];

  var announcement = [
    "குரோதி வருடம் மார்கழி மாதம் 17ம் நாள் 01.01.2025 புதன்கிழமை வள்ளலார் அன்னதானகுடில் துவங்கப்பட்டு இறையாற்றலின் ஆசியுடனும் அன்பர்கள் உதவியுடனும் அனுதினமும் அன்னதானம் நடைபெறுகிறது.",
    "\"Vallalar Annnadhana Kudil\" Provides nutritious lunch for elders on all 365 days per year since 1st Jan 2025"
  ];

  function isActive(item) {
    return item.match && item.match.indexOf(current) !== -1;
  }

  function navItem(item) {
    var active = isActive(item) ? " active" : "";
    var dropdown = "";
    if (item.drop && item.drop.length) {
      dropdown = '<div class="dropdown">' + item.drop.map(function (link) {
        return '<a href="' + link[1] + '">' + link[0] + '</a>';
      }).join("") + "</div>";
    }

    return '<div class="nav-item"><a class="nav-link' + active + '" href="' + item.href + '">' + item.label + '</a>' + dropdown + "</div>";
  }

  function buildHeader() {
    var marquee = announcement.concat(announcement).map(function (item) {
      return '<span class="ann-item">' + item + '</span>';
    }).join("");

    return [
      '<div class="ann-bar"><div class="ann-track">' + marquee + '</div></div>',
      '<header class="site-header" id="site-header">',
      '<div class="wrap header-inner">',
      '<a class="brand" href="index.html" aria-label="Nature Trust home">',
      '<img src="' + logo + '" alt="Nature Trust logo" width="48" height="48">',
      '<span class="brand-copy"><strong>Nature Trust</strong><small>leading towards a better future</small></span>',
      '</a>',
      '<nav class="desktop-nav" aria-label="Main navigation">' + nav.map(navItem).join("") + '</nav>',
      '<div class="header-actions">',
      '<a class="btn btn-primary" href="donate.html">Donate Now</a>',
      '<button class="menu-toggle" id="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>',
      '</div>',
      '</div>',
      '</header>',
      '<nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">' + nav.map(function (item) {
        var active = isActive(item) ? ' class="active"' : '';
        return '<a' + active + ' href="' + item.href + '">' + item.label + '</a>';
      }).join("") + '<a href="donate.html">Donate Now</a></nav>'
    ].join("");
  }

  function buildFooter() {
    return [
      '<footer class="site-footer">',
      '<div class="wrap">',
      '<div class="footer-grid">',
      '<div>',
      '<img class="footer-logo" src="' + logo + '" alt="Nature Trust logo" width="56" height="56">',
      '<p>Nature Trust is a registered NGO serving persons with disabilities, elders, underprivileged women, children, and rural communities through holistic programs in Tamil Nadu, India.</p>',
      '<div class="cluster mt-16"><span class="chip">Trust Reg. 138/B4-2010</span><span class="chip">FCRA 075860023</span><span class="chip">CSR00064025</span></div>',
      '</div>',
      '<div><h4>Program and Services</h4><ul>',
      '<li><a href="program-disability.html">Well-being of Persons with Disabilities</a></li>',
      '<li><a href="program-elderly.html">Support and Care for the Elderly</a></li>',
      '<li><a href="program-women.html">Women\'s Health and Empowerment</a></li>',
      '<li><a href="program-farming.html">Sustainable Organic Farming</a></li>',
      '<li><a href="program-education.html">Quality Education</a></li>',
      '</ul></div>',
      '<div><h4>Quick Links</h4><ul>',
      '<li><a href="about.html">About Us</a></li>',
      '<li><a href="gallery.html">Gallery</a></li>',
      '<li><a href="partners.html">Our Partners</a></li>',
      '<li><a href="connect.html">Volunteer</a></li>',
      '<li><a href="donate.html">Donate Us</a></li>',
      '</ul></div>',
      '<div><h4>Contact Us</h4>',
      '<p>2/104, Sedar Street, Thanneerpalli Post,<br>Kulithalai Taluk, Karur District,<br>Tamilnadu State, India. Post :639 107.</p>',
      '<p>Mobile: 88256 08023 / 75982 66692</p>',
      '<p>Follow Us<br>Facebook Twitter Youtube Instagram</p>',
      '</div>',
      '</div>',
      '<div class="footer-bottom"><span>© Copyrights 2026, All Rights Reserved</span><span>Designed and Developed by <a href="https://www.dsignxt.com" target="_blank" style="color: inherit; text-decoration: underline; transition: color 0.3s;">Dsignxt</a></span></div>',
      '</div>',
      '</footer>'
    ].join("");
  }

  var headerMount = document.getElementById("nt-header");
  if (headerMount) headerMount.innerHTML = buildHeader();

  var footerMount = document.getElementById("nt-footer");
  if (footerMount) footerMount.innerHTML = buildFooter();

  // Inject Page Loader
  var loaderHtml = [
    '<div id="page-loader" class="page-loader">',
    '  <div class="loader-content">',
    '    <div class="loader-logo-wrapper">',
    '      <div class="loader-spinner"></div>',
    '      <img class="loader-logo" src="' + logo + '" alt="Nature Trust logo">',
    '    </div>',
    '    <div class="loader-text">Nature Trust</div>',
    '  </div>',
    '</div>'
  ].join("");

  var tempDiv = document.createElement("div");
  tempDiv.innerHTML = loaderHtml;
  var loaderNode = tempDiv.firstChild;
  if (document.body) {
    document.body.insertBefore(loaderNode, document.body.firstChild);
  }

  function hideLoader() {
    var loader = document.getElementById("page-loader");
    if (loader && !loader.classList.contains("loaded")) {
      loader.classList.add("loaded");
      setTimeout(function () {
        loader.style.display = "none";
      }, 800);
    }
  }

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader);
  }
})();
