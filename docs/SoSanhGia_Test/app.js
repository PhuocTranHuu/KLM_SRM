// Initialize default sources
const DEFAULT_SOURCES = [
  { id: 'websosanh', name: 'Websosanh', desc: 'Cào dữ liệu so sánh giá thật', enabled: true, real: true, url: 'https://websosanh.vn' },
  { id: 'dmx', name: 'Điện Máy Xanh', desc: 'Cào dữ liệu Điện Máy Xanh thật', enabled: true, real: true, url: 'https://www.dienmayxanh.com' }
];

// Load sources from localStorage or use defaults
let SOURCES = [];
try {
  const stored = localStorage.getItem('priceScoutSources');
  if (stored) {
    SOURCES = JSON.parse(stored);
  } else {
    SOURCES = [...DEFAULT_SOURCES];
  }
} catch (e) {
  SOURCES = [...DEFAULT_SOURCES];
}

const els = {
  form: document.querySelector('#searchForm'),
  q: document.querySelector('#queryInput'),
  sources: document.querySelector('#sourceList'),
  sourceCount: document.querySelector('#sourceCount'),
  log: document.querySelector('#statusLog'),
  grid: document.querySelector('#resultsGrid'),
  title: document.querySelector('#resultTitle'),
  offerCount: document.querySelector('#offerCount'),
  bestPrice: document.querySelector('#bestPrice'),
  
  // Custom source form elements
  toggleAddSourceBtn: document.querySelector('#toggleAddSourceBtn'),
  addSourceForm: document.querySelector('#addSourceForm'),
  newSourceName: document.querySelector('#newSourceName'),
  newSourceUrl: document.querySelector('#newSourceUrl'),
  cancelAddSourceBtn: document.querySelector('#cancelAddSourceBtn')
};

const fmt = n => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(n);
const fallbackImg = 'https://img.websosanh.vn/v2/users/root_product/images/smart-tivi-lg-4k-65-inch-65ua8/08e9f58675bf4.jpg?width=300';

function log(s) {
  els.log.innerHTML += (els.log.innerHTML ? '<br>' : '') + s;
  els.log.scrollTop = els.log.scrollHeight;
}

function clearLog() {
  els.log.innerHTML = '';
}

function saveSources() {
  try {
    localStorage.setItem('priceScoutSources', JSON.stringify(SOURCES));
  } catch (e) {
    console.error('Lỗi khi lưu nguồn vào localStorage:', e);
  }
}

function renderSources() {
  els.sources.innerHTML = '';
  SOURCES.forEach((src, idx) => {
    const t = document.querySelector('#sourceTpl').content.cloneNode(true);
    const cb = t.querySelector('input');
    cb.checked = src.enabled;
    cb.onchange = () => {
      src.enabled = cb.checked;
      saveSources();
      renderSources();
    };
    t.querySelector('b').textContent = src.name;
    t.querySelector('small').textContent = src.desc;
    
    // Add deletion button for custom sources
    if (src.id.startsWith('custom_')) {
      const delBtn = document.createElement('span');
      delBtn.className = 'delete-source';
      delBtn.innerHTML = '&times;';
      delBtn.title = 'Xóa nguồn này';
      delBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (confirm(`Bạn có chắc chắn muốn xóa nguồn "${src.name}"?`)) {
          SOURCES.splice(idx, 1);
          saveSources();
          renderSources();
        }
      };
      t.querySelector('.source-item').appendChild(delBtn);
    }
    
    els.sources.appendChild(t);
  });
  els.sourceCount.textContent = SOURCES.filter(s => s.enabled).length + ' nguồn bật';
}

// Custom Source form toggles
els.toggleAddSourceBtn.addEventListener('click', () => {
  els.addSourceForm.classList.remove('hidden');
  els.toggleAddSourceBtn.classList.add('hidden');
  els.newSourceName.focus();
});

els.cancelAddSourceBtn.addEventListener('click', () => {
  els.addSourceForm.classList.add('hidden');
  els.toggleAddSourceBtn.classList.remove('hidden');
  els.addSourceForm.reset();
});

els.addSourceForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = els.newSourceName.value.trim();
  const url = els.newSourceUrl.value.trim();
  
  if (name && url) {
    const newSrc = {
      id: 'custom_' + Date.now(),
      name: name,
      desc: 'URL: ' + url.replace(/^https?:\/\/(www\.)?/, ''),
      enabled: true,
      real: true,
      url: url
    };
    SOURCES.push(newSrc);
    saveSources();
    renderSources();
    
    els.addSourceForm.classList.add('hidden');
    els.toggleAddSourceBtn.classList.remove('hidden');
    els.addSourceForm.reset();
    log(`Đã thêm nguồn mới: "${name}" thành công.`);
  }
});

