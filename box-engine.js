import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export const MATERIAL_PRESETS = {
    karton: {
        key: 'karton',
        label: 'Karton Coklat',
        sub: 'Kraft / Corrugated',
        outer: 0xc49a6c,
        inner: 0xb48c61,
        edge: 0x6f4e2e,
        roughness: 0.88,
        thickness: 0.032,
        specLabel: 'Corrugated E-Flute / Kraft',
        desc: 'Karton bergelombang kokoh untuk pengiriman & beban sedang-berat.'
    },
    ivory: {
        key: 'ivory',
        label: 'Ivory',
        sub: 'Karton Putih Halus',
        outer: 0xfafaf8,
        inner: 0xe4e1d8,
        edge: 0x94a3b8,
        roughness: 0.56,
        thickness: 0.020,
        specLabel: 'Karton Ivory 200–300 gsm',
        desc: 'Putih bersih higienis, cocok untuk box nasi, parfum, & paper box.'
    },
    hardbox: {
        key: 'hardbox',
        label: 'Hardbox Putih',
        sub: 'Rigid Board Tebal',
        outer: 0xffffff,
        inner: 0xe6ebf2,
        edge: 0x64748b,
        roughness: 0.45,
        thickness: 0.052,
        specLabel: 'Rigid Greyboard 2 mm Lapis Putih',
        desc: 'Kotak keras & tebal seperti kotak piala, penghargaan, dan hampers mewah.'
    },
    paper_kraft: {
        key: 'paper_kraft',
        label: 'Paper Kraft',
        sub: 'Kertas Kraft (Coklat/Putih)',
        outer: 0xd4b08c,
        inner: 0xc49a6c,
        edge: 0x8b5a2b,
        roughness: 0.75,
        thickness: 0.015,
        specLabel: 'Kraft Paper 120–150 gsm',
        desc: 'Kertas kraft fleksibel dengan pilihan warna coklat natural atau putih.'
    }
};

export const DESIGN_PRESETS = {
    housepack: {
        key: 'housepack',
        label: 'HousePack.Id',
        sub: 'Elegan Minimalis'
    },
    none: {
        key: 'none',
        label: 'Tanpa Desain',
        sub: 'Material polos'
    }
};

const SHEET_GLUE_ALLOWANCE = 4.4;

function roundSheet(value) {
    return Math.round(value * 10) / 10;
}

export function computeSheetSize(modelId, dims) {
    const l = Math.max(0, Number(dims.l) || 0);
    const w = Math.max(0, Number(dims.w) || 0);
    const h = Math.max(0, Number(dims.h) || 0);

    let realWidth = 0;
    let realHeight = 0;
    let addAllowance = true;
    let note = 'Ukuran sheet asli (dieline) + tambahan 2 cm pada panjang & lebar.';

    switch (modelId) {
        case 'rsc-box':
            realWidth = 2 * (l + w) + SHEET_GLUE_ALLOWANCE;
            realHeight = h + w + 2;
            addAllowance = false;
            note = 'Master Box memakai ukuran sheet fix sesuai standar dieline (tanpa tambahan 2 cm).';
            break;

        case 'mailer-box':
        case 'dus-nasi':
        case 'window-bread-box':
            realWidth = w + 2 * h + 2;
            realHeight = 2 * l + 3 * h + 2;
            break;

        case 'snap-lock':
            realWidth = 2 * (l + w) + SHEET_GLUE_ALLOWANCE;
            realHeight = h + w + 2;
            break;

        case 'square-gift-box':
            realWidth = 2 * (l + w) + SHEET_GLUE_ALLOWANCE;
            realHeight = 1.45 * h + 8;
            break;

        case 'square-cake-box':
            realWidth = w + 2 * h + 2;
            realHeight = 2 * l + 2 * h + 3;
            break;

        case 'tote-bag-karton':
            realWidth = 2 * (l + w) + SHEET_GLUE_ALLOWANCE;
            realHeight = h + w * 0.5 + 6;
            break;

        default:
            realWidth = 2 * (l + w) + SHEET_GLUE_ALLOWANCE;
            realHeight = h + w + 2;
    }

    const allowance = addAllowance ? 2 : 0;

    return {
        realWidth: roundSheet(realWidth),
        realHeight: roundSheet(realHeight),
        width: roundSheet(realWidth + allowance),
        height: roundSheet(realHeight + allowance),
        allowance,
        note
    };
}

