import React from 'react';
import PropTypes from 'prop-types';
import Spinner from '../spinner/spinner.jsx';
import styles from './extension-browser.css';

const SOURCE_ORDER = [
    'official',
    'sharkpool',
    'penguinmod',
    'mistwarp',
    'dinosaurmod',
    'dashblocks',
    'snail-ide',
    'dimka-10',
    'turbowarp-cn',
    'bluedome77',
    'scrandled',
    'crispstrobe',
    'electramod',
    'gaia',
    'omniblocks'
];

const SOURCE_EMOJI = {
    'official': '✅',
    'sharkpool': '🦈',
    'dimka-10': '🔟',
    'turbowarp-cn': '🀄',
    'bluedome77': '🩵',
    'penguinmod': '🐧',
    'mistwarp': '🌫️',
    'dinosaurmod': '🦕',
    'snail-ide': '🐌',
    'dashblocks': '🔥',
    'scrandled': '🎲',
    'crispstrobe': '🧱',
    'electramod': '⚡',
    'gaia': '🐈',
    'omniblocks': '🧩'
};

const getSourceLabels = isRu => ({
    'official': isRu ? 'Официальная галерея' : 'Official Gallery',
    'sharkpool': 'SharkPool',
    'dimka-10': 'Dimka-10',
    'turbowarp-cn': 'turbowarp-cn',
    'bluedome77': 'BlueDome77',
    'penguinmod': 'PenguinMod',
    'mistwarp': 'MistWarp',
    'dinosaurmod': 'DinosaurMod',
    'snail-ide': 'Snail IDE',
    'dashblocks': 'DashBlocks',
    'scrandled': 'scrandled',
    'crispstrobe': 'CrispStrobe',
    'electramod': 'ElectraMod',
    'gaia': 'Gaia’s Gallery',
    'omniblocks': 'OmniBlocks'
});

const SOURCE_URLS = {
    'official': 'https://extensions.turbowarp.org/',
    'sharkpool': 'https://sharkpool-sp.github.io/SharkPools-Extensions/',
    'penguinmod': 'https://extensions.penguinmod.com/',
    'dimka-10': 'https://dimka-10.github.io/Scratch-Extensions-Gallery.github.io/',
    'turbowarp-cn': 'https://github.com/turbowarp-cn/cn-extensions',
    'bluedome77': 'https://github.com/BlueDome77/Turbowarp-Extension-List',
    'mistwarp': 'https://extensions.mistium.com/',
    'dinosaurmod': 'https://dinosaurmod.github.io/extensions/',
    'dashblocks': 'https://dashblocks.org/extensions/',
    'snail-ide': 'https://snail-ide.js.org/community-extensions/',
    'scrandled': 'https://scrandled.vercel.app/',
    'crispstrobe': 'https://crispstrobe.github.io/extensions/',
    'electramod': 'https://electramod-extensions-gallery.vercel.app/',
    'gaia': 'https://github.com/gaiawindwave90/gaias-gallery',
    'omniblocks': 'https://omniblocks.org/extensions/'
};

const getSourceRank = source => {
    const idx = SOURCE_ORDER.indexOf(source);
    return idx === -1 ? 999 : idx;
};

const GALLERY_URL = 'https://123asxcqasdc.github.io/turbowarp-extensions/';
const CATALOG_URL = 'https://123asxcqasdc.github.io/turbowarp-extensions/extensions.json';

const formatBytes = (bytes, isRu) => {
    if (!bytes || bytes <= 0) return isRu ? '0 Б' : '0 B';
    if (bytes < 1024) return `${bytes} ${isRu ? 'Б' : 'B'}`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} ${isRu ? 'КБ' : 'KB'}`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} ${isRu ? 'МБ' : 'MB'}`;
};

const formatDate = timestamp => {
    if (!timestamp) return null;
    try {
        return new Date(timestamp).toLocaleString();
    } catch (e) {
        return null;
    }
};

const safeFileName = name => `${(name || 'extension').replace(/[\\/:*?"<>|]+/g, '_').replace(/\s+/g, '_')}.js`;

const hasPreloadGallery = () => Boolean(
    typeof window !== 'undefined' &&
    window.EditorPreload &&
    window.EditorPreload.communityGallery
);

const resolveIconSrc = imageUrl => {
    if (!imageUrl || typeof imageUrl !== 'string') return null;
    if (imageUrl.startsWith('https://extensions.turbowarp.org/')) {
        return imageUrl;
    }
    if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
        if (hasPreloadGallery()) {
            return `uliblock-ext-cache://./icon?url=${encodeURIComponent(imageUrl)}`;
        }
        return imageUrl;
    }
    return null;
};

const getVariantAuthor = (variant, ext) => {
    if (variant && variant.author) {
        return {
            name: variant.author,
            link: variant.author_link || null
        };
    }
    if (ext && ext.author) {
        return {
            name: ext.author,
            link: (variant && variant.author_link) || null
        };
    }
    return {
        name: null,
        link: null
    };
};