// Construct search url based on domain
function getSearchUrl(baseUrl, q) {
  let url = baseUrl.trim();
  if (url.includes('{q}')) {
    return url.replace('{q}', encodeURIComponent(q));
  }
  if (url.includes('{query}')) {
    return url.replace('{query}', encodeURIComponent(q));
  }
  
  // Strip trailing slash
  url = url.replace(/\/$/, '');
  if (url.includes('websosanh.vn')) return `https://websosanh.vn/s/${encodeURIComponent(q)}.htm`;
  if (url.includes('dienmayxanh.com')) return `https://www.dienmayxanh.com/tim-kiem?key=${encodeURIComponent(q)}`;
  if (url.includes('tiki.vn')) return `https://tiki.vn/search?q=${encodeURIComponent(q)}`;
  
  // Default search path fallback
  return `${url}/search?q=${encodeURIComponent(q)}`;
}

// Generic HTML Parser for custom sources
function parseGenericHtml(html, sourceName, baseUrl) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const offers = [];
  
  const priceRegex = /(\d{1,3}(?:[.,]\d{3})+)\s*(?:đ|VND|₫)/i;
  
  // Find product containers on the page
  const containers = doc.querySelectorAll('[class*="product"], [class*="item"], [class*="card"], li, div.col');
  const processedContainers = new Set();
  
  containers.forEach(container => {
    if (container.querySelectorAll('[class*="product"], [class*="item"]').length > 4) {
      return;
    }
    
    if (processedContainers.has(container)) return;
    
    const priceTextEl = container.querySelector('span, p, strong, b, [class*="price"]');
    if (!priceTextEl) return;
    const text = priceTextEl.textContent.trim();
    const match = text.match(priceRegex);
    if (!match) return;
    
    const priceVal = parseInt(match[1].replace(/\D/g, '')) || 0;
    if (priceVal < 10000) return;
    
    let title = '';
    const titleEl = container.querySelector('h3, h4, h2, [class*="title"], [class*="name"]');
    if (titleEl) {
      title = titleEl.textContent.trim();
    } else {
      const textElements = container.querySelectorAll('a, p, span');
      for (const el of textElements) {
        const t = el.textContent.trim();
        if (t.length > 15 && t.length < 150 && !t.includes('đ') && !t.includes('VND')) {
          title = t;
          break;
        }
      }
    }
    
    if (!title || title.length > 200) return;
    
    let url = baseUrl;
    const a = container.querySelector('a') || container.closest('a');
    if (a && a.getAttribute('href')) {
      const href = a.getAttribute('href');
      url = href.startsWith('http') ? href : (baseUrl.replace(/\/$/, '') + (href.startsWith('/') ? '' : '/') + href);
    }
    
    let image = fallbackImg;
    const img = container.querySelector('img');
    if (img) {
      const dataSrc = img.getAttribute('data-src') || img.getAttribute('data-original') || img.getAttribute('src');
      if (dataSrc && !dataSrc.startsWith('data:image')) {
        image = dataSrc;
        if (image.startsWith('//')) image = 'https:' + image;
        if (!image.startsWith('http')) {
          image = baseUrl.replace(/\/$/, '') + (image.startsWith('/') ? '' : '/') + image;
        }
      }
    }
    
    processedContainers.add(container);
    
    if (!offers.some(o => o.title === title)) {
      offers.push({
        source: sourceName,
        merchant: sourceName,
        title,
        price: priceVal,
        image,
        url,
        verified: false,
        meta: 'Cào tự động (Nguồn bổ sung)'
      });
    }
  });
  
  return offers;
}

