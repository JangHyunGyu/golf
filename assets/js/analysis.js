/**
 * Dance Analysis Logic
 * Handles file upload, API communication, and UI updates.
 * Depends on a global `ANALYSIS_CONFIG` object for localization.
 */

/**
 * Language Redirection Logic
 */
const detectBrowserLanguage = () => {
  const candidate = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages[0]
    : navigator.language || navigator.userLanguage || "";

  if (!candidate) return null;

  const lowered = candidate.toLowerCase();
  if (lowered.startsWith("ko")) return "ko";
  if (lowered.startsWith("ja")) return "ja";
  return "en";
};

(function() {
    const docLang = (document.documentElement.lang || "en").toLowerCase();
    const browserLang = detectBrowserLanguage();

    // 검색 봇 감지 (SEO 문제 방지)
    if (/bot|crawl|spider|slurp|facebookexternalhit|mediapartners/i.test(navigator.userAgent)) return;
    if (new URLSearchParams(window.location.search).get("id")) return;
    const isBot = /bot|crawl|spider|slurp|facebookexternalhit|mediapartners/i.test(navigator.userAgent);
    
    // 내부 이동 감지 (사이트 내에서 링크 클릭으로 이동한 경우 리다이렉트 방지)
    const referrer = document.referrer;
    const isInternal = referrer && referrer.indexOf(window.location.hostname) !== -1;

    // 봇이 아니고, 내부 이동이 아닐 때만(외부 유입/첫 진입) 브라우저 언어에 따라 리다이렉션합니다.
    if (browserLang && !isBot && !isInternal) {
        const currentPath = window.location.pathname;
        const currentFile = currentPath.substring(currentPath.lastIndexOf('/') + 1) || "";
        const hasHtmlExtension = /\.html$/i.test(currentFile);

        // 현재 파일명에서 기본 이름 추출 (예: analysis-en -> analysis)
        let baseName = currentFile.replace(/-en(\.html)?$|-jp(\.html)?$|(\.html)$/, "");
        if (!baseName || baseName === "index") baseName = "index";
        const localizedFile = (file) => {
            if (!file || file === "/" || !hasHtmlExtension || file.endsWith(".html")) return file;
            return `${file}.html`;
        };

        let targetFile = null;

        // 브라우저 언어와 현재 페이지 언어가 다를 경우 타겟 파일 설정
        if (browserLang === "ko" && !docLang.startsWith("ko")) {
            targetFile = localizedFile(baseName === "index" ? "/" : baseName);
        } else if (browserLang === "ja" && !docLang.startsWith("ja")) {
            targetFile = localizedFile(baseName + "-jp");
        } else if (browserLang === "en" && !docLang.startsWith("en")) {
            targetFile = localizedFile(baseName + "-en");
        }

        // 타겟 파일이 존재하고 현재 파일과 다를 경우 이동
        if (targetFile && targetFile !== currentFile) {
            window.location.replace(targetFile + window.location.search + window.location.hash);
        }
    }
})();

const ANALYSIS_LANGUAGE = (() => {
    const language = (document.documentElement.lang || "en").toLowerCase().split("-")[0];
    return ["ko", "en", "ja"].includes(language) ? language : "en";
})();

const ANALYSIS_CLIENT_MESSAGES = ({
    ko: {
        rejection: "올린 영상에서 골프 스윙이 보이지 않아 분석할 수 없습니다. 골프 스윙 영상으로 다시 시도해 주세요.",
        initFailed: "영상 업로드 준비에 실패했습니다.",
        uploadPartFailed: "영상 {part}번째 조각 업로드에 실패했습니다.",
        uploadNetwork: "영상 {part}번째 조각을 업로드하는 중 네트워크 오류가 발생했습니다.",
        uploadTimeout: "영상 {part}번째 조각 업로드 시간이 초과되었습니다.",
        uploadCompletionFailed: "영상 업로드 완료 처리에 실패했습니다.",
        statusCheckFailed: "영상 처리 상태를 확인하지 못했습니다.",
        processingFailed: "서버에서 영상을 처리하지 못했습니다.",
        processingTimeout: "영상 처리 대기 시간이 초과되었습니다.",
        analysisFailed: "영상 분석에 실패했습니다.",
        emptyResponse: "분석 결과가 비어 있습니다.",
        invalidResponse: "서버 분석 결과 형식이 올바르지 않습니다.",
        resultNotFound: "공유된 분석 결과를 찾을 수 없습니다.",
        videoOnly: "영상 파일만 올릴 수 있습니다. mp4, webm, mov 파일을 선택해 주세요.",
        emptyFile: "빈 영상 파일은 업로드할 수 없습니다.",
    },
    en: {
        rejection: "We couldn't identify a golf swing in the uploaded video, so it can't be analyzed. Please try again with a golf swing video.",
        initFailed: "Failed to prepare the video upload.",
        uploadPartFailed: "Failed to upload video part {part}.",
        uploadNetwork: "A network error occurred while uploading video part {part}.",
        uploadTimeout: "The upload of video part {part} timed out.",
        uploadCompletionFailed: "Failed to complete the video upload.",
        statusCheckFailed: "Failed to check the video processing status.",
        processingFailed: "The server could not process the video.",
        processingTimeout: "Video processing timed out.",
        analysisFailed: "Video analysis failed.",
        emptyResponse: "The server returned an empty analysis result.",
        invalidResponse: "The server returned an invalid analysis result.",
        resultNotFound: "The shared analysis result was not found.",
        videoOnly: "Only video files can be uploaded. Choose an mp4, webm, or mov file.",
        emptyFile: "An empty video file can't be uploaded.",
    },
    ja: {
        rejection: "アップロードされた動画でゴルフスイングを確認できなかったため、分析できません。ゴルフスイングの動画でもう一度お試しください。",
        initFailed: "動画アップロードの準備に失敗しました。",
        uploadPartFailed: "動画のパート{part}のアップロードに失敗しました。",
        uploadNetwork: "動画のパート{part}のアップロード中にネットワークエラーが発生しました。",
        uploadTimeout: "動画のパート{part}のアップロードがタイムアウトしました。",
        uploadCompletionFailed: "動画アップロードの完了処理に失敗しました。",
        statusCheckFailed: "動画の処理状況を確認できませんでした。",
        processingFailed: "サーバーで動画を処理できませんでした。",
        processingTimeout: "動画処理がタイムアウトしました。",
        analysisFailed: "動画の分析に失敗しました。",
        emptyResponse: "サーバーから空の分析結果が返されました。",
        invalidResponse: "サーバーから無効な分析結果が返されました。",
        resultNotFound: "共有された分析結果が見つかりません。",
        videoOnly: "動画ファイルのみアップロードできます。mp4、webm、movファイルを選んでください。",
        emptyFile: "空の動画ファイルはアップロードできません。",
    },
})[ANALYSIS_LANGUAGE];

