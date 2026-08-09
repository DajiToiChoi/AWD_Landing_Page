const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#navigation');
const toast = document.querySelector('.toast');
let timer;

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
  nav.classList.toggle('open', open);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  menu.classList.remove('open');
  nav.classList.remove('open');
}));

const consultForm = document.querySelector('#consult-form');
document.querySelectorAll('.contact button span').forEach(icon => icon.remove());
consultForm?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const name = new FormData(form).get('name');
  form.reset();
  toast.textContent = `Cảm ơn ${name}. AWD Việt Nam sẽ liên hệ lại trong thời gian sớm nhất.`;
  toast.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove('show'), 3200);
});

const detailRoutes = {"Giới thiệu":"gioi-thieu/index.html","Năng lực":"nang-luc/index.html","Dịch vụ":"dich-vu/index.html","Khách hàng":"khach-hang/index.html","Quy trình":"quy-trinh/index.html","Chuyên gia":"chuyen-gia/index.html"};
document.querySelectorAll('nav a, footer a, .directory-grid a').forEach(link => {
  const label = (link.querySelector('strong')?.textContent || link.textContent).trim();
  if (detailRoutes[label]) link.href = detailRoutes[label];
});

const expertsHeading = document.querySelector('.experts h2');
if (expertsHeading) {
  expertsHeading.innerHTML = 'Mạng lưới <span>30+ chuyên gia</span>';
  const expertsLead = document.querySelector('.experts .lead');
  if (expertsLead) expertsLead.textContent = 'Kinh nghiệm đa dạng trong sản xuất công nghiệp, chế biến thực phẩm, y tế, dịch vụ và công nghệ.';
}