// Websosanh HTML parser
async function fetchWebsosanh(q) {
  log('Đang cào dữ liệu từ Websosanh...');
  const searchUrl = getSearchUrl('https://websosanh.vn', q);
  try {
    const res = await fetch('https://r.jina.ai/' + searchUrl, {
      headers: { 'X-Return-Format': 'html' }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const items = doc.querySelectorAll('.product-single');
    const offers = [];
    
    items.forEach(item => {
      const nameEl = item.querySelector('.product-single-name');
      if (!nameEl) return;
      const title = nameEl.textContent.trim();
      
      let url = '';
      const a = nameEl.querySelector('a') || nameEl;
      if (a && a.getAttribute('href')) {
        url = a.getAttribute('href');
        if (url.startsWith('/')) {
          url = 'https://websosanh.vn' + url;
        }
      }
      
      const priceEl = item.querySelector('.product-single-price');
      if (!priceEl) return;
      const priceText = priceEl.textContent.replace(/\D/g, '');
      const price = parseInt(priceText) || 0;
      
      let merchant = 'Websosanh';
      let verified = false;
      const merchantEl = item.querySelector('.product-single-merchant');
      if (merchantEl) {
        if (merchantEl.classList.contains('compare')) {
          merchant = merchantEl.textContent.trim().replace(/\s+/g, ' ');
          verified = true;
        } else {
          const merchantNameEl = item.querySelector('.merchant-name');
          merchant = merchantNameEl ? merchantNameEl.textContent.trim() : merchantEl.textContent.trim();
        }
      }
      
      const img = item.querySelector('img');
      let image = fallbackImg;
      if (img) {
        const dataSrc = img.getAttribute('data-src') || img.getAttribute('data-original') || img.getAttribute('data-lazy-src');
        const src = img.getAttribute('src');
        if (dataSrc && !dataSrc.startsWith('data:image')) {
          image = dataSrc;
        } else if (src && !src.startsWith('data:image')) {
          image = src;
        }
        if (image.startsWith('//')) {
          image = 'https:' + image;
        }
      }
      
      if (title && price) {
        offers.push({
          source: 'Websosanh',
          merchant,
          title,
          price,
          image,
          url,
          verified,
          meta: verified ? 'So sánh giá • Đầy đủ nơi bán' : 'Cửa hàng trực tiếp'
        });
      }
    });
    
    log(`Websosanh: Cào thành công ${offers.length} ưu đãi.`);
    return offers;
  } catch (err) {
    console.error(err);
    log(`Lỗi Websosanh: ${err.message}`);
    return [];
  }
}

// Điện Máy Xanh HTML parser
async function fetchDmx(q) {
  log('Đang cào dữ liệu từ Điện Máy Xanh...');
  const searchUrl = getSearchUrl('https://www.dienmayxanh.com', q);
  try {
    const res = await fetch('https://r.jina.ai/' + searchUrl, {
      headers: { 'X-Return-Format': 'html' }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const items = doc.querySelectorAll('li.item, .listproduct li');
    const offers = [];
    
    items.forEach(item => {
      const linkEl = item.querySelector('a.main-contain') || item.querySelector('a');
      if (!linkEl) return;
      
      const title = linkEl.getAttribute('data-name') || item.querySelector('.product-title')?.textContent.trim() || item.querySelector('h3')?.textContent.trim();
      if (!title || title.toLowerCase() === 'deal tốt chốt ngay') return;
      
      let price = 0;
      const priceAttr = linkEl.getAttribute('data-price');
      if (priceAttr) {
        price = parseFloat(priceAttr);
      } else {
        const priceEl = item.querySelector('.price, .item-price, strong');
        if (priceEl) {
          price = parseInt(priceEl.textContent.replace(/\D/g, '')) || 0;
        }
      }
      
      const img = item.querySelector('img.thumb, img');
      let image = fallbackImg;
      if (img) {
        const dataSrc = img.getAttribute('data-src') || img.getAttribute('src');
        if (dataSrc) image = dataSrc;
      }
      
      let url = linkEl.getAttribute('href') || '';
      if (url && !url.startsWith('http')) {
        url = 'https://www.dienmayxanh.com' + url;
      }
      
      if (title && price) {
        offers.push({
          source: 'Điện Máy Xanh',
          merchant: 'Điện Máy Xanh',
          title,
          price,
          image,
          url,
          verified: true,
          meta: 'Nhà bán lẻ chính hãng'
        });
      }
    });
    
    log(`Điện Máy Xanh: Cào thành công ${offers.length} sản phẩm.`);
    return offers;
  } catch (err) {
    console.error(err);
    log(`Lỗi Điện Máy Xanh: ${err.message}`);
    return [];
  }
}

// Fetch dynamic custom source
async function fetchCustomSource(src, q) {
  // Special exception for Tiki: it uses client-side rendering (React),
  // but has an open public REST API which we can scrape via Jina json reader!
  if (src.url.includes('tiki.vn')) {
    const searchUrl = `https://tiki.vn/api/v2/products?limit=24&q=${encodeURIComponent(q)}`;
    log(`Đang cào dữ liệu từ "${src.name}" (qua Tiki API)...`);
    try {
      const res = await fetch('https://r.jina.ai/' + searchUrl, {
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const jsonRes = await res.json();
      const rawContent = jsonRes.data?.content || '';
      const tikiData = JSON.parse(rawContent);
      const offers = [];
      if (tikiData && Array.isArray(tikiData.data)) {
        tikiData.data.forEach(item => {
          offers.push({
            source: src.name,
            merchant: item.seller_name || 'Tiki',
            title: item.name,
            price: item.price || 0,
            image: item.thumbnail_url || fallbackImg,
            url: item.url_path ? `https://tiki.vn/${item.url_path}` : `https://tiki.vn/search?q=${encodeURIComponent(q)}`,
            verified: item.seller_name === 'Tiki Trading',
            meta: item.brand_name ? `Thương hiệu: ${item.brand_name}` : 'Nhà bán trên Tiki'
          });
        });
      }
      log(`"${src.name}": Cào thành công ${offers.length} sản phẩm.`);
      return offers;
    } catch (err) {
      console.error(err);
      log(`Lỗi từ "${src.name}" (Tiki API): ${err.message}`);
      return [];
    }
  }

  // Generic HTML source fetching
  const searchUrl = getSearchUrl(src.url, q);
  log(`Đang cào dữ liệu từ "${src.name}" (Generic HTML)...`);
  try {
    const res = await fetch('https://r.jina.ai/' + searchUrl, {
      headers: { 'X-Return-Format': 'html' }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const offers = parseGenericHtml(html, src.name, src.url);
    log(`"${src.name}": Cào thành công ${offers.length} sản phẩm.`);
    return offers;
  } catch (err) {
    console.error(err);
    log(`Lỗi từ "${src.name}": ${err.message}`);
    return [];
  }
}

async function search(q) {
  clearLog();
  const active = SOURCES.filter(s => s.enabled);
  log(`Bắt đầu tìm kiếm sản phẩm: "${q}"...`);
  
  if (active.length === 0) {
    log('Vui lòng chọn ít nhất 1 nguồn dữ liệu để quét.');
    renderResults(q, []);
    return;
  }
  
  log(`Nguồn kích hoạt: ${active.map(s => s.name).join(', ')}`);
  let offers = [];
  
  for (const s of active) {
    try {
      if (s.id === 'websosanh') {
        const res = await fetchWebsosanh(q);
        offers.push(...res);
      } else if (s.id === 'dmx') {
        const res = await fetchDmx(q);
        offers.push(...res);
      } else if (s.id.startsWith('custom_')) {
        const res = await fetchCustomSource(s, q);
        offers.push(...res);
      }
    } catch (e) {
      log(`Lỗi khi quét ${s.name}: ${e.message}`);
    }
  }
  
  offers = offers.sort((a, b) => a.price - b.price);
  renderResults(q, offers);
  
  if (offers.length > 0) {
    log(`Hoàn tất! Tìm thấy tổng cộng ${offers.length} ưu đãi.`);
    log(`Giá rẻ nhất: <b>${fmt(offers[0].price)}</b> tại <b>${offers[0].merchant}</b>`);
  } else {
    log('Không tìm thấy kết quả nào từ các nguồn thật.');
  }
}

function renderResults(q, offers) {
  els.title.textContent = `Kết quả so sánh cho: ${q}`;
  els.offerCount.textContent = offers.length + ' ưu đãi';
  els.bestPrice.textContent = offers[0] ? fmt(offers[0].price) : '—';
  
  els.grid.innerHTML = '';
  
  if (!offers.length) {
    els.grid.innerHTML = '<div class="empty">Không tìm thấy sản phẩm nào từ các nguồn đã chọn. Vui lòng kiểm tra lại kết nối mạng hoặc thử từ khóa khác.</div>';
    return;
  }
  
  offers.forEach(o => {
    const t = document.querySelector('#cardTpl').content.cloneNode(true);
    t.querySelector('img').src = o.image;
    t.querySelector('img').alt = o.title;
    t.querySelector('.merchant').textContent = o.merchant;
    t.querySelector('.badge').textContent = o.verified ? 'xác minh' : o.source;
    
    if (o.verified) {
      t.querySelector('.badge').classList.add('verified-badge');
    }
    
    t.querySelector('h3').textContent = o.title;
    t.querySelector('.price').textContent = fmt(o.price);
    t.querySelector('.meta').textContent = o.meta || '';
    t.querySelector('.visit').href = o.url;
    
    els.grid.appendChild(t);
  });
}

els.form.addEventListener('submit', e => {
  e.preventDefault();
  const q = els.q.value.trim();
  if (q) search(q);
});

// Run initial search
renderSources();
search(els.q.value.trim());