function videoMimeType(file) {
    const type = String(((file === null || file === void 0 ? void 0 : file.type)) || "").split(";")[0].trim().toLowerCase();
    if (type.startsWith("video/")) return type;
    const name = String(((file === null || file === void 0 ? void 0 : file.name)) || "").toLowerCase();
    if (name.endsWith(".webm")) return "video/webm";
    if (name.endsWith(".mov")) return "video/quicktime";
    if (name.endsWith(".m4v")) return "video/x-m4v";
    if (name.endsWith(".mp4")) return "video/mp4";
    return "";
}

function analysisMessage(key, values = {}) {
    return Object.entries(values).reduce(
        (message, [name, value]) => message.split(`{${name}}`).join(String(value)),
        ANALYSIS_CLIENT_MESSAGES[key] || ANALYSIS_CLIENT_MESSAGES.analysisFailed
    );
}

function analysisApiUrl(baseUrl, action, params = {}) {
    const url = new URL(baseUrl);
    url.searchParams.set("action", action);
    url.searchParams.set("lang", ANALYSIS_LANGUAGE);
    Object.entries(params).forEach(([name, value]) => url.searchParams.set(name, String(value)));
    return url.toString();
}

function xhrApiError(xhr, fallbackKey, values = {}) {
    try {
        const payload = JSON.parse(xhr.responseText || "{}");
        if (typeof payload.error === "string" && payload.error.trim()) return payload.error;
    } catch (_) {
        // Use the localized client fallback below.
    }
    return `${analysisMessage(fallbackKey, values)} (${xhr.status || 0})`;
}

async function responseApiError(response, fallbackKey) {
    const text = await response.text();
    try {
        const payload = JSON.parse(text);
        if (typeof payload.error === "string" && payload.error.trim()) return payload.error;
    } catch (_) {
        // Use the localized client fallback below.
    }
    return `${analysisMessage(fallbackKey)} (${response.status})`;
}

// Kakao SDK Init
try {
    Kakao.init('41684f8ded61c7e396e37031d51bbc3c'); 
} catch (e) {
    console.warn("Kakao SDK init failed (Key not set)");
}

const videoInput = document.getElementById('videoInput');
const analyzeBtn = document.getElementById('analyzeBtn');
const fileNameDiv = document.getElementById('fileName');
const dropZone = document.getElementById('dropZone');

// Modal Elements
const resultModal = document.getElementById('resultModal');
const modalContainer = resultModal ? resultModal.querySelector('.modal-container') : null;
const modalBody = document.getElementById('modalBody');
const modalTitle = document.getElementById('modalTitle');
const modalFooter = document.getElementById('modalFooter');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const modalCloseBtn = document.getElementById('modalCloseBtn');

// Guide Modal Elements
const guideBtn = document.getElementById('guideBtn');
const guideModal = document.getElementById('guideModal');
const guideCloseBtn = document.getElementById('guideCloseBtn');

let isAnalyzing = false;
let latestAnalysisResult = "";
let currentAnalysisId = null;

// --- JSON Analysis Renderer ---
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = String(text);
    return div.innerHTML;
}

function highlightScores(escaped, unit) {
    const safeUnit = String(unit || "점").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`(^|[^\\d.])(\\d{1,2}\\.\\d{1,2})(?![\\d.])\\s*${safeUnit}`, "g");
    return escaped.replace(pattern, `$1<span class="score">$2${unit}</span>`);
}

function formatScoreDisplay(rawScore, unit, decimals = 1) {
    const parsed = (rawScore === null || rawScore === undefined || rawScore === '') ? NaN : parseFloat(String(rawScore));
    if (Number.isFinite(parsed)) return `${parsed.toFixed(decimals)}${unit}`;
    return escapeHtml(rawScore != null && String(rawScore).trim() ? String(rawScore) : 'N/A');
}