export const BOX_MODELS = [
    {
        id: 'rsc-box',
        name: 'Master Box (Kraft)',
        tag: 'Master Box / Ekspedisi',
        desc: 'Karton box standar (RSC 0201) dengan 4 penutup atas dan bawah. Paling umum digunakan untuk pengiriman ekspedisi dan pengepakan barang.',
        defaultDims: { l: 40, w: 32, h: 27 },
        defaultMaterial: 'karton',
        allowedMaterials: ['karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="18" y="22" width="28" height="20" fill="#e2e8f0"/><rect x="18" y="10" width="14" height="12" fill="#f8fafc"/><rect x="32" y="10" width="14" height="12" fill="#f8fafc"/><rect x="18" y="42" width="14" height="12" fill="#f8fafc"/><rect x="32" y="42" width="14" height="12" fill="#f8fafc"/><rect x="10" y="22" width="8" height="20" fill="#f8fafc"/><rect x="46" y="22" width="8" height="20" fill="#f8fafc"/></svg>`
    },
    {
        id: 'mailer-box',
        name: 'Box Sepatu (Kraft)',
        tag: 'Kraft / Sepatu',
        desc: 'Box sepatu flip-top mailer dengan dinding depan ganda dan penutup telinga pengunci yang kokoh, standar untuk box sepatu dan apparel.',
        defaultDims: { l: 33, w: 25, h: 12 },
        defaultMaterial: 'karton',
        allowedMaterials: ['karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="20" y="24" width="24" height="16" fill="#e2e8f0"/><rect x="20" y="8" width="24" height="16" fill="#f8fafc"/><path d="M22 4h20l-2 4H24l-2-4z" fill="#cbd5e1"/><rect x="10" y="24" width="10" height="16" fill="#f8fafc"/><rect x="44" y="24" width="10" height="16" fill="#f8fafc"/><rect x="20" y="40" width="24" height="10" fill="#f8fafc"/><rect x="20" y="50" width="24" height="8" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'snap-lock',
        name: 'Box Parfum (Ivory & Kraft)',
        tag: 'Parfum / Tuck End Snap Lock',
        desc: 'Kotak parfum tuck end dengan bagian bawah auto-bottom snap lock yang mengunci otomatis saat dirakit. Rapi dan aman untuk produk botol/kosmetik.',
        defaultDims: { l: 9, w: 6.5, h: 14 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton', 'paper_kraft'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="10" y="18" width="10" height="22" fill="#f8fafc"/><rect x="20" y="18" width="14" height="22" fill="#e2e8f0"/><rect x="34" y="18" width="10" height="22" fill="#f8fafc"/><rect x="44" y="18" width="14" height="22" fill="#f1f5f9"/><rect x="20" y="8" width="14" height="10" fill="#f8fafc"/><path d="M10 40h10l2 9h-10zM20 40h14l-2 12H22zM34 40h10l-2 9h-6zM44 40h14l-3 11H47z" fill="#cbd5e1"/></svg>`
    },
    {
        id: 'dus-nasi',
        name: 'Kotak Nasi (Ivory)',
        tag: 'Food / Kotak Nasi',
        desc: 'Kotak nasi lipat self-locking dengan kuncian sudut dan lidah pengunci depan. Ideal untuk kemasan makanan, catering, dan takeaway.',
        defaultDims: { l: 20, w: 20, h: 7 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="20" y="22" width="24" height="18" fill="#e2e8f0"/><rect x="20" y="10" width="24" height="12" fill="#f8fafc"/><rect x="22" y="4" width="20" height="6" rx="1.5" fill="#cbd5e1"/><rect x="20" y="40" width="24" height="10" fill="#f8fafc"/><rect x="10" y="22" width="10" height="18" fill="#f8fafc"/><rect x="44" y="22" width="10" height="18" fill="#f8fafc"/><rect x="12" y="16" width="8" height="6" stroke-dasharray="2 1.5"/><rect x="44" y="16" width="8" height="6" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'window-bread-box',
        name: 'Kotak Kue Jendela (Ivory & Kraft)',
        tag: 'Bakery / Kue Jendela',
        desc: 'Kotak kue flip-top dengan jendela transparan di bagian depan untuk menampilkan produk. Cocok untuk kue, pastry, dan bakery.',
        defaultDims: { l: 25, w: 15, h: 10 },
        defaultMaterial: 'ivory',
        allowedMaterials: ['ivory', 'karton', 'paper_kraft'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="10" y="18" width="44" height="28" fill="#e2e8f0"/><rect x="10" y="10" width="44" height="8" fill="#f8fafc"/><rect x="18" y="22" width="28" height="16" fill="#f1f5f9" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'square-gift-box',
        name: 'Hardbox Penghargaan (Hardbox)',
        tag: 'Hardbox / Penghargaan',
        desc: 'Hardbox rigid dengan tutup atas terpisah, kaku dan mewah untuk kotak piala, penghargaan, plakat, dan hampers.',
        defaultDims: { l: 25, w: 20, h: 8 },
        defaultMaterial: 'hardbox',
        allowedMaterials: ['hardbox', 'ivory', 'karton'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="14" y="22" width="36" height="26" fill="#e2e8f0"/><rect x="14" y="14" width="36" height="8" fill="#cbd5e1"/><path d="M24 22v-8h16v8" fill="#cbd5e1"/><rect x="20" y="26" width="24" height="18" fill="#f1f5f9" stroke-dasharray="2 1.5"/></svg>`
    },
    {
        id: 'square-cake-box',
        name: 'Hardbox Souvenir (Kraft & Hardbox)',
        tag: 'Hardbox / Souvenir',
        desc: 'Hardbox souvenir model tray box snap-on dengan tutup yang rapi dan kokoh, cocok untuk gift set, souvenir, dan hampers.',
        defaultDims: { l: 22, w: 14, h: 6 },
        defaultMaterial: 'hardbox',
        allowedMaterials: ['hardbox', 'karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="14" y="22" width="36" height="26" fill="#e2e8f0"/><rect x="14" y="14" width="36" height="8" fill="#f8fafc"/><rect x="20" y="26" width="24" height="18" fill="#f1f5f9" stroke-dasharray="2 1.5"/><path d="M14 22l6 4v-4" fill="#cbd5e1"/><path d="M50 22l-6 4v-4" fill="#cbd5e1"/></svg>`
    },
    {
        id: 'tote-bag-karton',
        name: 'Paperbag (Kraft & Ivory)',
        tag: 'Paper Bag / Tote',
        desc: 'Paperbag / tote bag kertas dengan pegangan tali di bagian atas, tersedia warna kraft natural maupun ivory putih. Praktis untuk retail dan hampers.',
        defaultDims: { l: 20, w: 10, h: 25 },
        defaultMaterial: 'paper_kraft',
        allowedMaterials: ['paper_kraft', 'karton', 'ivory'],
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6"><rect x="16" y="24" width="32" height="24" fill="#e2e8f0"/><path d="M24 24v-8a8 8 0 0 1 16 0v8" stroke="#cbd5e1" stroke-width="3" fill="none"/><rect x="16" y="14" width="32" height="10" fill="#f8fafc"/><rect x="8" y="24" width="8" height="24" fill="#f8fafc"/><rect x="48" y="24" width="8" height="24" fill="#f8fafc"/></svg>`
    }
];

// =========================================================
// PRELOAD LOGO RESMI HOUSEPACK.ID (images/housepack-logo.jpg)
// =========================================================
let housepackLogoImg = null;
const logoReadyListeners = [];

function ensureLogoLoaded() {
    if (housepackLogoImg) return;
    const img = new Image();
    img.onload = () => {
        housepackLogoImg = img;
        while (logoReadyListeners.length > 0) {
            const cb = logoReadyListeners.shift();
            if (typeof cb === 'function') cb(img);
        }
    };
    img.src = 'images/housepack-logo.jpg';
}

export function onHousepackLogoReady(callback) {
    if (housepackLogoImg) {
        callback(housepackLogoImg);
        return;
    }
    logoReadyListeners.push(callback);
    ensureLogoLoaded();
}

export function getHousepackLogoImage() {
    ensureLogoLoaded();
    return housepackLogoImg;
}

function smoothRange(t, start, end) {
    if (t <= start) return 0;
    if (t >= end) return 1;
    const x = (t - start) / (end - start);
    return x * x * (3 - 2 * x);
}

function drawTrackedText(ctx, text, x, y, spacing) {
    const chars = String(text).split('');
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const total = widths.reduce((sum, width) => sum + width, 0) + spacing * Math.max(0, chars.length - 1);
    let cursor = x - total / 2;
    ctx.textAlign = 'left';
    chars.forEach((ch, index) => {
        ctx.fillText(ch, cursor, y);
        cursor += widths[index] + spacing;
    });
    ctx.textAlign = 'center';
}

function drawMinimalistBarcode(ctx, x, y, w, h) {
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#0f172a';
    const bars = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 1, 3, 2, 1, 2];
    const totalUnits = bars.reduce((a, b) => a + b, 0) + bars.length;
    const unitW = (w - 14) / totalUnits;
    let cx = x + 7;
    bars.forEach((b, idx) => {
        const bw = b * unitW;
        if (idx % 2 === 0) {
            ctx.fillRect(cx, y + 6, bw, h - 18);
        }
        cx += bw + unitW;
    });
    ctx.font = '600 9px Inter, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('HOUSEPACK · ID', x + w / 2, y + h - 2);
    ctx.restore();
}

/**
 * Menggambar desain HOUSEPACK.ID yang elegan, bersih, & modern
 * ke Canvas 2D (dipakai oleh tekstur 3D maupun 2D dieline)
 */
export function paintHousepackPanel(ctx, x, y, w, h, variant = 'hero') {
    const logo = getHousepackLogoImage();
    const bg = variant === 'plain' ? '#123c28' : '#14452f';

    ctx.save();
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);

    if (variant === 'plain' || Math.min(w, h) < 28) {
        ctx.restore();
        return;
    }

    const cx = x + w / 2;
    const cy = y + h / 2;
    const pad = Math.max(6, Math.min(w, h) * 0.08);

    // Garis bingkai tipis warna mint-emas elegan
    ctx.strokeStyle = 'rgba(187, 247, 208, 0.25)';
    ctx.lineWidth = Math.max(1, Math.min(w, h) * 0.004);
    ctx.strokeRect(x + pad, y + pad, w - pad * 2, h - pad * 2);

    if (variant === 'hero') {
        const logoBox = Math.min(w * 0.40, h * 0.42);
        if (logo) {
            ctx.save();
            ctx.fillStyle = '#ffffff';
            const pillR = Math.max(8, logoBox * 0.18);
            const lx = cx - logoBox / 2;
            const ly = cy - logoBox * 0.64;
            ctx.beginPath();
            ctx.roundRect(lx - 8, ly - 8, logoBox + 16, logoBox + 16, pillR);
            ctx.fill();
            ctx.drawImage(logo, lx, ly, logoBox, logoBox);
            ctx.restore();
        }

        const titleSize = Math.max(9, Math.min(w * 0.052, h * 0.08));
        ctx.fillStyle = '#ffffff';
        ctx.font = `800 ${titleSize}px Inter, Arial, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        drawTrackedText(ctx, 'HOUSEPACK.ID', cx, cy + logoBox * 0.56, Math.max(1.2, titleSize * 0.18));

        const subSize = Math.max(6.5, titleSize * 0.56);
        ctx.fillStyle = 'rgba(187, 247, 208, 0.88)';
        ctx.font = `600 ${subSize}px Inter, Arial, sans-serif`;
        ctx.fillText('CUSTOM PACKAGING SOLUTION', cx, cy + logoBox * 0.56 + titleSize * 1.35);
    } else if (variant === 'back') {
        const headSize = Math.max(8, Math.min(w, h) * 0.058);
        if (logo) {
            const mini = Math.min(w * 0.20, h * 0.24);
            ctx.save();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.roundRect(x + pad * 1.4, y + pad * 1.4, mini + 8, mini + 8, 8);
            ctx.fill();
            ctx.drawImage(logo, x + pad * 1.4 + 4, y + pad * 1.4 + 4, mini, mini);
            ctx.restore();
        }

        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#ffffff';
        ctx.font = `700 ${headSize}px Inter, Arial, sans-serif`;
        ctx.fillText('HOUSEPACK.ID', x + pad * 1.4, cy - headSize * 0.5);

        ctx.fillStyle = 'rgba(220, 252, 231, 0.86)';
        ctx.font = `500 ${Math.max(6.5, headSize * 0.65)}px Inter, Arial, sans-serif`;
        ctx.fillText('PT. BURNAMA KARYA SEJAHTERA', x + pad * 1.4, cy + headSize * 0.75);
        ctx.fillText('Master Box · Ivory · Hardbox · Paperbag', x + pad * 1.4, cy + headSize * 1.75);

        if (w > 90 && h > 60) {
            const bw = Math.min(w * 0.30, 88);
            const bh = Math.min(h * 0.24, 38);
            drawMinimalistBarcode(ctx, x + w - pad * 1.4 - bw, y + h - pad * 1.4 - bh, bw, bh);
        }
    } else if (variant === 'side') {
        ctx.translate(cx, cy);
        if (h > w * 1.15) ctx.rotate(-Math.PI / 2);
        const fontSize = Math.max(7.5, Math.min(w, h) * 0.082);
        ctx.fillStyle = 'rgba(236, 253, 245, 0.9)';
        ctx.font = `600 ${fontSize}px Inter, Arial, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        drawTrackedText(ctx, 'HOUSEPACK.ID · TRUSTED PACKAGING', 0, 0, Math.max(1, fontSize * 0.14));
    }

    ctx.restore();
}

function makePanelLabel(text, { width = 256, height = 96, fontSize = 36, color = '#4a3422', outline = 'rgba(255,255,255,0.88)' } = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, width, height);
    ctx.font = `700 ${fontSize}px Inter, Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 6;
    ctx.strokeText(text, width / 2, height / 2 + 1);
    ctx.fillStyle = color;
    ctx.fillText(text, width / 2, height / 2 + 1);
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false });
    return { texture, material };
}

export function createPackagingViewport(container, opts = {}) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        40,
        Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
        0.1,
        100
    );
    const defaultCam = opts.cameraPos || [3.8, 3.1, 4.5];
    camera.position.set(defaultCam[0], defaultCam[1], defaultCam[2]);

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.6;
    controls.maxDistance = 14;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(0, 0.2, 0);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe2e4de, 1.15);
    scene.add(hemiLight);

    const mainLight = new THREE.DirectionalLight(0xfffdf8, 1.25);
    mainLight.position.set(4.5, 7.5, 5.5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.set(1024, 1024);
    mainLight.shadow.camera.near = 1;
    mainLight.shadow.camera.far = 22;
    mainLight.shadow.camera.left = -5;
    mainLight.shadow.camera.right = 5;
    mainLight.shadow.camera.top = 5;
    mainLight.shadow.camera.bottom = -5;
    mainLight.shadow.bias = -0.0005;
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xeef5ff, 0.48);
    fillLight.position.set(-5, 3.5, -4.5);
    scene.add(fillLight);

    let gridHelper = new THREE.GridHelper(14, 28, 0xd4d6cf, 0xe7e8e2);
    gridHelper.position.y = -0.004;
    scene.add(gridHelper);

    const floorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(30, 30),
        new THREE.ShadowMaterial({ opacity: 0.12 })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.006;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    let activeAssembly = null;
    const disposableResources = [];
    const trackResource = (res) => {
        disposableResources.push(res);
        return res;
    };

    function clearAssembly() {
        if (activeAssembly) {
            activeAssembly.root.traverse((obj) => {
                if (obj.name === 'panel-label') {
                    if (obj.material && obj.material.map) obj.material.map.dispose();
                    if (obj.material) obj.material.dispose();
                    if (obj.geometry) obj.geometry.dispose();
                }
            });
            scene.remove(activeAssembly.root);
            activeAssembly = null;
        }
        while (disposableResources.length > 0) {
            const res = disposableResources.pop();
            if (res && typeof res.dispose === 'function') res.dispose();
        }
    }

    function createBaseMaterials(materialKey, designKey) {
        const preset = MATERIAL_PRESETS[materialKey] || MATERIAL_PRESETS.karton;
        const isBranded = designKey === 'housepack';

        const outerPlainMat = trackResource(new THREE.MeshStandardMaterial({
            color: isBranded ? 0x14452f : preset.outer,
            roughness: isBranded ? 0.60 : preset.roughness,
            metalness: 0.03
        }));
        const innerMat = trackResource(new THREE.MeshStandardMaterial({
            color: preset.inner,
            roughness: Math.min(preset.roughness + 0.08, 1),
            metalness: 0.02
        }));
        const edgeMat = trackResource(new THREE.LineBasicMaterial({
            color: isBranded ? 0x6ee7b7 : preset.edge,
            transparent: true,
            opacity: isBranded ? 0.36 : 0.6
        }));
        return { outerPlainMat, innerMat, edgeMat, preset, isBranded };
    }

    function makeBrandedOuterMaterial(mats, variant = 'plain', texRotation = 0, w = 1, d = 1) {
        if (!mats.isBranded || variant === 'plain') return mats.outerPlainMat;

        const aspect = Math.max(0.35, Math.min(2.8, w / Math.max(d, 0.05)));
        const base = 768;
        const cw = aspect >= 1 ? base : Math.round(base * aspect);
        const ch = aspect >= 1 ? Math.round(base / aspect) : base;

        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext('2d');
        paintHousepackPanel(ctx, 0, 0, cw, ch, variant);

        const tex = trackResource(new THREE.CanvasTexture(canvas));
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        if (texRotation !== 0) {
            tex.center.set(0.5, 0.5);
            tex.rotation = texRotation;
        }
        tex.needsUpdate = true;

        return trackResource(new THREE.MeshStandardMaterial({
            color: 0xffffff,
            map: tex,
            roughness: 0.56,
            metalness: 0.03
        }));
    }

    function makeCardboardPanel(width, depth, thickness, mats, showCreaseLines, outerOpts = {}) {
        const geo = trackResource(new THREE.BoxGeometry(width, thickness, depth));
        const exteriorMat = makeBrandedOuterMaterial(
            mats,
            outerOpts.variant || 'plain',
            outerOpts.texRotation || 0,
            width,
            depth
        );

        const mesh = new THREE.Mesh(geo, [
            mats.innerMat,
            mats.innerMat,
            mats.innerMat,
            exteriorMat,
            mats.innerMat,
            mats.innerMat
        ]);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const edgesGeo = trackResource(new THREE.EdgesGeometry(geo));
        const lines = new THREE.LineSegments(edgesGeo, mats.edgeMat);
        lines.name = 'panel-edge';
        lines.visible = showCreaseLines;
        mesh.add(lines);
        return mesh;
    }

    function addLabelToPanel(panelMesh, text, opts = {}) {
        if (!panelMesh || !text) return null;
        const { material } = makePanelLabel(text, opts);
        material.polygonOffset = true;
        material.polygonOffsetFactor = -2;
        const scale = opts.scale || [0.8, 0.3, 1];
        const geo = new THREE.PlaneGeometry(scale[0] * 0.75, scale[1] * 0.75);
        const mesh = new THREE.Mesh(geo, material);
        mesh.name = 'panel-label';
        mesh.visible = Boolean(opts.visible);
        const thickness = panelMesh.geometry?.parameters?.height || 0.03;
        mesh.position.set(0, thickness / 2 + 0.002, 0);
        mesh.rotation.x = -Math.PI / 2;
        mesh.renderOrder = 10;
        panelMesh.add(mesh);
        return mesh;
    }

    function labelScaleForPanel(w, d) {
        const base = Math.max(0.55, Math.min(1.5, Math.min(w, d) * 0.85));
        return [base, base * 0.38, 1];
    }

    function attachFlap(parentNode, parentW, parentD, childW, childD, edge, thickness, mats, showCreaseLines, outerOpts = {}) {
        const pivot = new THREE.Group();
        const mesh = makeCardboardPanel(childW, childD, thickness, mats, showCreaseLines, outerOpts);

        if (edge === 'front') {
            pivot.position.set(0, 0, parentD / 2);
            mesh.position.set(0, 0, childD / 2);
        } else if (edge === 'back') {
            pivot.position.set(0, 0, -parentD / 2);
            mesh.position.set(0, 0, -childD / 2);
        } else if (edge === 'right') {
            pivot.position.set(parentW / 2, 0, 0);
            mesh.position.set(childW / 2, 0, 0);
        } else if (edge === 'left') {
            pivot.position.set(-parentW / 2, 0, 0);
            mesh.position.set(-childW / 2, 0, 0);
        }

        pivot.add(mesh);
        parentNode.add(pivot);

        return {
            pivot,
            mesh,
            setFoldAngle(rad) {
                if (edge === 'front') pivot.rotation.x = -rad;
                else if (edge === 'back') pivot.rotation.x = rad;
                else if (edge === 'right') pivot.rotation.z = rad;
                else if (edge === 'left') pivot.rotation.z = -rad;
            }
        };
    }

    function buildBox({ modelId, dims, materialKey = 'karton', designKey, design, showCreaseLines = true, showLabels = false, fold = 0.35 }) {
        clearAssembly();

        const scale = 0.1;
        const L = dims.l * scale;
        const W = dims.w * scale;
        const H = dims.h * scale;

        const resolvedDesignKey = designKey || design || 'none';
        const mats = createBaseMaterials(materialKey, resolvedDesignKey);
        const t = mats.preset.thickness;
        const root = new THREE.Group();
        let updateFn = () => {};
        const sheetSize = computeSheetSize(modelId, dims);

        const addF = (p, pw, pd, cw, cd, edge, outerOpts = {}) =>
            attachFlap(p, pw, pd, cw, cd, edge, t, mats, showCreaseLines, outerOpts);

        if (modelId === 'rsc-box') {
            const panelFront = makeCardboardPanel(L, H, t, mats, showCreaseLines, { variant: 'hero', texRotation: 0 });
            root.add(panelFront);
            addLabelToPanel(panelFront, 'Depan', { scale: labelScaleForPanel(L, H), visible: showLabels });

            const panelRight = addF(root, L, H, W, H, 'right', { variant: 'side', texRotation: -Math.PI / 2 });
            const panelBack = addF(panelRight.mesh, W, H, L, H, 'right', { variant: 'back', texRotation: Math.PI });
            const panelLeft = addF(root, L, H, W, H, 'left', { variant: 'side', texRotation: Math.PI / 2 });
            const glueFlap = addF(panelLeft.mesh, W, H, Math.min(0.32, L * 0.18), H * 0.94, 'left');
            addLabelToPanel(panelBack.mesh, 'Belakang', { scale: labelScaleForPanel(L, H), visible: showLabels });

            const flapD = W * 0.49;
            const topFront = addF(root, L, H, L * 0.99, flapD, 'front');
            const topRight = addF(panelRight.mesh, W, H, W * 0.96, flapD, 'front');
            const topBack = addF(panelBack.mesh, L, H, L * 0.99, flapD, 'front');
            const topLeft = addF(panelLeft.mesh, W, H, W * 0.96, flapD, 'front');
            addLabelToPanel(topFront.mesh, 'Tutup', { scale: labelScaleForPanel(L, flapD), visible: showLabels });

            const botFront = addF(root, L, H, L * 0.99, flapD, 'back');
            const botRight = addF(panelRight.mesh, W, H, W * 0.96, flapD, 'back');
            const botBack = addF(panelBack.mesh, L, H, L * 0.99, flapD, 'back');
            const botLeft = addF(panelLeft.mesh, W, H, W * 0.96, flapD, 'back');
            addLabelToPanel(botFront.mesh, 'Alas', { scale: labelScaleForPanel(L, flapD), visible: showLabels });

            updateFn = (p) => {
                const pTube = smoothRange(p, 0.0, 0.50);
                const pGlue = smoothRange(p, 0.15, 0.52);
                const pInner = smoothRange(p, 0.42, 0.78);
                const pOuter = smoothRange(p, 0.62, 0.98);

                panelRight.setFoldAngle(pTube * (Math.PI / 2));
                panelBack.setFoldAngle(pTube * (Math.PI / 2));
                panelLeft.setFoldAngle(pTube * (Math.PI / 2));
                glueFlap.setFoldAngle(pGlue * (Math.PI / 2));

                topLeft.setFoldAngle(pInner * (Math.PI / 2));
                topRight.setFoldAngle(pInner * (Math.PI / 2));
                botLeft.setFoldAngle(pInner * (Math.PI / 2));
                botRight.setFoldAngle(pInner * (Math.PI / 2));

                topFront.setFoldAngle(pOuter * (Math.PI / 2));
                topBack.setFoldAngle(pOuter * (Math.PI / 2));
                botFront.setFoldAngle(pOuter * (Math.PI / 2));
                botBack.setFoldAngle(pOuter * (Math.PI / 2));

                const pStand = smoothRange(p, 0.25, 0.85);
                root.rotation.x = -pStand * (Math.PI / 2);
                root.position.y = pStand * (H / 2) + (1 - pStand) * (t / 2);
                root.position.z = pStand * (W / 2);
            };
        } else if (modelId === 'mailer-box') {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines, { variant: 'back', texRotation: Math.PI });
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W), visible: showLabels });
            const leftWall = addF(root, L, W, H, W, 'left', { variant: 'side', texRotation: Math.PI / 2 });
            const rightWall = addF(root, L, W, H, W, 'right', { variant: 'side', texRotation: -Math.PI / 2 });
            const earDepth = Math.min(H * 0.85, W * 0.35);
            const leftEarF = addF(leftWall.mesh, H, W, H * 0.9, earDepth, 'front');
            const leftEarB = addF(leftWall.mesh, H, W, H * 0.9, earDepth, 'back');
            const rightEarF = addF(rightWall.mesh, H, W, H * 0.9, earDepth, 'front');
            const rightEarB = addF(rightWall.mesh, H, W, H * 0.9, earDepth, 'back');
            const frontOuter = addF(root, L, W, L, H, 'front', { variant: 'side', texRotation: 0 });
            const frontTopStrip = addF(frontOuter.mesh, L, H, L, t * 2.1, 'front');
            const frontInner = addF(frontTopStrip.mesh, L, t * 2.1, L * 0.98, H * 0.94, 'front');
            addLabelToPanel(frontOuter.mesh, 'Depan', { scale: labelScaleForPanel(L, H), visible: showLabels });

            const backWall = addF(root, L, W, L, H, 'back', { variant: 'plain' });
            const topLid = addF(backWall.mesh, L, H, L, W, 'back', { variant: 'hero', texRotation: Math.PI });
            const tuckFlap = addF(topLid.mesh, L, W, L * 0.95, H * 0.72, 'back');
            const lidWingL = addF(topLid.mesh, L, W, H * 0.72, W * 0.82, 'left');
            const lidWingR = addF(topLid.mesh, L, W, H * 0.72, W * 0.82, 'right');
            addLabelToPanel(topLid.mesh, 'Tutup', { scale: labelScaleForPanel(L, W), visible: showLabels });

            updateFn = (p) => {
                const pSide = smoothRange(p, 0.0, 0.45);
                const pEar = smoothRange(p, 0.15, 0.55);
                const pFront = smoothRange(p, 0.25, 0.65);
                const pFrontRoll = smoothRange(p, 0.45, 0.80);
                const pBack = smoothRange(p, 0.08, 0.48);
                const pLid = smoothRange(p, 0.52, 0.90);
                const pTuck = smoothRange(p, 0.72, 1.0);
                leftWall.setFoldAngle(pSide * (Math.PI / 2));
                rightWall.setFoldAngle(pSide * (Math.PI / 2));
                leftEarF.setFoldAngle(pEar * (Math.PI / 2));
                leftEarB.setFoldAngle(pEar * (Math.PI / 2));
                rightEarF.setFoldAngle(pEar * (Math.PI / 2));
                rightEarB.setFoldAngle(pEar * (Math.PI / 2));
                frontOuter.setFoldAngle(pFront * (Math.PI / 2));
                frontTopStrip.setFoldAngle(pFrontRoll * (Math.PI / 2));
                frontInner.setFoldAngle(pFrontRoll * (Math.PI / 2));
                backWall.setFoldAngle(pBack * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                tuckFlap.setFoldAngle(pTuck * (Math.PI / 2));
                lidWingL.setFoldAngle(pTuck * (Math.PI / 2));
                lidWingR.setFoldAngle(pTuck * (Math.PI / 2));
                root.position.y = t / 2;
            };
        } else if (modelId === 'snap-lock') {
            const panelFront = makeCardboardPanel(L, H, t, mats, showCreaseLines, { variant: 'hero', texRotation: 0 });
            root.add(panelFront);
            addLabelToPanel(panelFront, 'Depan', { scale: labelScaleForPanel(L, H), visible: showLabels });

            const panelRight = addF(root, L, H, W, H, 'right', { variant: 'side', texRotation: -Math.PI / 2 });
            const panelBack = addF(panelRight.mesh, W, H, L, H, 'right', { variant: 'back', texRotation: Math.PI });
            const panelLeft = addF(root, L, H, W, H, 'left', { variant: 'side', texRotation: Math.PI / 2 });
            const glueFlap = addF(panelLeft.mesh, W, H, Math.min(0.25, L * 0.2), H * 0.94, 'left');

            const dustH = Math.min(W * 0.6, H * 0.35);
            const topDustL = addF(panelLeft.mesh, W, H, W * 0.92, dustH, 'front');
            const topDustR = addF(panelRight.mesh, W, H, W * 0.92, dustH, 'front');
            const topLid = addF(panelBack.mesh, L, H, L, W, 'front', { variant: 'plain' });
            const topTuck = addF(topLid.mesh, L, W, L * 0.94, Math.min(0.32, H * 0.25), 'front');
            addLabelToPanel(topLid.mesh, 'Tutup', { scale: labelScaleForPanel(L, W), visible: showLabels });

            const bFront = addF(root, L, H, L * 0.94, W * 0.68, 'back');
            const bLeft = addF(panelLeft.mesh, W, H, W * 0.92, W * 0.52, 'back');
            const bRight = addF(panelRight.mesh, W, H, W * 0.92, W * 0.52, 'back');
            const bBack = addF(panelBack.mesh, L, H, L * 0.94, W * 0.68, 'back');
            addLabelToPanel(bFront.mesh, 'Alas', { scale: labelScaleForPanel(L * 0.94, W * 0.68), visible: showLabels });

            updateFn = (p) => {
                const pTube = smoothRange(p, 0.0, 0.5);
                const pGlue = smoothRange(p, 0.15, 0.55);
                const pDust = smoothRange(p, 0.45, 0.78);
                const pTop = smoothRange(p, 0.62, 0.92);
                const pTuck = smoothRange(p, 0.80, 1.0);
                panelRight.setFoldAngle(pTube * (Math.PI / 2));
                panelBack.setFoldAngle(pTube * (Math.PI / 2));
                panelLeft.setFoldAngle(pTube * (Math.PI / 2));
                glueFlap.setFoldAngle(pGlue * (Math.PI / 2));
                topDustL.setFoldAngle(pDust * (Math.PI / 2));
                topDustR.setFoldAngle(pDust * (Math.PI / 2));
                topLid.setFoldAngle(pTop * (Math.PI / 2));
                topTuck.setFoldAngle(pTuck * (Math.PI / 2));
                bBack.setFoldAngle(smoothRange(p, 0.42, 0.70) * (Math.PI / 2));
                bLeft.setFoldAngle(smoothRange(p, 0.52, 0.80) * (Math.PI / 2));
                bRight.setFoldAngle(smoothRange(p, 0.56, 0.84) * (Math.PI / 2));
                bFront.setFoldAngle(smoothRange(p, 0.68, 0.96) * (Math.PI / 2));

                const pStand = smoothRange(p, 0.28, 0.90);
                root.rotation.x = -pStand * (Math.PI / 2);
                root.position.y = pStand * (H / 2) + (1 - pStand) * (t / 2);
                root.position.z = pStand * (W / 2);
            };
        } else if (modelId === 'window-bread-box' || modelId === 'dus-nasi') {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines, { variant: 'back', texRotation: Math.PI });
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W), visible: showLabels });
            const backWall = addF(root, L, W, L, H, 'back', { variant: 'side', texRotation: Math.PI });
            const leftWall = addF(root, L, W, H, W, 'left', { variant: 'side', texRotation: Math.PI / 2 });
            const rightWall = addF(root, L, W, H, W, 'right', { variant: 'side', texRotation: -Math.PI / 2 });

            let frontWall;
            if (modelId === 'window-bread-box') {
                const winW = Math.max(0.2, Math.min(L * 0.64, L - 0.35));
                const winH = Math.max(0.15, Math.min(H * 0.56, H - 0.25));
                const outerShape = new THREE.Shape();
                outerShape.moveTo(-L / 2, -H / 2);
                outerShape.lineTo(L / 2, -H / 2);
                outerShape.lineTo(L / 2, H / 2);
                outerShape.lineTo(-L / 2, H / 2);
                outerShape.closePath();

                const hole = new THREE.Path();
                hole.moveTo(-winW / 2, -winH / 2);
                hole.lineTo(-winW / 2, winH / 2);
                hole.lineTo(winW / 2, winH / 2);
                hole.lineTo(winW / 2, -winH / 2);
                hole.closePath();
                outerShape.holes.push(hole);

                const wallGeo = trackResource(new THREE.ExtrudeGeometry(outerShape, {
                    depth: t,
                    bevelEnabled: false
                }));
                wallGeo.translate(0, 0, -t / 2);
                wallGeo.rotateX(-Math.PI / 2);

                const pivot = new THREE.Group();
                pivot.position.set(0, 0, W / 2);
                const wallMesh = new THREE.Mesh(wallGeo, mats.outerPlainMat);
                wallMesh.position.set(0, 0, H / 2);
                wallMesh.castShadow = true;
                wallMesh.receiveShadow = true;

                const edgesGeo = trackResource(new THREE.EdgesGeometry(wallGeo));
                const lines = new THREE.LineSegments(edgesGeo, mats.edgeMat);
                lines.name = 'panel-edge';
                lines.visible = showCreaseLines;
                wallMesh.add(lines);

                const glassGeo = trackResource(new THREE.PlaneGeometry(winW, winH));
                const glassMat = trackResource(new THREE.MeshPhysicalMaterial({
                    color: 0xdff4ff,
                    transparent: true,
                    opacity: 0.36,
                    roughness: 0.08,
                    metalness: 0,
                    side: THREE.DoubleSide
                }));
                const glassMesh = new THREE.Mesh(glassGeo, glassMat);
                glassMesh.rotation.x = -Math.PI / 2;
                wallMesh.add(glassMesh);

                pivot.add(wallMesh);
                root.add(pivot);
                frontWall = {
                    pivot,
                    mesh: wallMesh,
                    setFoldAngle(rad) { pivot.rotation.x = -rad; }
                };
            } else {
                frontWall = addF(root, L, W, L, H, 'front', { variant: 'side', texRotation: 0 });
                addLabelToPanel(frontWall.mesh, 'Depan', { scale: labelScaleForPanel(L, H), visible: showLabels });
                const cornerW = Math.min(H * 0.78, L * 0.22);
                const tabLF = addF(leftWall.mesh, H, W, H * 0.88, cornerW, 'front');
                const tabRF = addF(rightWall.mesh, H, W, H * 0.88, cornerW, 'front');
                const tabLB = addF(leftWall.mesh, H, W, H * 0.88, cornerW, 'back');
                const tabRB = addF(rightWall.mesh, H, W, H * 0.88, cornerW, 'back');
                frontWall._cornerTabs = [tabLF, tabRF, tabLB, tabRB];
            }

            const topLid = addF(backWall.mesh, L, H, L, W, 'back', { variant: 'hero', texRotation: Math.PI });
            const frontFlap = addF(topLid.mesh, L, W, L * 0.82, H * 0.48, 'back');
            addLabelToPanel(topLid.mesh, 'Tutup', { scale: labelScaleForPanel(L, W), visible: showLabels });

            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.50);
                const pTabs = smoothRange(p, 0.22, 0.65);
                const pLid = smoothRange(p, 0.45, 0.88);
                const pLock = smoothRange(p, 0.72, 1.0);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                if (frontWall._cornerTabs) {
                    frontWall._cornerTabs.forEach((tab) => tab.setFoldAngle(pTabs * (Math.PI / 2)));
                }
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                frontFlap.setFoldAngle(pLock * (Math.PI / 2));
                root.position.y = t / 2;
            };
        } else if (modelId === 'square-gift-box' || modelId === 'square-cake-box') {
            const isTray = modelId === 'square-cake-box';
            const baseGroup = new THREE.Group();
            const lidGroup = new THREE.Group();
            root.add(baseGroup, lidGroup);
            const baseH = H * (isTray ? 0.58 : 0.85);
            const lidH = H * (isTray ? 0.42 : 0.55);
            const lidL = L + t * (isTray ? 2.2 : 2.6);
            const lidW = W + t * (isTray ? 2.2 : 2.6);

            const basePanel = makeCardboardPanel(L, W, t, mats, showCreaseLines, { variant: 'back', texRotation: Math.PI });
            baseGroup.add(basePanel);
            addLabelToPanel(basePanel, 'Alas', { scale: labelScaleForPanel(L, W), visible: showLabels });
            const bF = addF(baseGroup, L, W, L, baseH, 'front', { variant: 'side', texRotation: 0 });
            const bB = addF(baseGroup, L, W, L, baseH, 'back', { variant: 'side', texRotation: Math.PI });
            const bL = addF(baseGroup, L, W, baseH, W, 'left', { variant: 'side', texRotation: Math.PI / 2 });
            const bR = addF(baseGroup, L, W, baseH, W, 'right', { variant: 'side', texRotation: -Math.PI / 2 });
            addLabelToPanel(bF.mesh, 'Depan', { scale: labelScaleForPanel(L, baseH), visible: showLabels });

            const lidPanel = makeCardboardPanel(lidL, lidW, t, mats, showCreaseLines, { variant: 'hero', texRotation: Math.PI });
            lidGroup.add(lidPanel);
            addLabelToPanel(lidPanel, 'Tutup', { scale: labelScaleForPanel(lidL, lidW), visible: showLabels });
            const lF = addF(lidGroup, lidL, lidW, lidL, lidH, 'front', { variant: 'plain' });
            const lB = addF(lidGroup, lidL, lidW, lidL, lidH, 'back', { variant: 'plain' });
            const lL = addF(lidGroup, lidL, lidW, lidH, lidW, 'left', { variant: 'plain' });
            const lR = addF(lidGroup, lidL, lidW, lidH, lidW, 'right', { variant: 'plain' });

            updateFn = (p) => {
                const pFold = smoothRange(p, 0.0, 0.55);
                const pFlip = smoothRange(p, 0.5, 0.8);
                const pClose = smoothRange(p, 0.75, 1.0);
                bF.setFoldAngle(pFold * (Math.PI / 2));
                bB.setFoldAngle(pFold * (Math.PI / 2));
                bL.setFoldAngle(pFold * (Math.PI / 2));
                bR.setFoldAngle(pFold * (Math.PI / 2));
                lF.setFoldAngle(pFold * (Math.PI / 2));
                lB.setFoldAngle(pFold * (Math.PI / 2));
                lL.setFoldAngle(pFold * (Math.PI / 2));
                lR.setFoldAngle(pFold * (Math.PI / 2));

                const spreadX = (L * 0.74) * (1 - pClose);
                baseGroup.position.x = -spreadX;
                lidGroup.position.x = spreadX;
                lidGroup.rotation.x = pFlip * Math.PI;
                const clearHeight = baseH + lidH * 0.45 + 0.15;
                const closedY = baseH + t * 1.3;
                lidGroup.position.y = pFlip * clearHeight + pClose * (closedY - clearHeight);
                root.position.y = t / 2;
            };
        } else if (modelId === 'tote-bag-karton') {
            const base = makeCardboardPanel(L, W, t, mats, showCreaseLines, { variant: 'plain' });
            root.add(base);
            addLabelToPanel(base, 'Alas', { scale: labelScaleForPanel(L, W), visible: showLabels });
            const frontWall = addF(root, L, W, L, H, 'front', { variant: 'hero', texRotation: 0 });
            const backWall = addF(root, L, W, L, H, 'back', { variant: 'back', texRotation: Math.PI });
            const leftWall = addF(root, L, W, H, W, 'left', { variant: 'side', texRotation: Math.PI / 2 });
            const rightWall = addF(root, L, W, H, W, 'right', { variant: 'side', texRotation: -Math.PI / 2 });
            addLabelToPanel(frontWall.mesh, 'Depan', { scale: labelScaleForPanel(L, H), visible: showLabels });

            const handleR = Math.max(0.18, Math.min(L * 0.22, H * 0.25));
            const tubeR = Math.max(0.018, t * 0.65);
            const handleGeo = trackResource(new THREE.TorusGeometry(handleR, tubeR, 10, 28, Math.PI));
            const handleMat = trackResource(new THREE.MeshStandardMaterial({
                color: mats.isBranded ? 0xecfdf5 : mats.preset.edge,
                roughness: 0.6
            }));

            const frontHandle = new THREE.Mesh(handleGeo, handleMat);
            frontHandle.rotation.x = Math.PI / 2;
            frontHandle.position.set(0, 0, H / 2);
            frontHandle.castShadow = true;
            frontWall.mesh.add(frontHandle);

            const backHandle = new THREE.Mesh(handleGeo, handleMat);
            backHandle.rotation.x = -Math.PI / 2;
            backHandle.position.set(0, 0, -H / 2);
            backHandle.castShadow = true;
            backWall.mesh.add(backHandle);

            updateFn = (p) => {
                const pWalls = smoothRange(p, 0.0, 0.65);
                const pHandle = smoothRange(p, 0.45, 1.0);
                frontWall.setFoldAngle(pWalls * (Math.PI / 2));
                backWall.setFoldAngle(pWalls * (Math.PI / 2));
                leftWall.setFoldAngle(pWalls * (Math.PI / 2));
                rightWall.setFoldAngle(pWalls * (Math.PI / 2));
                frontHandle.scale.setScalar(0.15 + 0.85 * pHandle);
                backHandle.scale.setScalar(0.15 + 0.85 * pHandle);
                root.position.y = t / 2;
            };
        }

        activeAssembly = {
            root,
            updateFold: updateFn,
            flatW: sheetSize.width,
            flatH: sheetSize.height,
            sheet: sheetSize,
            dims: { l: L, w: W, h: H }
        };
        scene.add(root);
        activeAssembly.updateFold(fold);

        const targetY = H / 2;
        const deltaY = targetY - controls.target.y;
        controls.target.y = targetY;
        camera.position.y += deltaY;
        controls.update();

        return activeAssembly;
    }

    function setFold(fold) {
        if (activeAssembly) activeAssembly.updateFold(fold);
    }

    function setCreaseVisible(visible) {
        if (!activeAssembly) return;
        activeAssembly.root.traverse((obj) => {
            if (obj.name === 'panel-edge') obj.visible = visible;
        });
    }

    function setLabelsVisible(visible) {
        if (!activeAssembly) return;
        activeAssembly.root.traverse((obj) => {
            if (obj.name === 'panel-label') obj.visible = visible;
        });
    }

    function setCameraPreset(preset) {
        const centerY = activeAssembly ? activeAssembly.dims.h / 2 : 0.4;
        const dist = activeAssembly ? Math.max(3.4, Math.max(activeAssembly.dims.l, activeAssembly.dims.w, activeAssembly.dims.h) * 1.45) : 4.5;
        controls.target.set(0, centerY, 0);

        if (preset === 'front') {
            camera.position.set(0, centerY + dist * 0.12, dist);
        } else if (preset === 'top') {
            camera.position.set(0, centerY + dist * 1.15, 0.15);
        } else if (preset === 'side') {
            camera.position.set(dist, centerY + dist * 0.12, 0);
        } else {
            camera.position.set(dist * 0.78, centerY + dist * 0.62, dist * 0.92);
        }
        controls.update();
    }

    function zoomBy(factor) {
        const dir = camera.position.clone().sub(controls.target);
        const nextLen = Math.max(controls.minDistance, Math.min(controls.maxDistance, dir.length() * factor));
        dir.setLength(nextLen);
        camera.position.copy(controls.target).add(dir);
        controls.update();
    }

    function setSceneTheme(themeKey) {
        scene.remove(gridHelper);
        gridHelper.dispose();
        const colors = themeKey === 'gelap'
            ? [0x3b443e, 0x262c28]
            : themeKey === 'hangat'
                ? [0xd6c7b0, 0xe8dfd0]
                : [0xd4d6cf, 0xe7e8e2];
        gridHelper = new THREE.GridHelper(14, 28, colors[0], colors[1]);
        gridHelper.position.y = -0.004;
        scene.add(gridHelper);
    }

    function resetCamera() {
        setCameraPreset('isometric');
    }

    function captureSnapshot() {
        controls.update();
        renderer.render(scene, camera);
        return renderer.domElement.toDataURL('image/png');
    }

    function handleResize() {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w === 0 || h === 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    }

    window.addEventListener('resize', handleResize);

    return {
        buildBox,
        setFold,
        setCreaseVisible,
        setLabelsVisible,
        setCameraPreset,
        zoomBy,
        setSceneTheme,
        resetCamera,
        captureSnapshot,
        renderFrame() {
            controls.update();
            renderer.render(scene, camera);
        }
    };
}
