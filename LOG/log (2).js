
const CHURCH = {
  email: "odeyjohngreat@gmail.com",
  phone: "+234 0703 199 2850",
  whatsapp: "23407031992850", 
  address: "Beside Anglican Church, 123 Main Street, Mararaba, Nasarawa State, Nigeria",
  serviceTimes: `08:00am - 09:00am, 09:00am - 12:00pm,  6:00pm - 7:30pm,  6:00pm - 7:30pm`,
};

const homeView = document.getElementById("home-view");
const pageView = document.getElementById("page-view");
const pageTitle = document.getElementById("page-title");
const pageIntro = document.getElementById("page-intro");
const pageBody = document.getElementById("page-body");
const breadcrumb = document.getElementById("breadcrumb");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

const linkRoutes = {
  "nav-logo": "home",
  "nav-home": "home",
  "btn-back-home": "home",

  "nav-about": "about",
  "nav-history": "history",
  "nav-mission": "mission",
  "nav-bible-college": "bible-college",
  "nav-programs": "programs",

  "nav-giving": "giving",
  "nav-offering": "offering",
  "nav-tithe": "tithe",
  "nav-thanksgiving": "thanksgiving",
  "nav-covenant": "covenant",

  "nav-contact": "contact",
  "nav-email": "email",
  "nav-phone": "phone",
  "nav-whatsapp": "whatsapp",

  "btn-donate": "giving",
  "btn-mens": "mens-ministry",
  "btn-videos": "videos",
  "quick-location": "location",
  "quick-news": "news",
  "quick-giving": "giving",
};

function givingBody(intro, how) {
  return `
    <p>${intro}</p>
    <div class="page-card">
      <h2>How to give</h2>
      <p>${how}</p>
      <dl class="detail-list">
        <dt>Account name</dt><dd>The Everlasting Lion Of Judah Parish</dd>
        <dt>Bank</dt><dd>Zenith Bank</dd>
        <dt>Account number</dt><dd>1234567890</dd>
      </dl>
    </div>`;
}

function linkCards(items) {
  return `<div class="link-cards">${items
    .map(
      ([key, label, text]) =>
        `<a class="link-card" href="#/${key}" data-page="${key}">
          <h2>${label}</h2>
          <p>${text}</p>
        </a>`,
    )
    .join("")}</div>`;
}