function formatAnalysisPlainText(content) {
    let data;
    try {
        data = parseAnalysisPayload(content);
    } catch (_) {
        return String(content || '').trim();
    }
    if (!data || typeof data !== 'object' || Array.isArray(data) || (!data.rejected && !data.summary && !Array.isArray(data.detailScores))) {
        return String(content || '').trim();
    }
    const msg = ANALYSIS_CONFIG.messages;
    const unit = msg.scoreUnit || '점';
    if (data.rejected) return ANALYSIS_CLIENT_MESSAGES.rejection;
    const lines = [];
    lines.push(`1. ${msg.sectionSummary || '총평'}`);
    lines.push(`- ${msg.labelStrengths || '장점'}: ${(data.summary && data.summary.strengths) || ''}`);
    lines.push(`- ${msg.labelWeaknesses || '단점 및 개선점'}: ${(data.summary && data.summary.weaknesses) || ''}`);
    lines.push('');
    lines.push(`2. ${msg.sectionDetail || '항목별 분석'}`);
    if (Array.isArray(data.detailScores)) {
        data.detailScores.forEach((item, i) => {
            if (!item || typeof item !== 'object') return;
            const parsed = (item.score === null || item.score === undefined || item.score === '') ? NaN : parseFloat(String(item.score));
            const s = Number.isFinite(parsed) ? `${parsed.toFixed(1)}${unit}` : String(item.score || 'N/A');
            lines.push(`${i + 1}. ${item.name || ''}: ${s}`);
            if (item.comment) lines.push(`   ${item.comment}`);
        });
    }
    lines.push('');
    lines.push(`3. ${msg.sectionOverall || '종합 평점 및 등급'}`);
    const op = (data.overallScore === null || data.overallScore === undefined || data.overallScore === '') ? NaN : parseFloat(String(data.overallScore));
    lines.push(`- ${msg.labelScore || '종합 점수'}: ${Number.isFinite(op) ? `${op.toFixed(2)}${unit}` : String(data.overallScore || 'N/A')}`);
    if (data.grade) lines.push(`- ${msg.labelGrade || '등급'}: ${data.grade}`);
    lines.push('');
    lines.push(`4. ${msg.sectionLesson || '다음에 해볼 한 가지'}`);
    lines.push(String(data.onePointLesson || '').trim());
    return lines.join('\n').trim();
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 30000) {
    if (typeof AbortController !== 'function') return fetch(url, options);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        return await fetch(url, { ...options, signal: controller.signal });
    } finally {
        clearTimeout(timer);
    }
}

function parseAnalysisPayload(content) {
    const trimmed = String(content || "").trim()
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/, "");
    try {
        return JSON.parse(trimmed);
    } catch (error) {
        const start = trimmed.indexOf("{");
        const end = trimmed.lastIndexOf("}");
        if (start >= 0 && end > start) {
            try {
                return JSON.parse(trimmed.slice(start, end + 1));
            } catch (_) {
                // Keep the original parse failure and use the markdown fallback.
            }
        }
        throw error;
    }
}

function sanitizeAnalysisHtml(html) {
    const template = document.createElement("template");
    template.innerHTML = String(html || "");
    const allowedTags = new Set([
        "P", "BR", "HR", "H1", "H2", "H3", "H4", "H5", "H6",
        "UL", "OL", "LI", "STRONG", "B", "EM", "I", "U", "S", "DEL",
        "CODE", "PRE", "BLOCKQUOTE", "SPAN", "DIV", "TABLE", "THEAD",
        "TBODY", "TR", "TH", "TD", "A"
    ]);
    const clean = (node) => {
        [...node.childNodes].forEach((child) => {
            if (child.nodeType === 3) return;
            if (child.nodeType !== 1) {
                child.remove();
                return;
            }
            if (child.namespaceURI !== "http://www.w3.org/1999/xhtml" || !allowedTags.has(child.tagName)) {
                child.remove();
                return;
            }
            const tag = child.tagName;
            [...child.attributes].forEach((attr) => {
                const name = attr.name.toLowerCase();
                if (name === "class") {
                    const safeCls = attr.value.replace(/[^a-zA-Z0-9_\-\s]/g, "").trim();
                    if (safeCls) child.setAttribute("class", safeCls);
                    else child.removeAttribute(attr.name);
                    return;
                }
                if (tag === "A" && name === "href") {
                    try {
                        const parsed = new URL(attr.value, window.location.href);
                        if (parsed.protocol === "http:" || parsed.protocol === "https:") {
                            child.setAttribute("href", parsed.href);
                            child.setAttribute("rel", "noopener noreferrer");
                            return;
                        }
                    } catch (_) {}
                }
                child.removeAttribute(attr.name);
            });
            clean(child);
        });
    };
    clean(template.content);
    return template.innerHTML;
}

function highlightText(text) {
    let escaped = escapeHtml(text);
    // Highlight timestamps [mm:ss] or [mm:ss~mm:ss] or [mm:ss - mm:ss]
    escaped = escaped.replace(/\[(\d{2}:\d{2}(?:\s*[~\-]\s*\d{2}:\d{2})?)\]/g, '<span class="timestamp">[$1]</span>');
    return highlightScores(escaped, ANALYSIS_CONFIG.messages.scoreUnit || "점");
}

