/* ===== EDIT THIS PART TO MAKE IT YOURS ===== */
const SHOP = {
  name: "My Food Shop",
  logo: "",            // e.g. "logo.png" (file in the same folder)
  heroPhoto: "",       // e.g. "hero.jpg"
  telegram: "",        // your Telegram username, without @
  address: "Your address",
  hours: "Your opening hours",
  phone: "Your phone number",
  color: "#2f6b3c"
};
const MENU = [ // sample dishes: replace with yours
  {en:"Chicken rice bowl", km:"បាយសាច់មាន់", cat:"food",  price:3.50, photo:"", icon:"🍗"},
  {en:"Green salad",       km:"សាឡាត់បន្លែ",   cat:"food",  price:2.75, photo:"", icon:"🥗"},
  {en:"Grilled fish set",  km:"ឈុតត្រីអាំង",    cat:"food",  price:4.50, photo:"", icon:"🐟"},
  {en:"Orange juice",      km:"ទឹកក្រូច",      cat:"drink", price:1.75, photo:"", icon:"🍊"},
  {en:"Watermelon juice",  km:"ទឹកឪឡឹក",     cat:"drink", price:1.50, photo:"", icon:"🍉"},
  {en:"Weekly lunch pack (5 meals)", km:"កញ្ចប់អាហារថ្ងៃត្រង់ ៥ពេល", cat:"pack", price:16, photo:"", icon:"📦"}
];
/* =========================================== */

const T = {
  en:{where:"Visit us",hours:"Opening hours",call:"Call us",ask:"Have a question?",chat:"Chat on Telegram",badge:"Fresh every day",title:"Good food, delivered to your door",sub:"Healthy meals and fresh juice, made to order.",order:"Order now",f1:"Fresh ingredients",f2:"Delivery",f3:"Made to order",menu:"Our menu",all:"All",food:"Food",drink:"Drinks",pack:"Weekly packs",add:"Add",cart:"Your order",close:"Close",send:"Send order",empty:"Your cart is empty",name:"Your name",phone:"Phone number",addr:"Delivery address",total:"Total",nogo:"Ordering is not set up yet.",copied:"Order copied. Paste it into the Telegram chat and send."},
  km:{where:"ទីតាំង",hours:"ម៉ោងបើក",call:"ទំនាក់ទំនង",ask:"មានសំណួរទេ?",chat:"ជជែកតាម Telegram",badge:"ស្រស់រាល់ថ្ងៃ",title:"អាហារឆ្ងាញ់ ដឹកដល់ផ្ទះអ្នក",sub:"អាហារសុខភាព និងទឹកផ្លែឈើស្រស់ៗ។",order:"កុម្ម៉ង់ឥឡូវ",f1:"គ្រឿងផ្សំស្រស់",f2:"ដឹកជញ្ជូន",f3:"ធ្វើតាមកុម្ម៉ង់",menu:"មុខម្ហូប",all:"ទាំងអស់",food:"អាហារ",drink:"ភេសជ្ជៈ",pack:"កញ្ចប់ប្រចាំសប្តាហ៍",add:"បន្ថែម",cart:"ការកុម្ម៉ង់របស់អ្នក",close:"បិទ",send:"ផ្ញើការកុម្ម៉ង់",empty:"មិនទាន់មានមុខម្ហូប",name:"ឈ្មោះ",phone:"លេខទូរស័ព្ទ",addr:"អាសយដ្ឋានដឹកជញ្ជូន",total:"សរុប",nogo:"ការកុម្ម៉ង់មិនទាន់ដំណើរការ។",copied:"បានចម្លង។ សូមបិទភ្ជាប់ក្នុង Telegram ហើយផ្ញើ។"}
};

let lang = "en", cat = "all";
const cart = {};
const $ = id => document.getElementById(id);
const money = n => "$" + n.toFixed(2);