const pages = {
  about: {
    title: "About us",
    intro: "Who we are and what we stand for.",
    keywords: "church parish lion of judah rccg",
    body: linkCards([
      ["history", "Our history", "How the parish began and grew."],
      ["mission", "Mission and vision", "What we are here to do."],
      ["bible-college", "Bible College", "Training for ministry and service."],
      ["programs", "Programs", "What happens through the year."],
    ]),
  },
  history: {
    title: "Our history",
    parent: "about",
    intro: "The story of The Everlasting Lion Of Judah Parish.",
    keywords: "history story founded beginning",
    body: `
      <p>The Everlasting Lion Of Judah Parish is part of the Redeemed
      Christian Church of God (RCCG), a Pentecostal church.</p>
      <p>Add the story of your parish here: when it started, who started it,
      where the first services were held, and how it has grown.</p>`,
  },
  mission: {
    title: "Mission and vision",
    parent: "about",
    intro: "What we are here to do, and where we are going.",
    keywords: "mission vision purpose goal",
    body: `
      <div class="page-card">
        <h2>Our mission</h2>
        <p>Holiness will be our lifestyle to accomplish the goal of making heaven.</p>
        <p>To plant churches within five minutes walking distance in every city and town of developing countries, and within five minutes driving distance in every city and town of developed countries.</p>
        <p>To pursue these objectives until every nation in the world is reached for the Lord Jesus Christ.</p>
      </div>
      <div class="page-card">
        <h2>Our vision</h2>
        <p>To make heaven.</p>
        <p>To take as many people with us.</p>
        <p>To have a member of RCCG in every family of all nations.</p>
      </div>`,
  },
  "bible-college": {
    title: "Bible College",
    parent: "about",
    intro: "Training believers for ministry and service.",
    keywords: "bible college school training study classes",
    body: `
      <h2>Bible College Hosted by Bro. Victor</h2>

      <h3>Introduction</h3>

     <p>The Bible College hosted by Bro. Victor is a Christian learning environment dedicated to teaching the Word of God, strengthening believers in their faith, and equipping individuals for effective Christian service.</p>

     <h4>Purpose and Objectives</h4>


    <p>The college aims to: 
      <ol>
        <li>Teach students the principles and teachings of the Holy Bible.</li>
        <li>Encourage spiritual growth, prayer, and a Christ-centred lifestyle.</li>
        <li>Equip believers for evangelism, discipleship, and ministry.</li>
        <li>Develop Christian leadership and a deeper understanding of God's Word.</li>
        <li>Encourage students to apply biblical principles in their daily lives.</li>
      </ol>
    </p>

    <h4>Areas of Study</h4>

    <p>Students may study biblical doctrines, prayer, faith, salvation, the life and teachings of Jesus Christ, evangelism, Christian leadership, and practical ministry.</p>

    <h4>Conclusion</h4>

    <p>The Bible College provides an opportunity for believers to grow in biblical knowledge, strengthen their relationship with God, and prepare themselves to serve the Church and their communities.</p>
    <div class="page-card">
        <h2>Want to enrol?</h2>
        <p>Send us a message and we will tell you the next steps.</p>
        <a class="btn" href="#/contact" data-page="contact">Contact us</a>
    </div>`,
  },
  programs: {
    title: "Programs",
    parent: "about",
    intro: "Regular services and special events.",
    keywords: "programs services events schedule worship",
    body: `
      <div class="page-card">
        <h2>Service times</h2>
        <p>${CHURCH.serviceTimes}</p>
      </div>
      <h3>Sunday Service</h3>
      <p>Sunday School: 08:00am - 09:00am</p>
      <p>Main Service: 09:00am - 12:00pm</p>
      <h3>Midweek Services</h3>
      <p>Tuesdays: 6:00pm - 7:30pm</p>
      <p>Thursdays: 6:00pm - 7:30pm</p>
      <h3>Special Programs</h3>
      <p>Throughout the year, we host special programs and events. Check our
      <a href="#/news" data-page="news">news</a> for updates.</p>`,
  },

  giving: {
    title: "Online giving",
    intro: "Support the work of God through our giving platform.",
    keywords: "give giving donate donation money support",
    body: linkCards([
      ["offering", "Offering", "Give towards the weekly work of the church."],
      ["tithe", "Tithe", "Return the tenth to God."],
      ["thanksgiving", "Thanksgiving", "Give thanks for what God has done."],
      ["covenant", "Project and covenant", "Support special projects."],
    ]),
  },
  offering: {
    title: "Offering",
    parent: "giving",
    intro: "Give towards the weekly work of the church.",
    keywords: "offering give donate",
    body: givingBody(
      "Your offering helps run services, outreach and church activities.",
      "Use the account details below, and put “Offering” as the payment reference.",
    ),
  },
  tithe: {
    title: "Tithe",
    parent: "giving",
    intro: "Return the tenth to God.",
    keywords: "tithe tenth give",
    body: givingBody(
      "Tithing is the practice of giving a tenth of your income to God’s work (see Malachi 3:10).",
      "Use the account details below, and put “Tithe” as the payment reference.",
    ),
  },
  thanksgiving: {
    title: "Thanksgiving",
    parent: "giving",
    intro: "Give thanks for what God has done.",
    keywords: "thanksgiving thanks give testimony",
    body: givingBody(
      "A thanksgiving offering is a gift given to say thank you to God for His goodness.",
      "Use the account details below, and put “Thanksgiving” as the payment reference.",
    ),
  },
  covenant: {
    title: "Project and covenant",
    parent: "giving",
    intro: "Support special projects and covenant partnership.",
    keywords: "project covenant partnership building give",
    body: givingBody(
      "Give towards special church projects and covenant partnership.",
      "Use the account details below, and put “Project” or “Covenant” as the payment reference.",
    ),
  },


  contact: {
    title: "Contact us",
    intro: "Choose the way that suits you best.",
    keywords: "contact reach call message",
    body: linkCards([
      ["email", "Email", CHURCH.email],
      ["phone", "Phone", CHURCH.phone],
      ["whatsapp", "WhatsApp", "Send us a message on WhatsApp."],
    ]),
  },
  email: {
    title: "Email",
    parent: "contact",
    intro: "Write to us and we will reply as soon as we can.",
    keywords: "email mail message write",
    body: `
      <div class="page-card">
        <h2>${CHURCH.email}</h2>
        <a class="btn" href="mailto:${CHURCH.email}">Send an email</a>
      </div>`,
  },
  phone: {
    title: "Phone",
    parent: "contact",
    intro: "Call us during the day.",
    keywords: "phone call telephone number",
    body: `
      <div class="page-card">
        <h2>${CHURCH.phone}</h2>
        <a class="btn" href="tel:${CHURCH.phone.replace(/\s/g, "")}">Call now</a>
      </div>`,
  },
  whatsapp: {
    title: "WhatsApp",
    parent: "contact",
    intro: "Message us on WhatsApp.",
    keywords: "whatsapp chat message",
    body: `
      <div class="page-card">
        <h2>Chat with us</h2>
        <a class="btn" href="https://wa.me/${CHURCH.whatsapp}" target="_blank" rel="noopener">Open WhatsApp</a>
      </div>`,
  },

  // ---------- Other pages ----------
  "mens-ministry": {
    title: "Men at the Church",
    intro: "Growing in faith, leading families, serving communities.",
    keywords: "men mens ministry fellowship leadership",
    body: `
      <p>The men’s ministry encourages men to grow spiritually, lead their
      families, and serve their communities. Through programs and activities,
      men can develop leadership skills, deepen their faith, and make a
      positive impact in society.</p>
      <div class="page-card">
        <h2>Next program</h2>
        <p>A men’s program will be held soon. Details will be announced here
        and in the <a href="#/news" data-page="news">news</a>.</p>
      </div>`,
  },
  videos: {
    title: "Videos",
    intro: "Watch our services and messages.",
    keywords: "videos watch sermon service youtube",
    body: `
      <p>Add your sermon and service videos here. You can embed a YouTube
      or Facebook video in this spot, or link to your channel.</p>
      `,
  },
  location: {
    title: "Our location",
    intro: "Find out where we meet.",
    keywords: "location address directions map where find",
    body: `
      <div class="page-card">
        <h2>Address</h2>
        <p>${CHURCH.address}</p>
      </div>
      <div class="page-card">
        <h2>Service times</h2>
        <p>${CHURCH.serviceTimes}</p>
      </div>`,
  },
  news: {
    title: "News",
    intro: "Our latest updates.",
    keywords: "news updates announcements latest",
    body: `
      <div class="page-card">
        <h2>Men’s program coming soon</h2>
        <p>A program for the men’s ministry will be held soon. More details
        will be shared here.</p>
      </div>
      <p>Add more news items here as they happen.</p>`,
  },
};