const getExtensionAuthors = ext => {
    const seen = new Map();
    if (ext.author) {
        seen.set(ext.author, null);
    }
    for (const v of (ext.variants || [])) {
        if (v.author) {
            if (!seen.has(v.author) || (!seen.get(v.author) && v.author_link)) {
                seen.set(v.author, v.author_link || null);
            }
        }
    }
    return Array.from(seen.entries()).map(([name, link]) => ({name, link}));
};

const FallbackExtensionSvg = () => (
    <svg
        className={styles.cardFallbackIcon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.315 8.685a.98.98 0 0 1 .837-.276c.47.07.802.48.968.925a2.501 2.501 0 1 0 3.214-3.214c-.446-.166-.855-.497-.925-.968a.979.979 0 0 1 .276-.837l1.61-1.61a2.404 2.404 0 0 1 1.705-.707c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z" />
    </svg>
);

class ExtensionIcon extends React.PureComponent {
    constructor (props) {
        super(props);
        this.state = {failed: false};
        this.handleError = this.handleError.bind(this);
    }
    componentDidUpdate (prevProps) {
        if (prevProps.src !== this.props.src && this.state.failed) {
            this.setState({failed: false});
        }
    }
    handleError () {
        this.setState({failed: true});
    }
    render () {
        const resolved = resolveIconSrc(this.props.src);
        return (
            <div className={styles.cardPreview}>
                {resolved && !this.state.failed ? (
                    <img
                        className={styles.cardIcon}
                        loading="lazy"
                        src={resolved}
                        alt=""
                        onError={this.handleError}
                    />
                ) : (
                    <FallbackExtensionSvg />
                )}
            </div>
        );
    }
}

ExtensionIcon.propTypes = {
    src: PropTypes.string
};

class ExtensionBrowser extends React.Component {
    constructor (props) {
        super(props);
        this.state = {
            loading: true,
            refreshing: false,
            error: null,
            offline: false,
            offlineError: null,
            fromCache: false,
            updatedAt: null,
            extensions: [],
            cachedUrls: new Set(),
            cacheStats: null,
            activeSource: 'all',
            activeCat: 'all',
            pickerExt: null,
            progress: null,
            busyUrl: null
        };
        this.scrollRef = React.createRef();
        this.unsubscribeProgress = null;
        this.handleKeyDown = this.handleKeyDown.bind(this);
        this.loadCatalog = this.loadCatalog.bind(this);
        this.refreshStats = this.refreshStats.bind(this);
        this.handleClearCache = this.handleClearCache.bind(this);
    }

    isRu () {
        return Boolean(this.props.locale && this.props.locale.toLowerCase().startsWith('ru'));
    }

    componentDidMount () {
        window.addEventListener('keydown', this.handleKeyDown, true);
        if (hasPreloadGallery()) {
            this.unsubscribeProgress = window.EditorPreload.communityGallery.onProgress(data => {
                if (this.state.progress && data && data.url === this.state.progress.url) {
                    const isRu = this.isRu();
                    this.setState(prev => (prev.progress ? {
                        progress: {
                            ...prev.progress,
                            percent: data.percent,
                            label: isRu ?
                                `Скачиваем и кешируем расширение... (${data.percent}%)` :
                                `Downloading & caching extension... (${data.percent}%)`
                        }
                    } : null));
                }
            });
        }
        this.loadCatalog(false);
        this.refreshStats();
    }

    componentWillUnmount () {
        window.removeEventListener('keydown', this.handleKeyDown, true);
        if (this.unsubscribeProgress) {
            this.unsubscribeProgress();
        }
    }

    handleKeyDown (ev) {
        if (ev.key !== 'Escape') return;
        if (this.state.progress) {
            ev.stopPropagation();
            return;
        }
        if (this.state.pickerExt) {
            ev.stopPropagation();
            this.setState({pickerExt: null});
        }
    }

    async refreshStats () {
        if (!hasPreloadGallery()) return;
        try {
            const stats = await window.EditorPreload.communityGallery.getStats();
            this.setState({cacheStats: stats});
        } catch (e) {
            console.error(e);
        }
    }

    async loadCatalog (forceRefresh) {
        const isRu = this.isRu();
        this.setState(forceRefresh ? {refreshing: true, error: null} : {loading: true, error: null});

        if (!hasPreloadGallery()) {
            try {
                const response = await fetch(CATALOG_URL);
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                const catalog = await response.json();
                const sorted = (catalog.extensions || []).slice().sort((a, b) =>
                    (a.name || '').localeCompare(b.name || '', isRu ? 'ru' : 'en')
                );
                this.setState({
                    loading: false,
                    refreshing: false,
                    error: null,
                    offline: false,
                    fromCache: false,
                    updatedAt: Date.now(),
                    extensions: sorted,
                    cachedUrls: new Set()
                });
            } catch (err) {
                this.setState({
                    loading: false,
                    refreshing: false,
                    offline: true,
                    error: String(err && err.message ? err.message : err)
                });
            }
            return;
        }

        try {
            const res = await window.EditorPreload.communityGallery.getCatalog({forceRefresh});
            if (!res || !res.ok || !res.catalog) {
                this.setState({
                    loading: false,
                    refreshing: false,
                    offline: true,
                    error: (res && res.error) || (isRu ? 'Не удалось загрузить каталог расширений' : 'Failed to load extension catalog')
                });
                return;
            }
            const sorted = (res.catalog.extensions || []).slice().sort((a, b) =>
                (a.name || '').localeCompare(b.name || '', isRu ? 'ru' : 'en')
            );
            this.setState({
                loading: false,
                refreshing: false,
                error: null,
                offline: Boolean(res.offline),
                offlineError: res.offlineError || null,
                fromCache: Boolean(res.fromCache),
                updatedAt: res.updatedAt || null,
                extensions: sorted,
                cachedUrls: new Set(res.cachedUrls || [])
            });
            this.refreshStats();
        } catch (err) {
            this.setState({
                loading: false,
                refreshing: false,
                offline: true,
                error: String(err && err.message ? err.message : err)
            });
        }
    }

    isVariantAvailableOffline (variant) {
        if (!variant || !variant.url) return false;
        if (variant.source === 'official' || variant.url.startsWith('https://extensions.turbowarp.org/')) {
            return true;
        }
        return this.state.cachedUrls.has(variant.url);
    }

    isVariantInCommunityCache (variant) {
        if (!variant || !variant.url) return false;
        if (variant.url.startsWith('https://extensions.turbowarp.org/')) return false;
        return this.state.cachedUrls.has(variant.url);
    }

    communitySources (ext) {
        return new Set((ext.variants || []).filter(v => v.source !== 'official').map(v => v.source));
    }

    isExclusiveTo (ext, source) {
        const cs = this.communitySources(ext);
        return cs.size === 1 && cs.has(source);
    }

    matchesSource (ext) {
        const {activeSource} = this.state;
        const variants = ext.variants || [];
        if (activeSource === 'all') return variants.length > 0;
        if (activeSource === '__cached__') {
            return variants.some(v => this.isVariantInCommunityCache(v));
        }
        if (activeSource === '__multi__') return this.communitySources(ext).size > 1;
        if (activeSource === 'official') return variants.some(v => v.source === 'official');
        return this.isExclusiveTo(ext, activeSource);
    }

    variantsForActiveSource (ext) {
        const {activeSource} = this.state;
        const variants = ext.variants || [];
        if (
            activeSource === 'all' ||
            activeSource === 'official' ||
            activeSource === '__multi__' ||
            activeSource === '__cached__'
        ) {
            return variants;
        }
        const filtered = variants.filter(v => v.source === activeSource);
        return filtered.length ? filtered : variants;
    }

    bestVariant (ext) {
        const vs = this.variantsForActiveSource(ext);
        return vs.find(v => !v.deprecated) || vs[0] || {};
    }

    async importVariant (ext, variant) {
        if (!variant || !variant.url) return;
        const isRu = this.isRu();
        const sourceLabels = getSourceLabels(isRu);
        const authorInfo = getVariantAuthor(variant, ext);
        const sourceLabel = variant.source_label || sourceLabels[variant.source] || variant.source || (isRu ? 'Сообщество' : 'Community');
        const sourceEmoji = variant.source_emoji || SOURCE_EMOJI[variant.source] || '🧩';

        this.setState({
            pickerExt: null,
            progress: {
                url: variant.url,
                name: ext.name || (isRu ? 'Расширение' : 'Extension'),
                meta: `${sourceEmoji} ${sourceLabel}${authorInfo.name ? ` · ${isRu ? 'Автор' : 'Author'}: ${authorInfo.name}` : ''}`,
                percent: 10,
                label: this.isVariantAvailableOffline(variant)
                    ? (isRu ? 'Загружаем из локального кеша...' : 'Loading from local cache...')
                    : (isRu ? 'Скачиваем и кешируем расширение...' : 'Downloading & caching extension...')
            }
        });

        try {
            if (hasPreloadGallery()) {
                const cacheRes = await window.EditorPreload.communityGallery.ensureCached({
                    url: variant.url,
                    name: ext.name,
                    author: authorInfo.name,
                    authorLink: authorInfo.link,
                    source: variant.source,
                    sourceLabel,
                    sourceEmoji,
                    documentation: variant.documentation || null,
                    image: variant.image || ext.image || null
                });

                if (!cacheRes || !cacheRes.ok) {
                    throw new Error(isRu ? 'Не удалось закешировать расширение' : 'Failed to cache extension');
                }

                if (!cacheRes.bundledOfficial) {
                    this.setState(prev => {
                        const next = new Set(prev.cachedUrls);
                        next.add(variant.url);
                        return {cachedUrls: next};
                    });
                }
            }

            this.setState(prev => (prev.progress ? {
                progress: {
                    ...prev.progress,
                    percent: 90,
                    label: isRu ? 'Добавляем расширение в проект...' : 'Adding extension to project...'
                }
            } : null));

            await this.props.vm.extensionManager.loadExtensionURL(variant.url);

            this.setState(prev => (prev.progress ? {
                progress: {
                    ...prev.progress,
                    percent: 100,
                    label: isRu ? 'Готово!' : 'Done!'
                }
            } : null));

            this.refreshStats();

            setTimeout(() => {
                this.setState({progress: null});
                if (this.props.onRequestClose) {
                    this.props.onRequestClose();
                }
            }, 220);
        } catch (err) {
            console.error('Failed to import extension:', err);
            this.setState({progress: null});
            // eslint-disable-next-line no-alert
            alert(isRu ? `Ошибка загрузки «${ext.name}»: ${err && err.message ? err.message : err}` : `Failed to load "${ext.name}": ${err && err.message ? err.message : err}`);
        }
    }

    async downloadVariant (ext, variant) {
        if (!variant || !variant.url) return;
        const isRu = this.isRu();
        const sourceLabels = getSourceLabels(isRu);
        const filename = safeFileName(ext.name);
        const authorInfo = getVariantAuthor(variant, ext);
        const sourceLabel = variant.source_label || sourceLabels[variant.source] || variant.source || 'Community';

        this.setState({busyUrl: variant.url});
        try {
            let sourceText = null;
            if (hasPreloadGallery()) {
                const res = await window.EditorPreload.communityGallery.getSource({
                    url: variant.url,
                    name: ext.name,
                    author: authorInfo.name,
                    authorLink: authorInfo.link,
                    source: variant.source,
                    sourceLabel,
                    sourceEmoji: variant.source_emoji || SOURCE_EMOJI[variant.source] || '🧩',
                    documentation: variant.documentation || null,
                    image: variant.image || ext.image || null
                });

                if (!res || !res.ok || typeof res.source !== 'string') {
                    throw new Error(isRu ? 'Не удалось получить исходный код расширения' : 'Failed to fetch extension source code');
                }
                sourceText = res.source;

                if (!variant.url.startsWith('https://extensions.turbowarp.org/')) {
                    this.setState(prev => {
                        const next = new Set(prev.cachedUrls);
                        next.add(variant.url);
                        return {cachedUrls: next};
                    });
                    this.refreshStats();
                }
            } else {
                const response = await fetch(variant.url);
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                sourceText = await response.text();
            }

            const header = [
                `/* ${filename}`,
                `   source: ${sourceLabel} (${variant.url})`,
                authorInfo.name ? `   author: ${authorInfo.name}` : null,
                '   WARNING: third-party code, may be malicious! */',
                ''
            ].filter(line => line !== null).join('\n');

            const blob = new Blob([header + sourceText], {type: 'application/javascript;charset=utf-8'});
            const objectUrl = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = objectUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(objectUrl), 5000);
        } catch (err) {
            console.error('Failed to download extension:', err);
            // eslint-disable-next-line no-alert
            alert(isRu ? `Ошибка скачивания «${ext.name}»: ${err && err.message ? err.message : err}` : `Failed to download "${ext.name}": ${err && err.message ? err.message : err}`);
        } finally {
            this.setState({busyUrl: null});
        }
    }

    async handleRemoveFromCache (url) {
        if (!hasPreloadGallery()) return;
        await window.EditorPreload.communityGallery.removeCached(url);
        this.setState(prev => {
            const next = new Set(prev.cachedUrls);
            next.delete(url);
            return {cachedUrls: next};
        });
        this.refreshStats();
    }

    async handleClearCache () {
        if (!hasPreloadGallery()) return;
        const isRu = this.isRu();
        // eslint-disable-next-line no-alert
        if (!confirm(isRu ?
            'Очистить локальный кеш расширений сообщества? (Официальные расширения Scratch/TurboWarp останутся встроенными.)' :
            'Clear local community extensions cache? (Official Scratch/TurboWarp extensions stay built-in.)'
        )) {
            return;
        }
        await window.EditorPreload.communityGallery.clearCache();
        this.setState({cachedUrls: new Set()});
        this.refreshStats();
    }

    handleCardAction (ext, mode) {
        const variants = ext.variants || [];
        if (variants.length <= 1 && variants[0]) {
            if (mode === 'download') {
                this.downloadVariant(ext, variants[0]);
            } else {
                this.importVariant(ext, variants[0]);
            }
        } else if (variants.length > 1) {
            this.setState({pickerExt: ext});
        }
    }

    selectCategory (cat) {
        this.setState({activeCat: cat});
        if (this.scrollRef.current) {
            this.scrollRef.current.scrollTo({top: 0, behavior: 'smooth'});
        }
    }

    render () {
        const isRu = this.isRu();
        const baseLabels = getSourceLabels(isRu);
        const {
            loading,
            refreshing,
            error,
            offline,
            updatedAt,
            extensions,
            cacheStats,
            activeSource,
            activeCat,
            pickerExt,
            progress,
            busyUrl
        } = this.state;

        const dynamicLabels = {...baseLabels};
        const dynamicEmojis = {...SOURCE_EMOJI};
        for (const ext of extensions) {
            for (const v of (ext.variants || [])) {
                if (v.source) {
                    if (v.source_label && !dynamicLabels[v.source]) {
                        dynamicLabels[v.source] = v.source_label;
                    }
                    if (v.source_emoji && !dynamicEmojis[v.source]) {
                        dynamicEmojis[v.source] = v.source_emoji;
                    }
                }
            }
        }

        const q = (this.props.searchQuery || '').trim().toLowerCase();

        const catCounts = {};
        const exclusiveCounts = {};
        let officialCount = 0;
        let multiCount = 0;
        let cachedExtCount = 0;

        for (const ext of extensions) {
            const vs = ext.variants || [];
            if (vs.some(v => v.source === 'official')) officialCount += 1;
            if (vs.some(v => this.isVariantInCommunityCache(v))) cachedExtCount += 1;
            const cs = this.communitySources(ext);
            if (cs.size === 1) {
                const only = Array.from(cs)[0];
                exclusiveCounts[only] = (exclusiveCounts[only] || 0) + 1;
            } else if (cs.size > 1) {
                multiCount += 1;
            }
            for (const cat of (ext.categories || [])) {
                catCounts[cat] = (catCounts[cat] || 0) + 1;
            }
        }

        const sortedCats = Object.keys(catCounts).sort((a, b) => a.localeCompare(b));
        const allSources = SOURCE_ORDER.concat(
            Object.keys(exclusiveCounts).filter(s => !SOURCE_ORDER.includes(s))
        );

        const filtered = extensions.filter(ext => {
            if (!this.matchesSource(ext)) return false;
            if (activeCat !== 'all' && !(ext.categories || []).includes(activeCat)) return false;
            if (!q) return true;
            const authorsText = getExtensionAuthors(ext).map(a => a.name).join(' ');
            const sourcesText = (ext.variants || [])
                .map(v => `${v.source || ''} ${v.source_label || ''} ${dynamicLabels[v.source] || ''}`)
                .join(' ');
            return (
                (ext.name || '').toLowerCase().includes(q) ||
                (ext.description || '').toLowerCase().includes(q) ||
                authorsText.toLowerCase().includes(q) ||
                sourcesText.toLowerCase().includes(q) ||
                (ext.categories || []).some(c => c.toLowerCase().includes(q))
            );
        });

        const updatedDateStr = formatDate(updatedAt);

        return (
            <div className={styles.browserRoot}>
                <div className={styles.browserScroll} ref={this.scrollRef}>
                    <div className={styles.statusBar}>
                        <div className={styles.statusInfo}>
                            <span className={styles.countPill}>
                                {isRu ? `Расширений: ${filtered.length}` : `Extensions: ${filtered.length}`}
                            </span>
                            {updatedDateStr ? (
                                <span className={styles.metaPill}>
                                    {isRu ? `Каталог: ${updatedDateStr}` : `Catalog: ${updatedDateStr}`}
                                </span>
                            ) : null}
                            {cacheStats ? (
                                <span
                                    className={styles.metaPill}
                                    title={isRu ? 'Кешированные сторонние расширения доступны офлайн' : 'Cached third-party extensions work offline'}
                                >
                                    {isRu ?
                                        `Кеш: ${cacheStats.cachedEntries} · ${formatBytes(cacheStats.totalBytes, true)}` :
                                        `Cache: ${cacheStats.cachedEntries} · ${formatBytes(cacheStats.totalBytes, false)}`}
                                </span>
                            ) : null}
                            {offline ? (
                                <span className={styles.offlinePill}>
                                    {isRu ? 'Офлайн-режим' : 'Offline mode'}
                                </span>
                            ) : null}
                        </div>

                        <div className={styles.statusActions}>
                            <button
                                type="button"
                                className={styles.toolbarBtn}
                                disabled={refreshing}
                                onClick={() => this.loadCatalog(true)}
                            >
                                {refreshing ?
                                    (isRu ? 'Обновление...' : 'Refreshing...') :
                                    (isRu ? 'Обновить каталог' : 'Refresh catalog')}
                            </button>
                            {cacheStats && cacheStats.cachedEntries > 0 ? (
                                <button
                                    type="button"
                                    className={`${styles.toolbarBtn} ${styles.toolbarBtnDanger}`}
                                    onClick={this.handleClearCache}
                                >
                                    {isRu ? 'Очистить кеш' : 'Clear cache'}
                                </button>
                            ) : null}
                        </div>
                    </div>

                    <div className={styles.filtersPanel}>
                        <div className={styles.filterGroup}>
                            <div className={styles.filtersLabel}>{isRu ? 'Категории' : 'Categories'}</div>
                            <div className={styles.filtersRow}>
                                <button
                                    type="button"
                                    className={`${styles.chip} ${activeCat === 'all' ? styles.chipActive : ''}`}
                                    onClick={() => this.setState({activeCat: 'all'})}
                                >
                                    {isRu ? 'Все' : 'All'} · {extensions.length}
                                </button>
                                {sortedCats.map(cat => (
                                    <button
                                        key={cat}
                                        type="button"
                                        className={`${styles.chip} ${activeCat === cat ? styles.chipActive : ''}`}
                                        onClick={() => this.setState({activeCat: cat})}
                                    >
                                        {cat} · {catCounts[cat]}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={styles.filterGroup}>
                            <div className={styles.filtersLabel}>{isRu ? 'Источники' : 'Sources'}</div>
                            <div className={styles.filtersRow}>
                                <button
                                    type="button"
                                    className={`${styles.chip} ${activeSource === 'all' ? styles.chipActive : ''}`}
                                    onClick={() => this.setState({activeSource: 'all'})}
                                >
                                    {isRu ? 'Все' : 'All'} · {extensions.length}
                                </button>
                                {hasPreloadGallery() ? (
                                    <button
                                        type="button"
                                        className={`${styles.chip} ${activeSource === '__cached__' ? styles.chipActive : ''}`}
                                        onClick={() => this.setState({activeSource: '__cached__'})}
                                    >
                                        {isRu ? 'В кеше (офлайн)' : 'Cached (offline)'} · {cachedExtCount}
                                    </button>
                                ) : null}
                                <button
                                    type="button"
                                    className={`${styles.chip} ${activeSource === 'official' ? styles.chipActive : ''}`}
                                    onClick={() => this.setState({activeSource: 'official'})}
                                >
                                    {`${dynamicEmojis.official || '✅'} ${isRu ? 'Официальная' : 'Official'} · ${officialCount}`}
                                </button>
                                {allSources
                                    .filter(s => s !== 'official' && exclusiveCounts[s])
                                    .map(s => (
                                        <button
                                            key={s}
                                            type="button"
                                            className={`${styles.chip} ${activeSource === s ? styles.chipActive : ''}`}
                                            onClick={() => this.setState({activeSource: s})}
                                        >
                                            {`${dynamicEmojis[s] || '🧩'} ${dynamicLabels[s] || s} · ${exclusiveCounts[s]}`}
                                        </button>
                                    ))}
                                {multiCount > 0 ? (
                                    <button
                                        type="button"
                                        className={`${styles.chip} ${activeSource === '__multi__' ? styles.chipActive : ''}`}
                                        onClick={() => this.setState({activeSource: '__multi__'})}
                                    >
                                        {isRu ? 'Несколько источников' : 'Multiple sources'} · {multiCount}
                                    </button>
                                ) : null}
                            </div>
                        </div>
                    </div>

                    <div className={styles.grid}>
                        {loading ? (
                            <div className={styles.stateBox}>
                                <Spinner large level="primary" />
                                <div>{isRu ? 'Загружаем каталог расширений...' : 'Loading extension catalog...'}</div>
                            </div>
                        ) : error ? (
                            <div className={styles.stateBox}>
                                <div>
                                    {isRu ? `Не удалось загрузить каталог: ${error}` : `Failed to load catalog: ${error}`}
                                </div>
                                <div className={styles.stateSubtext}>
                                    {isRu ?
                                        'Подключитесь к интернету один раз, чтобы каталог и выбранные расширения закешировались на диск.' :
                                        'Connect to the internet once so the catalog and selected extensions are cached to disk.'}
                                </div>
                            </div>
                        ) : filtered.length === 0 ? (
                            <div className={styles.stateBox}>
                                <div>{isRu ? 'По вашему запросу ничего не найдено' : 'No matching extensions found'}</div>
                                <div className={styles.stateSubtext}>
                                    {isRu ? 'Попробуйте изменить поисковый запрос или сбросить фильтры.' : 'Try changing your search query or resetting filters.'}
                                </div>
                            </div>
                        ) : filtered.map(ext => {
                            const best = this.bestVariant(ext);
                            const seenSources = [];
                            for (const v of (ext.variants || [])) {
                                if (!seenSources.includes(v.source)) seenSources.push(v.source);
                            }
                            seenSources.sort((a, b) => getSourceRank(a) - getSourceRank(b));
                            const authors = getExtensionAuthors(ext);
                            const hasCachedCommunity = (ext.variants || []).some(v => this.isVariantInCommunityCache(v));
                            const hasOfficial = (ext.variants || []).some(v => v.source === 'official');
                            const singleVariant = (ext.variants || []).length === 1 ? ext.variants[0] : null;
                            const isBusy = singleVariant && busyUrl === singleVariant.url;

                            return (
                                <div
                                    key={`${ext.name}-${best.url || ''}`}
                                    className={styles.card}
                                >
                                    <ExtensionIcon src={best.image || ext.image} />
                                    <div className={styles.cardName}>{ext.name}</div>

                                    <div className={styles.cardBadges}>
                                        {seenSources.map(s => (
                                            <span
                                                key={s}
                                                className={styles.sourceBadge}
                                                title={SOURCE_URLS[s] || dynamicLabels[s] || s}
                                            >
                                                {`${dynamicEmojis[s] || '🧩'} ${dynamicLabels[s] || s}`}
                                            </span>
                                        ))}
                                        {hasOfficial ? (
                                            <span
                                                className={styles.cachedBadge}
                                                title={isRu ? 'Вшито в редактор, работает без сети' : 'Bundled in editor, works offline'}
                                            >
                                                {isRu ? 'вшито офлайн' : 'bundled offline'}
                                            </span>
                                        ) : null}
                                        {hasCachedCommunity ? (
                                            <span
                                                className={styles.cachedBadge}
                                                title={isRu ? 'Сохранено в локальном кеше, работает без сети' : 'Saved in local cache, works offline'}
                                            >
                                                {isRu ? 'в кеше' : 'cached'}
                                            </span>
                                        ) : null}
                                        {ext.all_deprecated ? (
                                            <span className={styles.deprecatedBadge}>
                                                {isRu ? 'устарело' : 'deprecated'}
                                            </span>
                                        ) : null}
                                    </div>

                                    <div className={styles.cardAuthorRow}>
                                        <span className={styles.cardAuthorLabel}>
                                            {isRu ? 'Автор: ' : 'Author: '}
                                        </span>
                                        {authors.length > 0 ? authors.map((a, idx) => (
                                            <React.Fragment key={a.name}>
                                                {idx > 0 ? ', ' : null}
                                                {a.link ? (
                                                    <a
                                                        href={a.link}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className={styles.cardAuthorLink}
                                                    >
                                                        {a.name}
                                                    </a>
                                                ) : (
                                                    <span>{a.name}</span>
                                                )}
                                            </React.Fragment>
                                        )) : (
                                            <span>
                                                {`${isRu ? 'см. источник' : 'see source'} (${seenSources.map(s => dynamicLabels[s] || s).join(', ')})`}
                                            </span>
                                        )}
                                    </div>

                                    {ext.categories && ext.categories.length > 0 ? (
                                        <div className={styles.cardCats}>
                                            {ext.categories.map(cat => (
                                                <button
                                                    key={cat}
                                                    type="button"
                                                    className={styles.cardCat}
                                                    onClick={() => this.selectCategory(cat)}
                                                >
                                                    {cat}
                                                </button>
                                            ))}
                                        </div>
                                    ) : null}

                                    <div className={styles.cardDescription}>
                                        {ext.description || (isRu ? 'Без описания' : 'No description')}
                                    </div>

                                    <div className={styles.cardButtons}>
                                        <button
                                            type="button"
                                            className={styles.actionBtn}
                                            disabled={isBusy}
                                            onClick={() => this.handleCardAction(ext, 'import')}
                                        >
                                            {(ext.variants || []).length > 1
                                                ? (isRu ? `Источники (${ext.variants.length})` : `Sources (${ext.variants.length})`)
                                                : (isRu ? 'Импортировать' : 'Import')}
                                        </button>
                                        {singleVariant ? (
                                            <button
                                                type="button"
                                                className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}
                                                disabled={isBusy}
                                                onClick={() => this.handleCardAction(ext, 'download')}
                                            >
                                                {isBusy ? '...' : '.js'}
                                            </button>
                                        ) : null}
                                        {singleVariant && singleVariant.documentation ? (
                                            <a
                                                href={singleVariant.documentation}
                                                target="_blank"
                                                rel="noreferrer"
                                                className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}
                                            >
                                                {isRu ? 'Доки' : 'Docs'}
                                            </a>
                                        ) : null}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className={styles.footer}>
                        <div>
                            {isRu ? 'Каталог:' : 'Catalog:'}{' '}
                            <a href={GALLERY_URL} target="_blank" rel="noreferrer">
                                123asxcqasdc.github.io/turbowarp-extensions
                            </a>
                        </div>
                        <div>
                            {isRu ? 'Источники:' : 'Sources:'}{' '}
                            {SOURCE_ORDER.map((s, idx) => (
                                <React.Fragment key={s}>
                                    {idx > 0 ? ' · ' : null}
                                    <a href={SOURCE_URLS[s]} target="_blank" rel="noreferrer">
                                        {`${dynamicEmojis[s] || '🧩'} ${dynamicLabels[s] || s}`}
                                    </a>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>

                {pickerExt ? (
                    <div
                        className={styles.overlay}
                        onClick={e => {
                            if (e.target === e.currentTarget) {
                                this.setState({pickerExt: null});
                            }
                        }}
                    >
                        <div className={styles.subModal}>
                            <div className={styles.subModalHeader}>
                                <h3 className={styles.subModalTitle}>{pickerExt.name}</h3>
                                <button
                                    type="button"
                                    className={styles.subModalCloseIcon}
                                    aria-label={isRu ? 'Закрыть' : 'Close'}
                                    onClick={() => this.setState({pickerExt: null})}
                                >
                                    ×
                                </button>
                            </div>
                            <div className={styles.subModalBody}>
                                <div className={styles.subModalSub}>
                                    {isRu ?
                                        `Выберите источник (${(pickerExt.variants || []).length} доступно)` :
                                        `Choose a source (${(pickerExt.variants || []).length} available)`}
                                </div>
                                {(pickerExt.variants || [])
                                    .slice()
                                    .sort((a, b) => getSourceRank(a.source) - getSourceRank(b.source))
                                    .map((v, i) => {
                                        const authorInfo = getVariantAuthor(v, pickerExt);
                                        const sourceLabel = v.source_label || dynamicLabels[v.source] || v.source;
                                        const sourceEmoji = v.source_emoji || dynamicEmojis[v.source] || '🧩';
                                        const sourceHome = SOURCE_URLS[v.source];
                                        const isOfficial = v.source === 'official' || (v.url || '').startsWith('https://extensions.turbowarp.org/');
                                        const isCached = this.isVariantInCommunityCache(v);
                                        const isBusy = busyUrl === v.url;

                                        return (
                                            <div key={`${v.source}-${v.url}-${i}`} className={styles.variantCard}>
                                                <div className={styles.variantHead}>
                                                    {sourceHome ? (
                                                        <a
                                                            href={sourceHome}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className={styles.variantSource}
                                                        >
                                                            {`${sourceEmoji} ${sourceLabel}`}
                                                        </a>
                                                    ) : (
                                                        <span className={styles.variantSource}>
                                                            {`${sourceEmoji} ${sourceLabel}`}
                                                        </span>
                                                    )}
                                                    <div className={styles.cardBadges}>
                                                        {isOfficial ? (
                                                            <span className={styles.cachedBadge}>
                                                                {isRu ? 'вшито офлайн' : 'bundled offline'}
                                                            </span>
                                                        ) : null}
                                                        {isCached ? (
                                                            <span className={styles.cachedBadge}>
                                                                {isRu ? 'в кеше' : 'cached'}
                                                            </span>
                                                        ) : null}
                                                        {v.deprecated ? (
                                                            <span className={styles.deprecatedBadge}>
                                                                {isRu ? 'устарело' : 'deprecated'}
                                                            </span>
                                                        ) : null}
                                                    </div>
                                                </div>

                                                <div className={styles.variantAuthor}>
                                                    <b>{isRu ? 'Автор:' : 'Author:'}</b>{' '}
                                                    {authorInfo.name ? (
                                                        authorInfo.link ? (
                                                            <a href={authorInfo.link} target="_blank" rel="noreferrer">
                                                                {authorInfo.name}
                                                            </a>
                                                        ) : authorInfo.name
                                                    ) : (isRu ? `не указан (галерея: ${sourceLabel})` : `not specified (gallery: ${sourceLabel})`)}
                                                </div>

                                                {v.description ? (
                                                    <div className={styles.variantDesc}>{v.description}</div>
                                                ) : null}

                                                <div className={styles.variantActions}>
                                                    <button
                                                        type="button"
                                                        className={styles.actionBtn}
                                                        disabled={isBusy}
                                                        onClick={() => this.importVariant(pickerExt, v)}
                                                    >
                                                        {isRu ? 'Импортировать' : 'Import'}
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}
                                                        disabled={isBusy}
                                                        onClick={() => this.downloadVariant(pickerExt, v)}
                                                    >
                                                        {isBusy ? '...' : (isRu ? 'Скачать .js' : 'Download .js')}
                                                    </button>
                                                    {v.documentation ? (
                                                        <a
                                                            href={v.documentation}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}
                                                        >
                                                            {isRu ? 'Доки' : 'Docs'}
                                                        </a>
                                                    ) : null}
                                                    {isCached ? (
                                                        <button
                                                            type="button"
                                                            className={`${styles.toolbarBtn} ${styles.toolbarBtnDanger}`}
                                                            onClick={() => this.handleRemoveFromCache(v.url)}
                                                        >
                                                            {isRu ? 'Удалить из кеша' : 'Uncache'}
                                                        </button>
                                                    ) : null}
                                                </div>
                                            </div>
                                        );
                                    })}
                            </div>
                        </div>
                    </div>
                ) : null}

                {progress ? (
                    <div className={styles.overlay}>
                        <div className={styles.progressBox}>
                            <div className={styles.progressTitle}>{progress.name}</div>
                            <div className={styles.progressMeta}>{progress.meta}</div>
                            <div className={styles.progressLabel}>{progress.label}</div>
                            <div className={styles.progressTrack}>
                                <div
                                    className={styles.progressFill}
                                    style={{width: `${Math.max(0, Math.min(100, progress.percent || 0))}%`}}
                                />
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>
        );
    }
}

ExtensionBrowser.propTypes = {
    locale: PropTypes.string,
    onRequestClose: PropTypes.func,
    searchQuery: PropTypes.string,
    vm: PropTypes.shape({
        extensionManager: PropTypes.shape({
            loadExtensionURL: PropTypes.func.isRequired
        }).isRequired
    }).isRequired
};

export default ExtensionBrowser;