function renderJsonAnalysis(content) { var __oc0, __oc1;
    let data;
    try {
        data = parseAnalysisPayload(content);
    } catch (e) {
        return null; // Not JSON, fallback to markdown
    }

    if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
    if (!data.rejected && !data.summary && !Array.isArray(data.detailScores)) return null;

    const msg = ANALYSIS_CONFIG.messages;
    const unit = msg.scoreUnit || '점';

    // Rejected
    if (data.rejected) {
        return `<p class="modal-status-rejected">${escapeHtml(ANALYSIS_CLIENT_MESSAGES.rejection)}</p>`;
    }

    let html = '';

    // 1. Summary
    html += `<h3>1. ${escapeHtml(msg.sectionSummary || '총평')}</h3>`;
    html += `<ul>`;
    html += `<li><strong>${escapeHtml(msg.labelStrengths || '장점')}:</strong> ${highlightText((((__oc0 = data.summary) === null || __oc0 === void 0 ? void 0 : __oc0.strengths)) || '')}</li>`;
    html += `<li><strong>${escapeHtml(msg.labelWeaknesses || '단점 및 개선점')}:</strong> ${highlightText((((__oc1 = data.summary) === null || __oc1 === void 0 ? void 0 : __oc1.weaknesses)) || '')}</li>`;
    html += `</ul>`;

    // 2. Detail Scores
    html += `<h3>2. ${escapeHtml(msg.sectionDetail || '항목별 분석')}</h3>`;
    if (data.detailScores && Array.isArray(data.detailScores)) {
        data.detailScores.forEach((item, i) => {
            if (!item || typeof item !== 'object') return;
            html += `<div style="margin-bottom:1.2rem;">`;
            html += `<p style="margin:0 0 0.3rem 0;"><strong>${i + 1}. ${escapeHtml(item.name || '')}</strong>: <span class="score">${formatScoreDisplay(item.score, unit, 1)}</span></p>`;
            html += `<p style="margin:0 0 0 1rem; line-height:1.7;">${highlightText(item.comment || '')}</p>`;
            html += `</div>`;
        });
    }

    // 3. Overall Score & Grade
    html += `<h3>3. ${escapeHtml(msg.sectionOverall || '종합 평점 및 등급')}</h3>`;
    html += `<ul>`;
    html += `<li><strong>${escapeHtml(msg.labelScore || '종합 점수')}:</strong> <span class="score">${formatScoreDisplay(data.overallScore, unit, 2)}</span></li>`;
    html += `<li><strong>${escapeHtml(msg.labelGrade || '등급')}:</strong> ${escapeHtml(data.grade || '')}</li>`;
    html += `</ul>`;

    // 4. One Point Lesson
    html += `<h3>4. ${escapeHtml(msg.sectionLesson || '다음에 해볼 한 가지')}</h3>`;
    html += `<ul><li>${highlightText(data.onePointLesson || '')}</li></ul>`;

    return html;
}

function renderMarkdownFallback(content) {
    let formattedContent;
    if (typeof marked !== 'undefined' && marked.parse) {
        formattedContent = sanitizeAnalysisHtml(marked.parse(content));
    } else {
        formattedContent = escapeHtml(content).replace(/\n/g, '<br>');
    }
    const unit = ANALYSIS_CONFIG.messages.scoreUnit || '점';
    const template = document.createElement('template');
    template.innerHTML = formattedContent;
    const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let current;
    while ((current = walker.nextNode())) textNodes.push(current);
    textNodes.forEach((node) => {
        const val = node.nodeValue || '';
        const escaped = escapeHtml(val);
        const withTs = escaped.replace(/\[(\d{2}:\d{2}(?:\s*[~-]\s*\d{2}:\d{2})?)\]/g, '<span class="timestamp">[$1]</span>');
        const next = highlightScores(withTs, unit);
        if (next !== escaped) {
            const span = document.createElement('span');
            span.innerHTML = next;
            node.replaceWith(...span.childNodes);
        }
    });
    return template.innerHTML;
}
// --- End JSON Analysis Renderer ---

// Cache for re-analysis
let lastUploadedFileMetadata = null;
let lastUploadedFileUri = null;
let lastUploadedServerFileName = null;

// Event Listeners
videoInput.addEventListener('change', handleFileSelect);

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = '#2e7d32';
});

dropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = '';
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = '';
    if (isAnalyzing) return;
    if (e.dataTransfer.files.length > 0) {
        videoInput.files = e.dataTransfer.files;
        handleFileSelect();
    }
});

dropZone.addEventListener('click', (e) => {
    if (isAnalyzing) return;
    if (e.target.closest('label') || e.target === videoInput) return;
    videoInput.click();
});

analyzeBtn.addEventListener('click', runAnalysis);

resultModal.addEventListener('click', (e) => {
    if (isAnalyzing) return;
    if (e.target === resultModal) {
        closeModal();
    }
});

// Guide Modal Events
guideBtn.addEventListener('click', () => {
    guideModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
});

guideCloseBtn.addEventListener('click', () => {
    guideModal.style.display = 'none';
    document.body.style.overflow = '';
});

guideModal.addEventListener('click', (e) => {
    if (e.target === guideModal) {
        guideModal.style.display = 'none';
        document.body.style.overflow = '';
    }
});

