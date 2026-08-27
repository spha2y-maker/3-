import { ReportData } from '../types';

export function generateSingleHtmlDocument(data: ReportData): string {
  const generatedDate = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const sitesHtml = data.sites
    .map(
      (s, idx) => `
    <div class="site-card">
      <div class="site-header">
        <div class="site-tag">${s.day}일차 | ${s.category}</div>
        <h3 class="site-title">${idx + 1}. ${escapeHtml(s.siteName)}</h3>
        ${s.chineseName ? `<div class="site-sub">${escapeHtml(s.chineseName)}</div>` : ''}
      </div>
      
      <div class="site-grid">
        ${
          s.imageUrl
            ? `
        <div class="site-photo-box">
          <img src="${s.imageUrl}" alt="${escapeHtml(s.siteName)}" class="site-img" />
          <div class="caption">📸 ${escapeHtml(s.imageCaption || s.siteName)}</div>
        </div>
        `
            : ''
        }
        
        <div class="site-info">
          <div class="info-group">
            <span class="info-label">📍 한 줄 요약</span>
            <p class="info-text">${escapeHtml(s.summary || '조사 내용 작성 중')}</p>
          </div>
          
          <div class="info-group">
            <span class="info-label">📜 역사·문화적 의의 및 배경</span>
            <p class="info-text">${escapeHtml(s.historicalSignificance || '내용 없음')}</p>
          </div>

          <div class="info-group">
            <span class="info-label">👀 핵심 탐방 & 관람 포인트</span>
            <p class="info-text">${escapeHtml(s.mustSeePoints || '내용 없음')}</p>
          </div>

          <div class="info-group">
            <span class="info-label">💡 관람 팁 & 안전 유의사항</span>
            <p class="info-text">${escapeHtml(s.visitTipsAndSafety || '내용 없음')}</p>
          </div>

          <div class="source-box">
            <strong>🔗 출처 및 참고자료 [쓰기 윤리 준수]:</strong> ${escapeHtml(s.sources || '자료 출처 미기재')}
          </div>
        </div>
      </div>
    </div>
  `
    )
    .join('');

  const questionsHtml = data.plan.inquiryQuestions
    .map((q) => `<li>${escapeHtml(q)}</li>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>2026 글로컬 죽향 역사문화탐방 사전 조사 보고서 - ${escapeHtml(data.student.studentName || '학생')}</title>
  <style>
    :root {
      --primary: #4f46e5;
      --primary-light: #eef2ff;
      --primary-dark: #3730a3;
      --accent: #6366f1;
      --text: #0f172a;
      --text-muted: #64748b;
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --border: #e2e8f0;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans KR", "Apple SD Gothic Neo", sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.6;
      padding: 30px 15px;
    }
    .container {
      max-width: 900px;
      margin: 0 auto;
      background: var(--card-bg);
      border-radius: 16px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.06);
      overflow: hidden;
      border: 1px solid var(--border);
    }
    .header {
      background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
      color: white;
      padding: 40px 30px;
      text-align: center;
      position: relative;
    }
    .header .tag {
      display: inline-block;
      background: rgba(255,255,255,0.2);
      padding: 4px 14px;
      border-radius: 999px;
      font-size: 13px;
      margin-bottom: 12px;
      font-weight: 500;
    }
    .header h1 {
      font-size: 26px;
      font-weight: 800;
      margin-bottom: 8px;
      letter-spacing: -0.5px;
    }
    .header p {
      font-size: 15px;
      opacity: 0.9;
    }
    .content {
      padding: 30px;
    }
    .meta-bar {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 12px;
      background: var(--primary-light);
      border: 1px solid #a7f3d0;
      border-radius: 12px;
      padding: 16px;
      margin-bottom: 30px;
      font-size: 14px;
    }
    .meta-item {
      display: flex;
      flex-direction: column;
    }
    .meta-item .label {
      font-size: 12px;
      color: var(--primary-dark);
      font-weight: 600;
    }
    .meta-item .value {
      font-weight: 700;
      color: #0f172a;
    }
    .section-title {
      font-size: 19px;
      font-weight: 700;
      color: #0f172a;
      border-bottom: 2px solid var(--primary);
      padding-bottom: 8px;
      margin: 35px 0 16px 0;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .box {
      background: #f8fafc;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 18px;
      margin-bottom: 18px;
    }
    .box h4 {
      font-size: 15px;
      font-weight: 700;
      color: #334155;
      margin-bottom: 8px;
    }
    .box p {
      font-size: 14px;
      color: #475569;
      white-space: pre-wrap;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0;
      font-size: 14px;
    }
    th, td {
      border: 1px solid var(--border);
      padding: 10px 12px;
      text-align: left;
    }
    th {
      background: #f1f5f9;
      font-weight: 600;
      color: #334155;
    }
    .badge {
      display: inline-block;
      background: #e0f2fe;
      color: #0369a1;
      padding: 2px 8px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
    }
    .site-card {
      background: white;
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 20px;
      margin-bottom: 24px;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.04);
    }
    .site-header {
      margin-bottom: 16px;
      border-bottom: 1px dashed var(--border);
      padding-bottom: 12px;
    }
    .site-tag {
      font-size: 12px;
      color: var(--primary);
      font-weight: 700;
      margin-bottom: 4px;
    }
    .site-title {
      font-size: 17px;
      font-weight: 700;
      color: #0f172a;
    }
    .site-sub {
      font-size: 13px;
      color: var(--text-muted);
    }
    .site-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }
    @media (min-width: 640px) {
      .site-grid {
        grid-template-columns: 240px 1fr;
      }
    }
    .site-photo-box {
      text-align: center;
    }
    .site-img {
      width: 100%;
      height: 180px;
      object-fit: cover;
      border-radius: 8px;
      border: 1px solid var(--border);
    }
    .caption {
      font-size: 11px;
      color: var(--text-muted);
      margin-top: 6px;
      line-height: 1.3;
    }
    .info-group {
      margin-bottom: 12px;
    }
    .info-label {
      font-size: 12px;
      font-weight: 700;
      color: #475569;
      display: block;
      margin-bottom: 2px;
    }
    .info-text {
      font-size: 13.5px;
      color: #1e293b;
      white-space: pre-wrap;
    }
    .source-box {
      background: #f1f5f9;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 12px;
      color: #475569;
      margin-top: 10px;
    }
    .essay-box {
      background: #fffbeb;
      border: 1px solid #fde68a;
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 24px;
    }
    .essay-title {
      font-size: 18px;
      font-weight: 800;
      color: #92400e;
      text-align: center;
      margin-bottom: 20px;
      padding-bottom: 10px;
      border-bottom: 2px solid #fcd34d;
    }
    .essay-part {
      margin-bottom: 16px;
    }
    .essay-part-title {
      font-size: 13px;
      font-weight: 700;
      color: #b45309;
      margin-bottom: 4px;
      text-transform: uppercase;
    }
    .essay-text {
      font-size: 14.5px;
      line-height: 1.8;
      color: #334155;
      text-indent: 1em;
      white-space: pre-wrap;
    }
    .takeaway-quote {
      background: white;
      border-left: 4px solid var(--accent);
      padding: 14px;
      border-radius: 0 8px 8px 0;
      font-weight: 600;
      color: #78350f;
      margin-top: 18px;
      font-style: italic;
    }
    .ethics-box {
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 24px;
    }
    .ethics-list {
      list-style: none;
      font-size: 13.5px;
      color: #166534;
      margin-top: 10px;
    }
    .ethics-list li {
      margin-bottom: 6px;
    }
    .footer {
      text-align: center;
      padding: 24px;
      border-top: 1px solid var(--border);
      color: var(--text-muted);
      font-size: 13px;
    }
    .print-btn {
      display: inline-block;
      background: var(--primary);
      color: white;
      padding: 10px 20px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      cursor: pointer;
      border: none;
      margin-top: 10px;
    }
    @media print {
      body {
        background: white;
        padding: 0;
      }
      .container {
        box-shadow: none;
        border: none;
        max-width: 100%;
      }
      .no-print {
        display: none !important;
      }
      .page-break {
        page-break-before: always;
      }
    }
  </style>
</head>
<body>

<div class="container">
  <div class="header">
    <span class="tag">중학교 3학년 국어과 수행평가</span>
    <h1>2026. 글로컬 죽향 역사·문화탐방 사전 조사 보고서</h1>
    <p>주제 : ‘의(義)’의 길을 걷다 — 담양에서 상하이까지</p>
  </div>

  <div class="content">
    <!-- 학생 메타 정보 -->
    <div class="meta-bar">
      <div class="meta-item">
        <span class="label">학교명</span>
        <span class="value">${escapeHtml(data.student.school || '담양여자중학교')}</span>
      </div>
      <div class="meta-item">
        <span class="label">학번 / 이름</span>
        <span class="value">${escapeHtml(data.student.grade)} ${escapeHtml(data.student.classNum)}반 ${escapeHtml(data.student.studentNum)}번 ${escapeHtml(data.student.studentName)}</span>
      </div>
      <div class="meta-item">
        <span class="label">중점 탐구영역</span>
        <span class="value">${escapeHtml(data.student.interestField || '역사·문화 탐방')}</span>
      </div>
      <div class="meta-item">
        <span class="label">성취기준</span>
        <span class="value" style="font-size: 11px;">[9국03-10] 쓰기 윤리 준수</span>
      </div>
    </div>

    <!-- 1. 탐방 및 조사 계획 -->
    <h2 class="section-title">📋 1. 탐방 개요 및 개인 조사 계획</h2>
    <div class="box">
      <h4>🎯 탐방 및 보고서 주제</h4>
      <p style="font-weight:600; color:#0f172a; margin-bottom:12px;">${escapeHtml(data.plan.mainTopic || '미입력')}</p>
      
      <h4>💡 조사 목적 및 필요성</h4>
      <p style="margin-bottom:12px;">${escapeHtml(data.plan.purpose || '미입력')}</p>

      ${
        data.student.personalGoal
          ? `
      <h4>🌟 나의 탐구 목표 및 학습 다짐</h4>
      <p style="margin-bottom:12px;">${escapeHtml(data.student.personalGoal)}</p>
      `
          : ''
      }
      
      <h4>❓ 사전 핵심 탐구 질문</h4>
      <ul style="padding-left: 20px; font-size: 13.5px; color: #334155; margin-bottom: 12px;">
        ${questionsHtml}
      </ul>

      <h4>🛡️ 개인 해외 안전 및 현지 수칙</h4>
      <p>${escapeHtml(data.plan.safetyCheck || '안전 수칙 준수')}</p>
    </div>

    <!-- 2. 방문지별 심층 조사 자료 -->
    <h2 class="section-title page-break">📸 2. 방문지별 심층 조사 및 사진 첨부</h2>
    ${sitesHtml}

    <!-- 3. 논술형 글쓰기 -->
    <h2 class="section-title page-break">✍️ 3. 국외역사문화탐방 연계 '의(義)' 정신 논술문</h2>
    <div class="essay-box">
      <h3 class="essay-title">${escapeHtml(data.essay.title || '‘의(義)’의 길을 걷다')}</h3>
      
      <div class="essay-part">
        <div class="essay-part-title">[서론] 문제 제기 및 탐방 동기</div>
        <p class="essay-text">${escapeHtml(data.essay.introduction || '내용 작성 중')}</p>
      </div>

      <div class="essay-part">
        <div class="essay-part-title">[본론 1] 담양의 ‘의(義)’ 정신 (의병, 선비정신, 대나무 절개)</div>
        <p class="essay-text">${escapeHtml(data.essay.bodyDamyang || '내용 작성 중')}</p>
      </div>

      <div class="essay-part">
        <div class="essay-part-title">[본론 2] 상하이의 독립운동 현장과 선열들의 숭고한 희생</div>
        <p class="essay-text">${escapeHtml(data.essay.bodyShanghai || '내용 작성 중')}</p>
      </div>

      <div class="essay-part">
        <div class="essay-part-title">[결론] 21세기 세계시민으로서 내가 실천할 ‘의(義)’의 자세</div>
        <p class="essay-text">${escapeHtml(data.essay.conclusion || '내용 작성 중')}</p>
      </div>

      ${
        data.essay.keyTakeaway
          ? `
      <div class="takeaway-quote">
        " ${escapeHtml(data.essay.keyTakeaway)} "
      </div>
      `
          : ''
      }
    </div>

    <!-- 4. 쓰기 윤리 준수 및 자기 평가 -->
    <h2 class="section-title">⚖️ 4. 쓰기 윤리 준수 확인 및 자가 성찰</h2>
    <div class="ethics-box">
      <h4 style="color:#15803d; font-size:15px; font-weight:700;">[9국03-10] 쓰기 윤리 준수 서약 확인 결과</h4>
      <ul class="ethics-list">
        <li>✅ 모든 인용 문장과 참고자료의 출처를 정직하고 명확하게 표기하였습니다.</li>
        <li>✅ 타인의 글이나 보고서를 무단 복사·표절하지 않고 주체적인 언어로 작성하였습니다.</li>
        <li>✅ 역사적 사실과 통계를 왜곡하거나 과장하지 않고 객관적으로 기술하였습니다.</li>
        <li>✅ 담양여자중학교 학생으로서 정직과 양심의 가치를 바탕으로 본 과제를 수행하였습니다.</li>
      </ul>

      <div style="margin-top:16px; padding-top:12px; border-top:1px dashed #bbf7d0; font-size:13.5px;">
        <strong>📝 자가 성찰 및 평가 소감:</strong>
        <p style="margin-top:4px; color:#1e293b;">${escapeHtml(data.evaluation.reflectionComment || '성실히 수행평가를 완수하였습니다.')}</p>
      </div>
    </div>

    <div class="no-print" style="text-align: center; margin: 30px 0;">
      <button class="print-btn" onclick="window.print()">🖨️ 이 보고서 인쇄하기 / PDF로 저장</button>
    </div>

    <div class="footer">
      <p>담양여자중학교 3학년 국어과 수행평가 과제물 제출 완료본</p>
      <p style="margin-top: 4px; font-size: 11px;">작성 및 제출 일시: ${generatedDate}</p>
    </div>
  </div>
</div>

</body>
</html>`;
}

function escapeHtml(str: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function downloadHtmlFile(data: ReportData) {
  const htmlContent = generateSingleHtmlDocument(data);
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const studentName = data.student.studentName || '보고서';
  const fileName = `2026_역사문화탐방사전조사보고서_${studentName}.html`;
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