// ------------------------------------------------------------
// Showing pages (same idea as switching screens in exp.js)
// ------------------------------------------------------------
function showHome() {
  pageView.hidden = true;
  homeView.hidden = false;
  document.title = "RCCG - The Redeemed Christian Church of God";
  window.scrollTo({ top: 0 });
}

function showPage(page) {
  pageTitle.textContent = page.title;
  pageIntro.textContent = page.intro || "";
  pageBody.innerHTML = page.body;
  buildBreadcrumb(page);

  homeView.hidden = true;
  pageView.hidden = false;
  document.title = `${page.title} | RCCG`;
  window.scrollTo({ top: 0 });
}

function buildBreadcrumb(page) {
  const trail = [];
  let parentKey = page.parent;
  while (parentKey) {
    trail.unshift(parentKey);
    parentKey = pages[parentKey].parent;
  }

  breadcrumb.innerHTML = "";
  const home = document.createElement("a");
  home.href = "#";
  home.textContent = "Home";
  home.dataset.page = "home";
  breadcrumb.appendChild(home);

  trail.forEach((key) => {
    const link = document.createElement("a");
    link.href = `#/${key}`;
    link.textContent = pages[key].title;
    link.dataset.page = key;
    breadcrumb.append(" / ", link);
  });
  breadcrumb.append(" / ");
  const current = document.createElement("span");
  current.textContent = page.title;
  current.setAttribute("aria-current", "page");
  breadcrumb.appendChild(current);
}

function showSearchResults(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = Object.entries(pages).filter(([, page]) => {
    const text = `${page.title} ${page.intro} ${page.keywords}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  const results = {
    title: "Search results",
    intro: query ? `Results for “${query}”` : "Type something to search.",
    body: matches.length
      ? linkCards(matches.map(([key, page]) => [key, page.title, page.intro]))
      : `<p>No pages matched that search. Try a different word, such as
         “give”, “contact” or “men”.</p>`,
  };
  // the query is user text, so it is set with textContent inside showPage
  showPage(results);
}

// ------------------------------------------------------------
// Routing: the address bar holds the page, e.g. index.html#/history,
// so the browser's Back button works and pages can be bookmarked.
// ------------------------------------------------------------
function goTo(key) {
  const target = key === "home" ? "" : `#/${key}`;
  if (window.location.hash === target) {
    render(); // already there: just refresh the view
    return;
  }
  window.location.hash = target;
}

function render() {
  const hash = window.location.hash;

  if (hash === "" || hash === "#") {
    showHome();
    return;
  }
  if (!hash.startsWith("#/")) return; // e.g. #top for the back-to-top arrow

  const [key, arg] = hash.slice(2).split("/");
  if (key === "search") {
    showSearchResults(decodeURIComponent(arg || ""));
  } else if (pages[key]) {
    showPage(pages[key]);
  } else {
    showPage({
      title: "Page not found",
      intro: "That page does not exist.",
      body: `<a class="btn" href="#" data-page="home">Back to home</a>`,
    });
  }
}

// ------------------------------------------------------------
// Event listeners
// ------------------------------------------------------------

// Every link that has an id in linkRoutes
Object.entries(linkRoutes).forEach(([id, key]) => {
  const link = document.getElementById(id);
  if (!link) return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    goTo(key);
  });
});

// Links created inside pages (cards, breadcrumb, buttons)
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-page]");
  if (!link) return;
  event.preventDefault();
  goTo(link.dataset.page);
});

// Search box
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim();
  if (!query) return;
  window.location.hash = `#/search/${encodeURIComponent(query)}`;
});

window.addEventListener("hashchange", render);

// Open the right page when the site loads (e.g. from a bookmark)
render();
