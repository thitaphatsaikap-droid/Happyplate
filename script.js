const productsData = [
    {id:1,name:"เค้กช็อกโกแลต",price:120,cat:"ของหวาน",shopName:"Velvet Sugar",img:"img/เค้กช็อกโกแลต.jpg"},
    {id:2,name:"เค้กบลูเบอร์รี่",price:120,cat:"ของหวาน",shopName:"Velvet Sugar",img:"img/เค้กบลูเบอร์รี่.jpg"},
    {id:3,name:"เค้กสตอเบอร์รี่",price:120,cat:"ของหวาน",shopName:"Velvet Sugar",img:"img/เค้กสตอเบอร์รี่.jpg"},
    {id:4,name:"ชีสเค้ก",price:140,cat:"ของหวาน",shopName:"Velvet Sugar",img:"img/ชีสเค้ก.jpg"},
    {id:5,name:"ทาร์ตผลไม้",price:90,cat:"ของหวาน",shopName:"Velvet Sugar",img:"img/ทาร์ตผลไม้.jpg"},
    {id:6,name:"ไอกรีมช็อกโกแลต",price:35,cat:"ของหวาน",shopName:"Velvet Sugar",img:"img/ไอกรีมช็อกโกแลต.jpg"},
    {id:7,name:"ไอกรีมบลูเบอร์รี่",price:35,cat:"ของหวาน",shopName:"Velvet Sugar",img:"img/ไอกรีมบลูเบอร์รี่.jpg"},
    {id:8,name:"ไอกรีมสตอเบอร์รี่",price:35,cat:"ของหวาน",shopName:"Velvet Sugar",img:"img/ไอกรีมสตอเบอร์รี่.jpg"},
    {id:9,name:"บิงซูนมสด",price:140,cat:"ของหวาน",shopName:"Velvet Sugar",img:"img/บิงซูนมสด.jpg"},
    {id:10,name:"บิงซูไข่มุก",price:140,cat:"ของหวาน",shopName:"Velvet Sugar",img:"img/บิงซูไข่มุก.jpg"},
    {id:11,name:"ยำวุ้นเส้น", price:130, cat:"ยำ", shopName:"YumYum Land", img:"img/ยำวุ้นเส้น.jpg"},
    {id:12,name:"ยำมาม่า", price:130, cat:"ยำ", shopName:"YumYum Land", img:"img/ยำมาม่า.jpg"},
    {id:13,name:"ยำหมูยอ", price:120, cat:"ยำ", shopName:"YumYum Land", img:"img/ยำหมูยอ.jpg"},
    {id:14,name:"ยำไข่เค็ม", price:120, cat:"ยำ", shopName:"YumYum Land", img:"img/ยำไข่เค็ม.jpg"},
    {id:15,name:"ยำไข่เยี่ยวม้า", price:130, cat:"ยำ", shopName:"YumYum Land", img:"img/ยำไข่เยี่ยวม้า.jpg"},
    {id:16,name:"ยำปูม้า", price:150, cat:"ยำ", shopName:"YumYum Land", img:"img/ยำปูม้า.jpg"},
    {id:17,name:"ยำกุ้งสด", price:150, cat:"ยำ", shopName:"YumYum Land", img:"img/ยำกุ้งสด.jpg"},
    {id:18,name:"ยำแซลมอน", price:170, cat:"ยำ", shopName:"YumYum Land", img:"img/ยำปลาแซลมอน.jpg"},
    {id:19,name:"ยำหอยแครง", price:170, cat:"ยำ", shopName:"YumYum Land", img:"img/ยำหอยแครง.jpg"},
    {id:20,name:"ยำทะเลรวม", price:200, cat:"ยำ", shopName:"YumYum Land", img:"img/ยำทะเลรวม.jpg"},
    {id:21,name:"แกงจืดสาหร่ายเต้าหู้&ข้าวกล้อง", price:110, cat:"สุขภาพ", shopName:"Smart Eat", img:"img/แกงจืดสาหร่ายเต้าหู้&ข้าวกล้อง.jpg"},
    {id:22,name:"ไก่อบสมุนไพร&ข้าวกล้อง", price:130, cat:"สุขภาพ", shopName:"Smart Eat", img:"img/ไก่อบสมุนไพร&ข้าวกล้อง.jpg"},
    {id:23,name:"ข้าวไรซ์เบอร์รี่&ปลาย่าง", price:120, cat:"สุขภาพ", shopName:"Smart Eat", img:"img/ข้าวไรซ์เบอร์รี่&ปลาย่าง.jpg"},
    {id:24,name:"แซลมอนย่างเกลือ&ซอสโชยุโซเดียมต่ำ", price:135, cat:"สุขภาพ", shopName:"Smart Eat", img:"img/แซลมอนย่างเกลือ&ซอสโชยุโซเดียมต่ำ.jpg"},
    {id:25,name:"เต้าหู้นึ่งซีอี๊ว", price:50, cat:"สุขภาพ", shopName:"Smart Eat", img:"img/เต้าหู้นึ่งซีอี๊ว.jpg"},
    {id:26,name:"ปลานึ่งสมุนไพร&ข้าวกล้อง", price:120, cat:"สุขภาพ", shopName:"Smart Eat", img:"img/ปลานึ่งสมุนไพร&ข้าวกล้อง.jpg"},
    {id:27,name:"สเต๊กอกไก่&ผักนึ่ง", price:140, cat:"สุขภาพ", shopName:"Smart Eat", img:"img/สเต๊กอกไก่&ผักนึ่ง.jpg"},
    {id:28,name:"สลัดไข่ต้มอโวคาโด้", price:95, cat:"สุขภาพ", shopName:"Smart Eat", img:"img/สลัดไข่ต้มอโวคาโด้.jpg"},
    {id:29,name:"สลัดอกไก่ย่าง", price:80, cat:"สุขภาพ", shopName:"Smart Eat", img:"img/สลัดอกไก่ย่าง.jpg"},
    {id:30,name:"ผัดผักรวม", price:60, cat:"สุขภาพ", shopName:"Smart Eat", img:"img/ผัดผักรวม.jpg"},
    {id:31,name:"ข้าวกะเพราหมูสับไข่ดาว", price:90, cat:"จานเดียว", shopName:"Dish Day", img:"img/ข้าวกะเพราหมูสับไข่ดาว.jpg"},
    {id:32,name:"ข้าวกะเพราหมูสับไข่เยี่ยวม้า", price:105, cat:"จานเดียว", shopName:"Dish Day", img:"img/ข้าวกะเพราหมูสับไข่เยี่ยวม้า.jpg"},
    {id:33,name:"ข้าวขาหมู", price:95, cat:"จานเดียว", shopName:"Dish Day", img:"img/ข้าวขาหมู.jpg"},
    {id:34,name:"ข้าวผัดกุ้ง", price:115, cat:"จานเดียว", shopName:"Dish Day", img:"img/ข้าวผัดกุ้ง.jpg"},
    {id:35,name:"ข้าวผัดหมู", price:80, cat:"จานเดียว", shopName:"Dish Day", img:"img/ข้าวผัดหมู.jpg"},
    {id:36,name:"ข้าวมันไก่", price:90, cat:"จานเดียว", shopName:"Dish Day", img:"img/ข้าวมันไก่.jpg"},
    {id:37,name:"ต้มแซ่บ", price:115, cat:"จานเดียว", shopName:"Dish Day", img:"img/ต้มแซ่บ.jpg"},
    {id:38,name:"ต้มยำกุ้ง", price:135, cat:"จานเดียว", shopName:"Dish Day", img:"img/ต้มยำกุ้ง.jpg"},
    {id:39,name:"ผัดคะน้าหมูกรอบ", price:110, cat:"จานเดียว", shopName:"Dish Day", img:"img/ผัดคะน้าหมูกรอบ.jpg"},
    {id:40,name:"ผัดหอยลาย", price:110, cat:"จานเดียว", shopName:"Dish Day", img:"img/ผัดหอยลาย.jpg"},
    {id:41,name:"ไก่ป๊อป", price:70, cat:"ทานเล่น", shopName:"Dish Day", img:"img/ไก่ป๊อป.jpg"},
    {id:42,name:"ข้าวโพดชุบแป้งทอด", price:60, cat:"ทานเล่น", shopName:"Dish Day", img:"img/ข้าวโพดชุบแป้งทอด.jpg"},
    {id:43,name:"ชีสบอล", price:100, cat:"ทานเล่น", shopName:"Dish Day", img:"img/ชีสบอล.jpg"},
    {id:44,name:"เต้าหู้ทอด", price:60, cat:"ทานเล่น", shopName:"Dish Day", img:"img/เต้าหู้ทอด.jpg"},
    {id:45,name:"ทอดมันกุ้ง", price:90, cat:"ทานเล่น", shopName:"Dish Day", img:"img/ทอดมันกุ้ง.jpg"},
    {id:46,name:"นักเก็ตไก่", price:80, cat:"ทานเล่น", shopName:"Dish Day", img:"img/นักเก็ตไก่.jpg"},
    {id:47,name:"ปลาชุบแป้งทอด", price:80, cat:"ทานเล่น", shopName:"Dish Day", img:"img/ปลาชุบแป้งทอด.jpg"},
    {id:48,name:"เฟรนฟราย", price:60, cat:"ทานเล่น", shopName:"Dish Day", img:"img/เฟรนฟราย.jpg"},
    {id:49,name:"ลูกชิ้นทอด", price:60, cat:"ทานเล่น", shopName:"Dish Day", img:"img/ลูกชิ้นทอด.jpg"},
    {id:50,name:"ไส้กรอกทอด", price:60, cat:"ทานเล่น", shopName:"Dish Day", img:"img/ไส้กรอกทอด.jpg"},
    {id:51,name:"ลาเต้", price:50, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/ลาเต้.jpg"},
    {id:52,name:"มอคค่า", price:55, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/มอคค่า.jpg"},
    {id:53,name:"โกโก้", price:50, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/โกโก้.jpg"},
    {id:54,name:"ชาเขียว", price:50, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/ชาเขียว.jpg"},
    {id:55,name:"ชาไทย", price:50, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/ชาไทย.jpg"},
    {id:56,name:"แดงโซดา", price:50, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/แดงโซดา.jpg"},
    {id:57,name:"แตงโมปั่น", price:55, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/แตงโมปั่น.jpg"},
    {id:58,name:"มิ้นช็อก", price:55, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/มิ้นช็อก.jpg"},
    {id:59,name:"นมคาราเมล", price:55, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/นมคาราเมล.jpg"},
    {id:60,name:"นมชมพู", price:50, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/นมชมพู.jpg"},
    {id:61,name:"น้ำเบอร์รี่ปั่น", price:55, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/น้ำเบอร์รี่ปั่น.jpg"},
    {id:62,name:"น้ำส้มคั้นสด", price:50, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/น้ำส้มคั้นสด.jpg"},
    {id:63,name:"บลูเบอร์รี่ปั่น", price:55, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/บลูเบอร์รี่ปั่น.jpg"},
    {id:64,name:"มะนาวโซดา", price:50, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/มะนาวโซดา.jpg"},
    {id:65,name:"อโวคาโด้ปั่น", price:55, cat:"เครื่องดื่ม", shopName:"Milky Way Cafe", img:"img/อโวคาโด้ปั่น.jpg"},
];

const promoCodes = { "HAPPY10": { type: "percent", value: 10 }, "SAVE50": { type: "flat", value: 50 } };
let cart = []; let currentCat = "ทั้งหมด"; let searchTerm = ""; let appliedPromo = null;

function renderProducts() {
    const box = document.getElementById('products');
    const filtered = productsData.filter(p => {
        const matchCat = (currentCat === "ทั้งหมด" || p.cat === currentCat);
        const matchSearch = p.name.includes(searchTerm) || p.shopName.toLowerCase().includes(searchTerm.toLowerCase());
        return matchCat && matchSearch;
    });
    box.innerHTML = filtered.map(p => `
        <div class="product" onclick="openProductDetail(${p.id})">
            <div class="img-container">
                <img src="${p.img}" onerror="this.src='https://via.placeholder.com/300x300?text=Food'">
                <span style="position:absolute;top:8px;right:8px;background:rgba(255,255,255,0.9);padding:3px 8px;border-radius:10px;font-size:10px;font-weight:600;box-shadow:0 2px 5px rgba(0,0,0,0.1);">🏠 ${p.shopName}</span>
            </div>
            <h4>${p.name}</h4>
            <p>${p.price} บาท</p>
            <button onclick="event.stopPropagation(); addToCart(${p.id})">เพิ่มลงตะกร้า</button>
        </div>`).join('');
}

function handleSearch() { searchTerm = document.getElementById('searchInput').value; renderProducts(); }
function filterCat(cat) { currentCat = cat; renderCategories(); renderProducts(); }
function renderCategories() {
    const cats = ["ทั้งหมด", "ของหวาน", "ยำ", "สุขภาพ", "จานเดียว", "ทานเล่น", "เครื่องดื่ม"];
    document.getElementById('categoryBtns').innerHTML = cats.map(c => 
        `<button class="${currentCat === c ? 'active' : ''}" onclick="filterCat('${c}')">${c}</button>`).join('');
}

function showPayDetail(type) {
    const detailBox = document.getElementById('paymentDetails');
    const transfer = document.getElementById('transferDetail');
    const wallet = document.getElementById('walletDetail');
    const totalRaw = document.getElementById('totalText').innerText.split(' ')[0];

    detailBox.style.display = (type === 'cash') ? 'none' : 'block';
    transfer.style.display = (type === 'transfer') ? 'block' : 'none';
    wallet.style.display = (type === 'wallet') ? 'block' : 'none';

    if(type === 'transfer') {
        const qrImg = document.getElementById('qrCodeImg');
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=PROMPTPAY_0891234567_AMOUNT_${totalRaw}`;
    }
}

function applyPromo() {
    const code = document.getElementById('promoInput').value.toUpperCase();
    if (promoCodes[code]) { appliedPromo = { code, ...promoCodes[code] }; showToast("ใช้โค้ดส่วนลดสำเร็จ!"); }
    else { appliedPromo = null; showToast("โค้ดไม่ถูกต้อง"); }
    updateUI();
}

function addToCart(id, note = "") {
    const p = productsData.find(i => i.id === id);
    const exist = cart.find(i => i.id === id && i.note === note);
    if(exist) exist.qty++; else cart.push({...p, qty: 1, note});
    showToast(`เพิ่ม ${p.name} แล้ว`); updateUI();
}

function updateUI() {
    const subtotal = cart.reduce((s, i) => s + (i.price * i.qty), 0);
    let discount = 0;
    if (appliedPromo) discount = appliedPromo.type === "percent" ? (subtotal * appliedPromo.value / 100) : appliedPromo.value;
    
    document.getElementById('cartCount').innerText = cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('subtotalText').innerText = `${subtotal} บาท`;
    document.getElementById('discountRow').style.display = discount > 0 ? 'flex' : 'none';
    document.getElementById('discountText').innerText = `-${discount} บาท`;
    document.getElementById('totalText').innerText = `${Math.max(0, subtotal - discount)} บาท`;
    
    document.getElementById('cartItems').innerHTML = cart.map((i, idx) => `
        <div style="display:flex; justify-content:space-between; margin-bottom:15px; font-size:14px; border-bottom:1px solid #f9f9f9; padding-bottom:10px;">
            <div>
                <strong>${i.name}</strong> x${i.qty}<br>
                <small style="color:#888;">${i.price * i.qty} บาท</small>
                ${i.note ? '<br><small style="color:var(--secondary);">📝 '+i.note+'</small>' : ''}
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
                <button onclick="changeQty(${idx},-1)" style="width:25px; height:25px; border-radius:50%; border:1px solid #ddd; background:#fff; cursor:pointer;">-</button>
                <button onclick="changeQty(${idx},1)" style="width:25px; height:25px; border-radius:50%; border:1px solid #ddd; background:#fff; cursor:pointer;">+</button>
            </div>
        </div>`).join('');
}

function changeQty(idx, d) { cart[idx].qty += d; if(cart[idx].qty <= 0) cart.splice(idx, 1); updateUI(); }

function openProductDetail(id) {
    const p = productsData.find(i => i.id === id);
    document.getElementById('menuNote').value = ""; // รีเซ็ตโน้ต
    document.getElementById('productDetailContent').innerHTML = `
        <div class="img-container" style="height:200px; margin-bottom:15px;">
            <img src="${p.img}" style="width:100%; height:100%; object-fit:cover; border-radius:15px;" onerror="this.src='https://via.placeholder.com/300x300?text=Food'">
        </div>
        <h2 style="margin:0;">${p.name}</h2>
        <p style="color:#666; font-size:14px; margin:5px 0;">จากร้าน: ${p.shopName}</p>
        <p style="color:var(--primary); font-size:1.5em; font-weight:bold; margin:10px 0;">${p.price} บาท</p>`;
    document.getElementById('confirmAddBtn').onclick = () => { addToCart(p.id, document.getElementById('menuNote').value); closeProductDetail(); };
    document.getElementById('productDetailModal').style.display = 'flex';
}

function openCheckout() {
    if(!cart.length) return showToast("ตะกร้าว่างเปล่า");
    toggleCart(false);
    document.getElementById('paymentDetails').style.display = 'none';
    document.getElementById('checkoutForm').reset();
    document.getElementById('orderSummary').innerHTML = cart.map(i => `<div style="font-size:14px; margin-bottom:5px;">• ${i.name} x${i.qty} (${i.price * i.qty}.-)</div>`).join('');
    document.getElementById('checkoutModal').style.display = 'flex';
}

function closeProductDetail() { document.getElementById('productDetailModal').style.display = 'none'; }
function closeCheckout() { document.getElementById('checkoutModal').style.display = 'none'; }
function toggleCart(o) { document.getElementById('cart').classList.toggle('open', o); }
function showToast(m) { const t = document.getElementById('toast'); t.innerText = m; t.style.display = 'block'; setTimeout(() => t.style.display = 'none', 2000); }

function handleOrderSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('custName').value;
    const total = document.getElementById('totalText').innerText;
    alert(`🎉 สั่งซื้อเรียบร้อย!\nขอบคุณคุณ ${name}\nยอดชำระทั้งสิ้น: ${total}\nเราจะรีบจัดส่งอาหารให้โดยเร็วที่สุดครับ`);
    cart = []; appliedPromo = null; updateUI(); closeCheckout();
}

// Initial Run
renderCategories(); renderProducts();