import {
    BOX_MODELS,
    MATERIAL_PRESETS,
    createPackagingViewport,
    onHousepackLogoReady
} from './box-engine.js';

const container = document.getElementById('landing3dCanvas');
if (container) {
    const loader = document.getElementById('landing3dLoader');
    const slider = document.getElementById('landingFoldSlider');
    const pctText = document.getElementById('landingFoldPercent');
    const autoBtn = document.getElementById('landingAutoFoldBtn');
    const matBadge = document.getElementById('landingMaterialBadge');
    const modelButtons = document.querySelectorAll('.preview-model-chip');
    const designButtons = document.querySelectorAll('.preview-design-chip');

    const state = {
        modelId: 'rsc-box',
        dims: { l: 40, w: 32, h: 27 },
        materialKey: 'karton',
        design: 'housepack',
        fold: 0.72,
        showCreaseLines: true,
        autoFold: true,
        autoDirection: 1
    };

    const viewport = createPackagingViewport(container, { cameraPos: [3.7, 3.1, 4.4] });

    function loadPreviewModel(modelId) {
        const model = BOX_MODELS.find((m) => m.id === modelId);
        if (!model) return;
        state.modelId = modelId;
        state.dims = { ...model.defaultDims };
        state.materialKey = model.defaultMaterial;
        viewport.buildBox(state);

        const mat = MATERIAL_PRESETS[state.materialKey];
        if (matBadge && mat) {
            matBadge.textContent = state.design === 'housepack'
                ? `Desain HousePack · ${mat.label}`
                : `${mat.label} · ${mat.sub}`;
        }

        modelButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.model === modelId);
        });
    }

    modelButtons.forEach((btn) => {
        btn.addEventListener('click', () => loadPreviewModel(btn.dataset.model));
    });

    designButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            state.design = btn.dataset.design;
            designButtons.forEach((b) => b.classList.toggle('active', b === btn));
            loadPreviewModel(state.modelId);
        });
    });

    document.getElementById('landingZoomInBtn')?.addEventListener('click', () => viewport.zoomBy(0.84));
    document.getElementById('landingZoomOutBtn')?.addEventListener('click', () => viewport.zoomBy(1.2));
    document.getElementById('landingResetCamBtn')?.addEventListener('click', () => viewport.resetCamera());

    slider?.addEventListener('input', (e) => {
        state.autoFold = false;
        autoBtn?.classList.remove('playing');
        const val = Number(e.target.value);
        state.fold = val / 100;
        if (pctText) pctText.textContent = `${val}%`;
        viewport.setFold(state.fold);
    });

    autoBtn?.addEventListener('click', () => {
        state.autoFold = !state.autoFold;
        autoBtn.classList.toggle('playing', state.autoFold);
        if (state.autoFold && state.fold >= 0.99) state.autoDirection = -1;
        if (state.autoFold && state.fold <= 0.01) state.autoDirection = 1;
    });

    loadPreviewModel('rsc-box');
    onHousepackLogoReady(() => {
        viewport.buildBox(state);
    });
    loader?.classList.add('hidden');

    let lastTime = performance.now();
    function animate(now) {
        requestAnimationFrame(animate);
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        if (state.autoFold) {
            state.fold += state.autoDirection * dt * 0.24;
            if (state.fold >= 1) {
                state.fold = 1;
                state.autoDirection = -1;
            } else if (state.fold <= 0.15) {
                state.fold = 0.15;
                state.autoDirection = 1;
            }
            const pct = Math.round(state.fold * 100);
            if (slider) slider.value = pct;
            if (pctText) pctText.textContent = `${pct}%`;
            viewport.setFold(state.fold);
        }

        viewport.renderFrame();
    }

    requestAnimationFrame(animate);
}