modalBody.addEventListener('scroll', () => {
    if (modalBody.scrollTop > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    modalBody.scrollTo({ top: 0, behavior: 'smooth' });
});

// Functions

function handleFileSelect() {
    if (isAnalyzing) return;
    const file = videoInput.files[0];
    if (file) {
        const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
        
        if (file.size <= 0) {
            alert(analysisMessage("emptyFile"));
            videoInput.value = "";
            fileNameDiv.textContent = "";
            analyzeBtn.disabled = true;
            return;
        }

        if (!videoMimeType(file)) {
            alert(analysisMessage("videoOnly"));
            videoInput.value = "";
            fileNameDiv.textContent = "";
            analyzeBtn.disabled = true;
            return;
        }

        if (file.size > 100 * 1024 * 1024) { // R2 direct upload limit
            alert(ANALYSIS_CONFIG.messages.fileTooLarge.replace('{size}', sizeInMB));
            videoInput.value = "";
            fileNameDiv.textContent = "";
            analyzeBtn.disabled = true;
            return;
        }

        fileNameDiv.textContent = `${ANALYSIS_CONFIG.messages.fileSelected}: ${file.name} (${sizeInMB} MB)`;
        analyzeBtn.disabled = false;
    } else {
        fileNameDiv.textContent = '';
        analyzeBtn.disabled = true;
    }
}

async function uploadVideoInChunks(apiUrl, file, session, onProgress) {
    const chunkBytes = Number(session.chunkBytes) || 10 * 1024 * 1024;
    const partCount = Math.ceil(file.size / chunkBytes);
    const startedAt = Date.now();
    const uploadedParts = [];

    for (let partNumber = 1; partNumber <= partCount; partNumber++) {
        const start = (partNumber - 1) * chunkBytes;
        const chunk = file.slice(start, Math.min(start + chunkBytes, file.size));
        let uploaded = false;

        for (let attempt = 1; attempt <= 3 && !uploaded; attempt++) {
            try {
                const partMeta = await new Promise((resolve, reject) => {
                    const xhr = new XMLHttpRequest();
                    xhr.open("POST", analysisApiUrl(apiUrl, "upload_part"));
                    xhr.setRequestHeader("Content-Type", session.mimeType || videoMimeType(file) || "video/mp4");
                    xhr.setRequestHeader("X-Upload-Token", session.uploadToken);
                    xhr.setRequestHeader("X-Part-Number", String(partNumber));
                    xhr.timeout = 120000;
                    xhr.upload.onprogress = (event) => {
                        if (!event.lengthComputable) return;
                        const loaded = start + event.loaded;
                        const elapsed = Math.max((Date.now() - startedAt) / 1000, 0.1);
                        onProgress({
                            percent: Math.min(100, Math.round(loaded / file.size * 100)),
                            speed: loaded / 1024 / 1024 / elapsed,
                            partNumber,
                            partCount,
                            attempt,
                        });
                    };
                    xhr.onload = () => {
                        if (xhr.status >= 200 && xhr.status < 300) {
                            let meta = null;
                            try { meta = JSON.parse(xhr.responseText || '{}'); } catch (_) {}
                            resolve(meta);
                        }
                        else reject(new Error(xhrApiError(xhr, "uploadPartFailed", { part: partNumber })));
                    };
                    xhr.onerror = () => reject(new Error(analysisMessage("uploadNetwork", { part: partNumber })));
                    xhr.ontimeout = () => reject(new Error(analysisMessage("uploadTimeout", { part: partNumber })));
                    xhr.send(chunk);
                });
                if (partMeta && Number.isInteger(partMeta.partNumber) && typeof partMeta.etag === 'string' && partMeta.etag.trim()) {
                    uploadedParts.push({ partNumber: partMeta.partNumber, etag: partMeta.etag.trim() });
                }
                uploaded = true;
            } catch (error) {
                if (attempt === 3) throw error;
                await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
            }
        }
    }

    const completeRes = await fetchWithTimeout(analysisApiUrl(apiUrl, "complete_upload"), {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Upload-Token": session.uploadToken,
        },
        body: JSON.stringify({ parts: uploadedParts }),
    }, 30000);
    if (!completeRes.ok) {
        throw new Error(await responseApiError(completeRes, "uploadCompletionFailed"));
    }
    onProgress({ percent: 100, speed: file.size / 1024 / 1024 / Math.max((Date.now() - startedAt) / 1000, 0.1), partNumber: partCount, partCount, attempt: 1 });
    return completeRes.json();
}

async function fetchGolfAuthorized(url, options, timeoutMs, turnId) {
    const credits = (typeof window !== 'undefined' && window.GolfCredits) ? window.GolfCredits : null;
    if (!credits || typeof credits.credentials !== 'function') {
        return fetchWithTimeout(url, options, timeoutMs);
    }
    const fp = typeof credits.deviceFingerprint === 'function' ? await credits.deviceFingerprint() : '';
    const sendWith = (auth) => {
        const headers = new Headers((options && options.headers) || {});
        headers.set('Authorization', `Bearer ${auth.token}`);
        if (turnId) headers.set('X-Credit-Turn-Id', turnId);
        if (fp && !headers.has('X-Device-Fp')) headers.set('X-Device-Fp', fp);
        return fetchWithTimeout(url, { ...options, headers }, timeoutMs);
    };
    const auth = await credits.credentials();
    let res = await sendWith(auth);
    if (res.status === 401) {
        if (typeof credits.invalidateSession === 'function') credits.invalidateSession(auth.token);
        const fresh = await credits.credentials();
        res = await sendWith(fresh);
    }
    return res;
}