// Shows the photo if it loads, otherwise the emoji or letter
function picture(box, src, fallback){
  box.textContent = fallback;
  if(src){
    const img = new Image();
    img.alt = "";
    img.onload = () => box.replaceChildren(img);
    img.src = src;
  }
}
function el(tag, text, cls){
  const e = document.createElement(tag);
  e.textContent = text || "";
  if(cls) e.className = cls;
  return e;
}
function btn(text, fn, cls = ""){
  const b = el("button", text, "btn " + cls);
  b.type = "button";
  b.onclick = fn;
  return b;
}
const total = () => MENU.reduce((sum, m, i) => sum + m.price * (cart[i] || 0), 0);

function change(i, n){
  cart[i] = Math.max(0, (cart[i] || 0) + n);
  drawCart();
}

function drawMenu(){
  const t = T[lang];
  $("tabs").replaceChildren(...["all","food","drink","pack"].map(c =>
    btn(t[c], () => { cat = c; drawMenu(); }, c === cat ? "" : "light")));
  $("items").replaceChildren(...MENU.map((m, i) => [m, i])
    .filter(([m]) => cat === "all" || m.cat === cat)
    .map(([m, i]) => {
      const card = el("div", "", "card"), pic = el("div", "", "photo"), row = el("div", "", "row");
      picture(pic, m.photo, m.icon);
      row.append(el("strong", money(m.price)), btn("+ " + t.add, () => change(i, 1)));
      card.append(pic, el("h3", m[lang]), row);
      return card;
    }));
}

function drawCart(){
  const t = T[lang];
  const lines = MENU.map((m, i) => {
    if(!cart[i]) return null;
    const row = el("div", "", "row"), ctl = el("div");
    ctl.append(btn("−", () => change(i, -1), "light"), " " + cart[i] + " ", btn("+", () => change(i, 1), "light"));
    row.append(el("span", m[lang]), ctl);
    return row;
  }).filter(Boolean);
  $("lines").replaceChildren(...(lines.length ? lines : [el("p", t.empty)]), el("h3", t.total + ": " + money(total())));
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  $("open").textContent = "🛒 " + t.cart + " · " + count + " · " + money(total());
}

function drawAll(){
  const t = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t[e.dataset.t]);
  $("cname").placeholder = t.name;
  $("phone").placeholder = t.phone;
  $("addr").placeholder = t.addr;
  $("lang").textContent = lang === "en" ? "ខ្មែរ" : "English";
  drawMenu();
  drawCart();
}

$("lang").onclick = () => { lang = lang === "en" ? "km" : "en"; drawAll(); };
$("open").onclick = () => { $("status").textContent = ""; $("cart").showModal(); };
$("close").onclick = () => $("cart").close();
$("form").onsubmit = e => {
  e.preventDefault();
  const t = T[lang];
  if(!total()){ $("status").textContent = t.empty; return; }
  if(!SHOP.telegram){ $("status").textContent = t.nogo; return; }
  const msg = MENU.map((m, i) => cart[i] ? cart[i] + " x " + m[lang] : null).filter(Boolean)
    .concat(t.total + ": " + money(total()), $("cname").value, $("phone").value, $("addr").value).join("\n");
  if(navigator.clipboard) navigator.clipboard.writeText(msg).then(() => $("status").textContent = t.copied).catch(() => {});
  window.open("https://t.me/" + SHOP.telegram + "?text=" + encodeURIComponent(msg), "_blank");
};

document.title = SHOP.name;
document.documentElement.style.setProperty("--main", SHOP.color);
$("name").textContent = SHOP.name;
$("info").textContent = "© " + new Date().getFullYear() + " " + SHOP.name;
$("address").textContent = SHOP.address;
$("opening").textContent = SHOP.hours;
$("tel").textContent = SHOP.phone;
if(SHOP.telegram) $("chat").href = "https://t.me/" + SHOP.telegram;
else $("chat").hidden = true;
$("theme").onclick = () => {
  const dark = document.body.classList.toggle("dark");
  $("theme").textContent = dark ? "☀️" : "🌙";
};
picture($("logo"), SHOP.logo, SHOP.name.charAt(0));
picture($("hero"), SHOP.heroPhoto, "🥗");
drawAll();