function makeGolfTurnId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return `golf_${crypto.randomUUID()}`;
    }
    return `golf_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
}

async function runAnalysis() { var __oc2, __oc3, __oc4;
    const file = videoInput.files[0];
    if (!file || isAnalyzing) return;

    // 잔액 확인 대기 중 중복 클릭·영상 교체 차단
    isAnalyzing = true;
    analyzeBtn.disabled = true;
    videoInput.disabled = true;

    const golfCredits = (typeof window !== 'undefined' && window.GolfCredits) ? window.GolfCredits : null;
    if (golfCredits && typeof golfCredits.beforeSend === 'function') {
        let allowed = false;
        try {
            allowed = await golfCredits.beforeSend();
        } finally {
            if (!allowed) {
                isAnalyzing = false;
                analyzeBtn.disabled = false;
                videoInput.disabled = false;
            }
        }
        if (!allowed) {
            // 안내창이 닫히면 분석 버튼으로 초점 복귀
            const creditDialog = document.querySelector('.golf-credit-dialog[open]');
            if (creditDialog) creditDialog.addEventListener('close', () => analyzeBtn.focus(), { once: true });
            return;
        }
    }

    latestAnalysisResult = "";
    currentAnalysisId = null;
    const creditTurnId = makeGolfTurnId();

    // UI State Change
    document.getElementById('danceGenre').disabled = true;
    document.querySelector('label[for="videoInput"]').style.pointerEvents = "none";
    document.querySelector('label[for="videoInput"]').style.opacity = "0.5";
    
    // Show Modal
    resultModal.style.display = 'flex';
    setModalStep('step-init');
    modalTitle.textContent = ANALYSIS_CONFIG.messages.processTitle;
    modalFooter.style.display = 'none';
    modalCloseBtn.style.display = 'none';
    document.body.style.overflow = 'hidden';

    try {
        const API_URL = "https://latindance-api.yama5993.workers.dev"; 

        let fileUri, fileName;
        const currentFileMetadata = `${file.name}_${file.size}_${file.lastModified}`;

        if (currentFileMetadata === lastUploadedFileMetadata && lastUploadedFileUri && lastUploadedServerFileName) {
            console.log("Skipping upload, reusing existing file.");
            fileUri = lastUploadedFileUri;
            fileName = lastUploadedServerFileName;
        } else {
            // 1. Init
            console.log("Step 1: Init");
            setModalStep('step-init');
            modalBody.innerHTML = `<p>${ANALYSIS_CONFIG.messages.stepInit}</p>`;
            const initRes = await fetchGolfAuthorized(analysisApiUrl(API_URL, "init"), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    mimeType: videoMimeType(file),
                    numBytes: file.size,
                    displayName: file.name
                })
            }, 30000);
            
            if (initRes.status === 402 && golfCredits) {
                const errData = await initRes.clone().json().catch(() => ({}));
                if (errData.wallet && typeof golfCredits.accept === 'function') golfCredits.accept(errData.wallet);
                resultModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                setModalStep(null);
                if (typeof golfCredits.open === 'function') golfCredits.open({ insufficient: true });
                return;
            }
            if (!initRes.ok) {
                throw new Error(await responseApiError(initRes, "initFailed"));
            }
            const uploadSession = await initRes.json();

            // 2. Upload in 10 MB multipart chunks through the existing Worker R2 binding.
            console.log("Step 2: Multipart upload");
            setModalStep('step-upload');
            modalBody.innerHTML = `
                <div class="progress-status">${ANALYSIS_CONFIG.messages.stepUpload}</div>
                <div class="progress-text" id="progressPercent" style="font-size: 2.2rem;">0%</div>
                <div class="progress-container">
                    <div class="progress-bar" id="progressBar"></div>
                </div>
                <p class="modal-status-note">
                    ${ANALYSIS_CONFIG.messages.uploadWarning}
                    <br><span class="modal-status-warning">${ANALYSIS_CONFIG.messages.networkWarning}</span>
                </p>
            `;
            const progressBar = modalBody.querySelector('#progressBar');
            const progressPercent = modalBody.querySelector('#progressPercent');
            const uploadRes = await uploadVideoInChunks(API_URL, file, uploadSession, ({ percent, speed, partNumber, partCount, attempt }) => {
                requestAnimationFrame(() => {
                    if (progressBar) progressBar.style.width = `${percent}%`;
                    if (progressPercent) {
                        const pageLang = (document.documentElement.lang || 'ko').slice(0, 2);
                        const retryLabel = pageLang === 'ko' ? '재시도' : (pageLang === 'ja' ? '再試行' : 'retry');
                        const retry = attempt > 1 ? ` · ${retryLabel} ${attempt}/3` : '';
                        progressPercent.textContent = `${percent}% (${speed.toFixed(1)} MB/s) · ${partNumber}/${partCount}${retry}`;
                    }
                });
            });

            fileUri = uploadRes.fileUri;
            fileName = uploadRes.fileName;

            // Update Cache
            lastUploadedFileMetadata = currentFileMetadata;
            lastUploadedFileUri = fileUri;
            lastUploadedServerFileName = fileName;
        }

        // 3. Polling
        console.log("Step 3: Polling Status");
        setModalStep('step-processing');
        modalBody.innerHTML = `
            <div class="loader-orbit"></div>
            <p class="modal-status-primary">${ANALYSIS_CONFIG.messages.stepProcessing}</p>
            <p class="modal-status-muted">${ANALYSIS_CONFIG.messages.waitMessage}</p>
        `;
        
        let isReady = false;
        for (let i = 0; i < 60; i++) { // Max 2 mins
            const checkRes = await fetchWithTimeout(analysisApiUrl(API_URL, "check_status"), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ fileName })
            }, 30000);
            
            if (!checkRes.ok) throw new Error(await responseApiError(checkRes, "statusCheckFailed"));
            const statusData = await checkRes.json();
            
            if (statusData.state === "ACTIVE") {
                isReady = true;
                break;
            }
            if (statusData.state === "FAILED") {
                throw new Error(analysisMessage("processingFailed"));
            }
            
            // Wait 2s
            await new Promise(r => setTimeout(r, 2000));
        }
        
        if (!isReady) throw new Error(analysisMessage("processingTimeout"));

        // 4. Analyze
        console.log("Step 4: Analyze");
        setModalStep('step-analyzing');
        modalBody.innerHTML = `
            <div class="loader-wave">
                <div></div><div></div><div></div><div></div><div></div>
                <div></div><div></div><div></div><div></div><div></div>
                <div></div><div></div><div></div><div></div><div></div>
            </div>
            <p class="modal-status-primary">${ANALYSIS_CONFIG.messages.stepAnalyzing}</p>
            <p class="modal-status-muted">${ANALYSIS_CONFIG.messages.analyzeTimeWarning}</p>
        `;

        const genre = document.getElementById('danceGenre').value;

        // Generate Prompt using the function injected from HTML
        const prompt = ANALYSIS_CONFIG.generatePrompt(genre);

        const analyzeRes = await fetchGolfAuthorized(analysisApiUrl(API_URL, "analyze"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                fileUri: fileUri,
                fileName: fileName,
                mimeType: videoMimeType(file),
                genre: genre,
                userPrompt: prompt
            })
        }, 180000, creditTurnId);

        if (analyzeRes.status === 402 && golfCredits) {
            const errData = await analyzeRes.clone().json().catch(() => ({}));
            if (errData.wallet && typeof golfCredits.accept === 'function') golfCredits.accept(errData.wallet);
            resultModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            setModalStep(null);
            if (typeof golfCredits.open === 'function') golfCredits.open({ insufficient: true });
            return;
        }
        if (!analyzeRes.ok) {
            throw new Error(await responseApiError(analyzeRes, "analysisFailed"));
        }
        if (golfCredits && typeof golfCredits.refresh === 'function') {
            void golfCredits.refresh();
        }
        
        const text = await analyzeRes.text();
        if (!text) throw new Error(analysisMessage("emptyResponse"));
        
        let data;
        try {
            data = JSON.parse(text);
        } catch (e) {
            throw new Error(analysisMessage("invalidResponse"));
        }
        
        let content = (((__oc4 = (__oc3 = (__oc2 = data.choices) === null || __oc2 === void 0 ? void 0 : __oc2[0]) === null || __oc3 === void 0 ? void 0 : __oc3.message) === null || __oc4 === void 0 ? void 0 : __oc4.content)) || ANALYSIS_CONFIG.messages.resultError;
        
        latestAnalysisResult = content;
        let parsedPayload = null;
        try { parsedPayload = parseAnalysisPayload(content); } catch (_) {}
        const isRejected = !!(parsedPayload && typeof parsedPayload === 'object' && parsedPayload.rejected === true);

        // Save Result (skip rejected videos)
        if (!isRejected) {
            try {
                const saveRes = await fetchWithTimeout(analysisApiUrl(API_URL, "save_result"), {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        result: content,
                        genre: genre
                    })
                }, 30000);
                if (saveRes.ok) {
                    const saveData = await saveRes.json();
                    currentAnalysisId = saveData.id;
                    console.log("Result saved with ID:", currentAnalysisId);
                }
            } catch (saveErr) {
                console.warn("Failed to save result for sharing:", saveErr);
            }
        }

        // Render: try JSON first, fallback to markdown
        let formattedContent = renderJsonAnalysis(content);
        if (!formattedContent) {
            formattedContent = renderMarkdownFallback(content);
        }

        setModalStep(isRejected ? 'step-error' : 'step-complete');
        modalTitle.textContent = isRejected ? ANALYSIS_CONFIG.messages.errorTitle : ANALYSIS_CONFIG.messages.resultTitle;
        modalBody.innerHTML = formattedContent;
        modalFooter.style.display = isRejected ? 'none' : 'flex';

    } catch (error) {
        console.error(error);
        setModalStep('step-error');
        alert(`${ANALYSIS_CONFIG.messages.errorTitle}: ${error.message}`);
        modalTitle.textContent = ANALYSIS_CONFIG.messages.errorTitle;
        modalBody.innerHTML = `<p class="modal-status-error">${escapeHtml(error.message)}</p>`;
        modalFooter.style.display = 'none';
    } finally {
        // Gemma 분석이 끝나면 서버가 임시 동영상을 삭제하므로 업로드 캐시도 폐기합니다.
        lastUploadedFileMetadata = null;
        lastUploadedFileUri = null;
        lastUploadedServerFileName = null;
        isAnalyzing = false;
        modalCloseBtn.style.display = 'block';
        if (golfCredits && typeof golfCredits.refresh === 'function') {
            void golfCredits.refresh();
        }

        // UI Restore
        analyzeBtn.disabled = false;
        videoInput.disabled = false;
        document.getElementById('danceGenre').disabled = false;
        document.querySelector('label[for="videoInput"]').style.pointerEvents = "auto";
        document.querySelector('label[for="videoInput"]').style.opacity = "1";
    }
}

function closeModal() {
    if (isAnalyzing) return;
    resultModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    setModalStep(null);
}

function shareKakao() {
    if (typeof Kakao === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.1/kakao.min.js';
        script.onload = () => {
            try {
                if (!Kakao.isInitialized()) {
                    Kakao.init('41684f8ded61c7e396e37031d51bbc3c');
                }
                shareKakao();
            } catch (e) {
                const l = (document.documentElement.lang || 'ko').slice(0, 2);
                const msg = l === 'ko' ? '카카오 SDK 초기화 실패: ' : (l === 'ja' ? 'Kakao SDK 初期化失敗: ' : 'Kakao SDK init failed: ');
                alert(msg + e.message);
            }
        };
        script.onerror = () => {
            const l = (document.documentElement.lang || 'ko').slice(0, 2);
            alert(l === 'ko' ? '카카오 SDK를 불러오지 못했습니다.' : (l === 'ja' ? 'Kakao SDK を読み込めませんでした。' : 'Failed to load Kakao SDK.'));
        };
        document.head.appendChild(script);
        return;
    }

    try {
        if (!Kakao.isInitialized()) {
            Kakao.init('41684f8ded61c7e396e37031d51bbc3c');
        }

        const shareUrl = currentAnalysisId
            ? `${window.location.origin}${window.location.pathname}?id=${encodeURIComponent(currentAnalysisId)}`
            : `${window.location.origin}${window.location.pathname}`;

        Kakao.Share.sendDefault({
            objectType: 'feed',
            content: {
                title: ANALYSIS_CONFIG.messages.shareTitle,
                description: ANALYSIS_CONFIG.messages.shareDesc,
                imageUrl: 'https://golf.archerlab.dev/assets/images/kakao_golf.png',
                imageWidth: 1024,
                imageHeight: 716,
                link: {
                    mobileWebUrl: shareUrl,
                    webUrl: shareUrl,
                },
            },
            buttons: [
                {
                    title: ANALYSIS_CONFIG.messages.shareBtn,
                    link: {
                        mobileWebUrl: shareUrl,
                        webUrl: shareUrl,
                    },
                },
            ],
        });
    } catch (err) {
        console.error('Kakao Share Error:', err);
        const l = (document.documentElement.lang || 'ko').slice(0, 2);
        const msg = l === 'ko' ? '카카오톡 공유 실패: ' : (l === 'ja' ? 'KakaoTalk 共有失敗: ' : 'KakaoTalk share failed: ');
        alert(msg + JSON.stringify(err, Object.getOwnPropertyNames(err)));
    }
}

async function copyPlainText(text) {
    try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch (error) {
        // In-app browsers often reject the async clipboard API.
    }

    try {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.top = "0";
        area.style.left = "0";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.focus();
        area.select();
        const copied = document.execCommand("copy");
        area.remove();
        return copied;
    } catch (error) {
        return false;
    }
}

function copyResult() {
    if (!latestAnalysisResult) {
        alert(ANALYSIS_CONFIG.messages.copyNoResult);
        return;
    }

    const text = formatAnalysisPlainText(latestAnalysisResult) || (modalBody && modalBody.innerText ? modalBody.innerText.trim() : latestAnalysisResult);
    copyPlainText(text).then((copied) => {
        alert(copied ? ANALYSIS_CONFIG.messages.copySuccess : ANALYSIS_CONFIG.messages.copyFail);
    });
}

// Load Shared Result
window.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const sharedId = urlParams.get('id');

    if (sharedId) {
        const API_URL = "https://latindance-api.yama5993.workers.dev";
        
        resultModal.style.display = 'flex';
        setModalStep('step-processing'); // Initial loading state
        modalTitle.textContent = ANALYSIS_CONFIG.messages.loadingShared;
        modalBody.innerHTML = '<div class="spinner"></div><p style="text-align:center">...</p>';
        modalFooter.style.display = 'none';
        modalCloseBtn.style.display = 'block';

        try {
            const res = await fetchWithTimeout(analysisApiUrl(API_URL, "get_result", { id: sharedId }), { method: "POST" }, 30000);
            if (!res.ok) throw new Error(await responseApiError(res, "resultNotFound"));
            
            const data = await res.json();
            const content = data.result;
            latestAnalysisResult = content;

            let sharedPayload = null;
            try { sharedPayload = parseAnalysisPayload(content); } catch (_) {}
            const isSharedRejected = !!(sharedPayload && typeof sharedPayload === 'object' && sharedPayload.rejected === true);

            // Render: try JSON first, fallback to markdown
            let formattedContent = renderJsonAnalysis(content);
            if (!formattedContent) {
                formattedContent = renderMarkdownFallback(content);
            }

            setModalStep(isSharedRejected ? 'step-error' : 'step-complete');
            modalTitle.textContent = isSharedRejected ? ANALYSIS_CONFIG.messages.errorTitle : ANALYSIS_CONFIG.messages.resultTitleShared;
            modalBody.innerHTML = formattedContent;
            modalFooter.style.display = isSharedRejected ? 'none' : 'flex';
            
        } catch (err) {
            console.error(err);
            setModalStep('step-error'); // Error state (Red)
            modalTitle.textContent = ANALYSIS_CONFIG.messages.errorTitle;
            modalBody.innerHTML = `<p>${escapeHtml(ANALYSIS_CONFIG.messages.loadSharedFail)}<br>(${escapeHtml(err.message)})</p>`;
        }
    }
});

function setModalStep(step) {
    if (!modalContainer) return;
    modalContainer.classList.remove('step-init', 'step-upload', 'step-processing', 'step-analyzing', 'step-complete', 'step-error');
    if (step) {
        modalContainer.classList.add(step);
    }
}
